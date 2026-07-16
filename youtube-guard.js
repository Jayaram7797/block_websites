// youtube-guard.js
//
// YouTube is exempt from the plain URL-based time block so that browsing and
// search stay usable during the window. Playback is gated here instead: the
// title and channel of the current video are handed to the service worker,
// which answers with the allow/block decision from YOUTUBE_ALLOW_KEYWORDS.
//
// The check re-runs on a timer as well as on navigation, so a video that is
// already playing when the block window opens is stopped without a reload.

const CHECK_INTERVAL_MS = 5000;

const TITLE_SELECTORS = [
    "ytd-watch-metadata h1 yt-formatted-string",
    "h1.ytd-watch-metadata",
    "#title h1 yt-formatted-string",
    'meta[name="title"]',
];

const CHANNEL_SELECTORS = [
    "ytd-watch-metadata ytd-channel-name a",
    "#owner #channel-name a",
    "#upload-info #channel-name a",
    'span[itemprop="author"] link[itemprop="name"]',
];

function readSelectors(selectors) {
    for (const selector of selectors) {
        const el = document.querySelector(selector);
        if (!el) continue;

        const text = (el.getAttribute("content") || el.textContent || "").trim();
        if (text) return text;
    }
    return "";
}

function isWatchPage() {
    return location.pathname === "/watch" || location.pathname.startsWith("/embed/");
}

function getVideoTitle() {
    const fromDom = readSelectors(TITLE_SELECTORS);
    if (fromDom) return fromDom;

    // Fallback: "(2) Some video title - YouTube"
    return document.title
        .replace(/\s*-\s*YouTube\s*$/i, "")
        .replace(/^\(\d+\)\s*/, "")
        .trim();
}

function getChannelName() {
    return readSelectors(CHANNEL_SELECTORS);
}

function stopPlayback() {
    for (const video of document.querySelectorAll("video")) {
        try {
            video.pause();
            video.muted = true;
        } catch (e) {
            // Player may be mid-teardown; the redirect handles it regardless.
        }
    }
}

async function evaluateCurrentVideo() {
    if (!isWatchPage()) return;

    const title = getVideoTitle();
    const channel = getChannelName();

    // Metadata has not rendered yet — the next tick will retry.
    if (!title && !channel) return;

    try {
        const response = await chrome.runtime.sendMessage({
            type: "CHECK_YOUTUBE_VIDEO",
            title,
            channel,
            url: location.href,
        });

        if (response?.block) stopPlayback();
    } catch (e) {
        // Service worker restarting or extension reloading; retry on next tick.
    }
}

evaluateCurrentVideo();
setInterval(evaluateCurrentVideo, CHECK_INTERVAL_MS);

// YouTube is a single-page app: this fires on every in-app navigation.
window.addEventListener("yt-navigate-finish", evaluateCurrentVideo);

// A video element can start playing before the metadata finishes rendering.
document.addEventListener("play", evaluateCurrentVideo, true);
