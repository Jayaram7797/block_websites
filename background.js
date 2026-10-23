// background.js

const DEFAULT_BLOCKED_SITES = [
    "netflix.com",
    "jiohotstar.com",
    "jiocinema.com",
    "hotstar.com",
    "primevideo.com",
    "youtube.com/shorts",
    "instagram.com",
    "facebook.com",
    "twitter.com",
    // "x.com",
    "tiktok.com",
];

// Permanent hardcoded blocklist for adult content websites.
// These entries are enforced in code even if users edit custom settings.
const HARD_BLOCKED_ADULT_SITES = [
    "pornhub.com",
    "xvideos.com",
    "xnxx.com",
    "xhamster.com",
    "redtube.com",
    "youporn.com",
    "tube8.com",
    "youporn.com",
    "spankbang.com",
    "beeg.com",
    "hqporner.com",
    "tnaflix.com",
    "sunporno.com",
    "drtuber.com",
    "porn.com",
    "brazzers.com",
    "bangbros.com",
    "mofos.com",
    "realitykings.com",
    "naughtyamerica.com",
    "digitalplayground.com",
    "twistys.com",
    "babes.com",
    "teamskeet.com",
    "fakehub.com",
    "vixen.com",
    "blacked.com",
    "tushy.com",
    "deeper.com",
    "letsdoeit.com",
    "hclips.com",
    "txxx.com",
    "thumbzilla.com",
    "eporner.com",
    "porntube.com",
    "pornhd.com",
    "slutload.com",
    "ashemaletube.com",
    "befuck.com",
    "keezmovies.com",
    "pornoxo.com",
    "porn300.com",
    "fux.com",
    "upornia.com",
    "porndoe.com",
    "maturetube.com",
    "alphaporno.com",
    "yespornplease.com",
    "thisvid.com",
    "pornerbros.com",
    "sxyprn.com",
    "xnalgas.com",
    "xozilla.com",
    "porndig.com",
    "tokyomotion.net",
    "javhd.com",
    "javmost.com",
    "javseen.tv",
    "thisav.com",
    "avgle.com",
    "85tube.com",
    "jable.tv",
    "missav.com",
    "njav.tv",
    "jav.guru",
    "myfreecams.com",
    "chaturbate.com",
    "camsoda.com",
    "cam4.com",
    "bongacams.com",
    "stripchat.com",
    "livejasmin.com",
    "flirt4free.com",
    "streamate.com",
    "adultfriendfinder.com",
    "onlyfans.com",
    "fansly.com",
    "manyvids.com",
    "justfor.fans",
    "modelhub.com",
    "clips4sale.com",
    "iwantclips.com",
    "adulttime.com",
    "faphouse.com",
    "fapello.com",
    "fapdu.com",
    "fapnado.xxx",
    "fapopedia.net",
    "fapster.xxx",
    "sex.com",
    "xnxxvideos.net",
    "youjizz.com",
    "nuvid.com",
    "porngo.com",
    "porzo.com",
    "porntrex.com",
    "pornone.com",
    "hellporno.com",
    "madthumbs.com",
    "bravoporn.com",
    "pornrabbit.com",
    "pornhat.com",
    "porntry.com",
    "yesporn.com",
    "xmegadrive.com",
    "cumlouder.com",
    "gotporn.com",
    "pornid.xxx",
    "pornhits.com",
    "pornburst.xxx",
    "shemaletubevideos.com",
    "xhamster.desi",
    "xhamster2.com",
    "xhamster19.com",
    "xhamsterlive.com",
    "xhamster3.com",
    "xhamster18.desi",
    "hentaifox.com",
    "hentaihaven.xxx",
    "hentaila.com",
    "hanime.tv",
    "hentai2read.com",
    "hentaiclick.com",
    "multporn.net",
    "rule34.xxx",
    "gelbooru.com",
    "safebooru.org",
    "danbooru.donmai.us",
    "e621.net",
    "e926.net",
    "nhentai.net",
    "doujins.com",
    "imhentai.xxx",
    "hentaiasmr.moe",
    "motherless.com",
    "efukt.com",
    "heavy-r.com",
    "tubegalore.com",
    "escortbabylon.net",
    "private.com",
    "youx.xxx",
    "pornmd.com",
    "xfreehd.com",
    "xmoviesforyou.com",
    "watchmygf.to",
    "upskirt.tv",
    "voyeurhit.com",
    "anon-v.com",
    "camwhores.tv",
    "cambro.tv",
    "voyeurweb.com",
    "fuskator.com",
    "xpee.com",
    "porndiscounts.com",
    "freeones.com",
    "iafd.com",
    "adultdvdempire.com",
    "aebn.com",
    "evilangel.com",
    "metart.com",
    "metartx.com",
    "sexart.com",
    "eroticbeauty.com",
    "nubiles.net",
    "nubilefilms.tv",
    "bang.com",
    "playboyplus.com",
    "hustler.com",
    "penthousegold.com",
    "scoreland.com",
    "femjoy.com",
    "x-art.com",
    "badoinkvr.com",
    "wankzvr.com",
    "vrporn.com",
    "adultempire.com",
    "sexvid.xxx",
    "sexu.com",
    "pornflip.com",
    "porn7.xxx",
    "pornxp.net",
    "pornsocket.com",
    "pornbox.com",
    "pornpics.com",
    "sexstories.com",
    "literotica.com",
    "storiesonline.net",
    "asstr.org",
    "lushstories.com",
    "nifty.org",
    "sekshikaye.org",
    "desisexmasala.com",
    "xossip.com",
    "fuxx.co",
    "hdporn92.com",
    "hotmovs.com",
    "analdin.com",
    "milffox.com",
    "perfectgirls.xxx",
    "daftsex.com",
    "fullporner.com",
    "hdzog.com",
    "wankoz.com",
    "4tube.com",
    "18tube.sex",
    "91porn.com",
    "91porny.com",
    "vjav.com",
    "tranny.one",
    "ladyboygold.com",
    "shemale6.com",
    "shemalestube.com",
    "tsplayground.com",
    "newhalfporn.com",
    "futanari.xxx",
    "gayporno.fm",
    "gaymaletube.com",
    "gaytube.com",
    "gays-cruising.com",
    "boyfriendtv.com",
    "gayforit.eu",
    "men.com",
    "biqle.ru",
    "boy18tube.com",
    "xvideos2.com",
    "xvideos-cdn.com",
    "xvideos.es",
    "pornhubpremium.com",
    "pornhub.org",
    "pornhubdeutsch.net",
    "pornhubselect.com",
    "xnxx.health",
    "xnxx2.pro",
    "xnxx.gold",
    "xvideos-red.com",
    "xvideo-jp.com",
    "xvideo.cam",
    "xvxx.video",
    "fuq.com",
    "ok.xxx",
    "xxx.com",
    "xxxvideos.com",
    "xxxbunker.com",
    "xxxbp.tv",
    "xxnx.com",
    "xxvids.net",
    "pinkworld.com",
    "sextvx.com",
    "sexseeimage.com",
    "sexuploader.com",
    "bestpornsites.net",
    "pornwire.com",
    "pornscum.com",
    "pornheed.com",
    "pornmaki.com",
    "pornjam.com",
    "pornogramxxx.com",
    "pornsites.xxx",
    "hornbunny.com",
    "hornytube.xxx",
    "hornywhores.net",
    "freesex.xxx",
    "freexcafe.com",
    "freeporn.com",
    "freudbox.com",
    "freepornvideo.sex",
    "watchporn.to",
    "sexuploade.com",
    "adultdvdtalk.com",
    "sislovesme.com",
    "familyhookups.com",
    "nurumassage.com",
    "blowpass.com",
    "teenmegaworld.net",
    "brazzersnetwork.com",
    "pornpros.com",
    "dogfartnetwork.com",
    "milehighmedia.com",
    "kink.com",
    "clipsage.com",
    "boundhub.com",
    "fetlife.com",
    "femdomempire.com",
    "whippedass.com",
    "xtube.com",
    "yobt.tv",
    "xgroovy.com",
    "viptube.com",
    "hqporn.xxx",
    "babestube.com",
    "m.redtube.com",
    "m.pornhub.com",
    "m.xhamster.com",
    "m.xvideos.com",
    "m.xnxx.com",
];

// Along with the above sites Block certain websites during work time, sleep time, or when focus mode is enabled.
// for example news.google.com during 10:00AM to 7:00PM local time, Youtube during 10:00PM to 6:00AM local time
// these are not harmful websites but can be a source of distraction. Users can customize this list in the extension settings, but these defaults are provided to help users get started with blocking common distractions.
const TIME_BASED_BLOCKS = [
    {
        site: "news.google.com",
        blockStart: "12:00", // 10:00 AM
        blockEnd: "20:00", // 9:00 AM
    },
    // {
    //     site: "x.com",
    //     blockStart: "10:00", // 10:00 AM
    //     blockEnd: "19:00", // 7:00 PM
    // },
    {
        site: "youtube.com", //
        blockStart: "22:00", // 10:00 PM
        blockEnd: "06:00", // 6:00 AM
    },
];

// YouTube is not blocked outright during its time window. Instead, a video keeps
// playing when its title or channel name contains one of these keywords; every
// other video is stopped and redirected. Matching is case-insensitive substring.
const YOUTUBE_ALLOW_KEYWORDS = [
    "health",
    "spiritual", // also covers "spirituality"
    "devotion", // also covers "devotional"
    "gayatri mantra",
    "sai",
    "sai baba",
    "sathya sai",
    "manthena",
    "karunamayi",
    "aravind balasubramanya",
    "vitamin",
    "constipation",
    "fasting",
    "fruit",
    "neelkanth",
    "swami",
];

// Hosts where YouTube playback is gated by youtube-guard.js instead of the time
// block. Other YouTube properties (music.youtube.com, etc.) stay fully blocked.
const YOUTUBE_GUARDED_HOSTS = ["youtube.com", "www.youtube.com", "m.youtube.com"];

// Additional URL pattern checks to catch unknown/new adult-content domains.
const ADULT_KEYWORD_PATTERNS = [
    /(^|[^a-z])(porn|porno|pornography)([^a-z]|$)/,
    /(^|[^a-z])(xxx|sexcam|camgirl|webcamsex)([^a-z]|$)/,
    /(^|[^a-z])(hentai|rule34|nsfw)([^a-z]|$)/,
    /(^|[^a-z])(adultfriend|escort|nude|naked|milf)([^a-z]|$)/,
    /(^|[^a-z])(blowjob|handjob|anal|cumshot|fap)([^a-z]|$)/,
    /(^|[^a-z])(redtube|xvideos|xnxx|xhamster|youporn)([^a-z]|$)/,
    /(^|[^a-z])(chaturbate|camsoda|stripchat|livejasmin|cam4)([^a-z]|$)/,
];

const DEFAULT_QUOTES = [
    "Time waste is life waste.",
    "Start the day with Love; spend the day with Love; fill the day with Love; end the day with Love. This is the way to God.",
    "The mind is like a wild elephant. It must be controlled by the goad of intellect.",
    "Hands that serve are holier than lips that pray.",
    "Life is a challenge, meet it! Life is a dream, realize it! Life is a game, play it! Life is Love, enjoy it!",
    "Before you speak, ask yourself: Is it kind? Is it necessary? Is it true? Does it improve on the silence?",
    "You must be a lotus, which unfolds its petals when the sun rises in the sky, unaffected by the mud in which it grows.",
    "The main cause of human suffering is the mind. When it is focused on worldly desires, it causes bondage; when it is turned towards the Divine, it leads to liberation.",
    "Focus your mind on your duty. Work is worship, duty is God.",
    "Do not get discouraged when obstacles arise. They are there to test your resolve and strengthen your mind.",
    "Control your senses, control your mind, and you will find the peace that surpasses all understanding.",
    "Character is the most precious gift of life.",
    "Love all, Serve all. Help ever, Hurt never.",
    "See no evil, hear no evil, speak no evil, do no evil.",
];

const DEFAULT_LEARNING_LINKS = [
    { name: "Wikipedia", url: "https://wikipedia.org" },
    { name: "Coursera", url: "https://www.coursera.org" },
    { name: "Khan Academy", url: "https://www.khanacademy.org" },
    { name: "edX", url: "https://www.edx.org" },
    { name: "MDN Web Docs", url: "https://developer.mozilla.org" },
];

// Initialize on install
chrome.runtime.onInstalled.addListener(async () => {
    const data = await chrome.storage.local.get([
        "blockedSites",
        "quotes",
        "learningLinks",
        "focusModeEnabled",
        "blockedCountToday",
        "blockedCountTotal",
        "lastResetDate",
    ]);

    const updates = {};
    if (!data.blockedSites) updates.blockedSites = DEFAULT_BLOCKED_SITES;
    if (!data.quotes) updates.quotes = DEFAULT_QUOTES;
    if (!data.learningLinks) updates.learningLinks = DEFAULT_LEARNING_LINKS;
    if (data.focusModeEnabled === undefined) updates.focusModeEnabled = true;
    if (data.blockedCountToday === undefined) updates.blockedCountToday = 0;
    if (data.blockedCountTotal === undefined) updates.blockedCountTotal = 0;
    if (!data.lastResetDate) updates.lastResetDate = getTodayString();

    if (Object.keys(updates).length > 0) {
        await chrome.storage.local.set(updates);
        console.log("Sai Focus: Extension initialized with defaults.", updates);
    }
});

// Helper to get local date string YYYY-MM-DD
function getTodayString() {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function normalizeSiteEntry(site) {
    if (!site) return "";
    let value = site.trim().toLowerCase();
    if (!value) return "";

    if (value.includes("://")) {
        try {
            const parsed = new URL(value);
            value = (parsed.hostname + parsed.pathname).toLowerCase();
        } catch (e) {
            // If malformed URL, continue with raw value.
        }
    }

    if (value.startsWith("www.")) value = value.slice(4);
    if (value.endsWith("/")) value = value.slice(0, -1);
    return value;
}

function matchesSiteList(hostname, pathname, sites) {
    const fullPath = (hostname + pathname).toLowerCase();
    return sites.some((site) => {
        const cleanSite = normalizeSiteEntry(site);
        if (!cleanSite) return false;

        if (cleanSite.includes("/")) {
            return fullPath === cleanSite || fullPath.includes(cleanSite);
        }

        return hostname === cleanSite || hostname.endsWith("." + cleanSite);
    });
}

function matchesAdultKeywords(hostname, pathname, search) {
    const content = `${hostname}${pathname}${search}`.toLowerCase();
    return ADULT_KEYWORD_PATTERNS.some((pattern) => pattern.test(content));
}

function isWindowActive(blockStart, blockEnd) {
    const now = new Date();
    const currentTime = now.getHours() + now.getMinutes() / 60;

    const [startHour, startMinute] = blockStart.split(":").map(Number);
    const [endHour, endMinute] = blockEnd.split(":").map(Number);
    const startTime = startHour + startMinute / 60;
    const endTime = endHour + endMinute / 60;

    if (startTime < endTime) {
        return currentTime >= startTime && currentTime < endTime;
    }
    return currentTime >= startTime || currentTime < endTime;
}

function isWithinTimeBlock(hostname, pathname, search) {
    return TIME_BASED_BLOCKS.some(({ site, blockStart, blockEnd }) => {
        const cleanSite = normalizeSiteEntry(site);
        if (!cleanSite) return false;

        const matchesSite =
            hostname === cleanSite || hostname.endsWith("." + cleanSite) || (hostname + pathname).includes(cleanSite);

        if (!matchesSite) return false;

        // youtube-guard.js decides these pages so allowlisted videos keep playing
        // and search/channel browsing stays reachable during the window.
        if (cleanSite === "youtube.com" && YOUTUBE_GUARDED_HOSTS.includes(hostname)) return false;

        return isWindowActive(blockStart, blockEnd);
    });
}

function isYouTubeTimeBlockActive() {
    return TIME_BASED_BLOCKS.some(
        ({ site, blockStart, blockEnd }) =>
            normalizeSiteEntry(site) === "youtube.com" && isWindowActive(blockStart, blockEnd),
    );
}

function isAllowedYouTubeContent(title, channel) {
    const haystack = `${title || ""} ${channel || ""}`.toLowerCase();
    if (!haystack.trim()) return false;
    return YOUTUBE_ALLOW_KEYWORDS.some((keyword) => haystack.includes(keyword));
}

// Check and reset daily stats if the day has changed
async function checkDailyReset() {
    const today = getTodayString();
    const data = await chrome.storage.local.get("lastResetDate");

    if (data.lastResetDate !== today) {
        await chrome.storage.local.set({
            blockedCountToday: 0,
            lastResetDate: today,
        });
        console.log("Sai Focus: Daily statistics reset.");
    }
}

// Decide whether a given URL should be blocked right now.
// Returns true if the URL matches any block rule (user list, adult content, or time block).
function shouldBlockUrl(urlStr, blockedSites) {
    const lower = urlStr.toLowerCase();

    // Only http/https can be blocked; skip extension/internal pages to avoid redirect loops.
    if (!lower.startsWith("http://") && !lower.startsWith("https://")) return false;
    if (lower.startsWith("chrome-extension://") || lower.startsWith("edge-extension://")) return false;

    let url;
    try {
        url = new URL(urlStr);
    } catch (e) {
        return false;
    }

    const hostname = url.hostname.toLowerCase();
    const pathname = url.pathname.toLowerCase();
    const search = url.search.toLowerCase();

    const effectiveUserSites = [...new Set([...DEFAULT_BLOCKED_SITES, ...blockedSites])];

    return (
        matchesSiteList(hostname, pathname, effectiveUserSites) ||
        matchesSiteList(hostname, pathname, HARD_BLOCKED_ADULT_SITES) ||
        matchesAdultKeywords(hostname, pathname, search) ||
        isWithinTimeBlock(hostname, pathname, search)
    );
}

// Increment block statistics and redirect a tab to the focus page.
async function redirectTabToFocus(tabId, blockedUrl) {
    console.log(`Sai Focus: Blocked navigation to ${blockedUrl}`);

    // Check and reset daily counts if date shifted
    await checkDailyReset();

    // Increment statistics
    const stats = await chrome.storage.local.get(["blockedCountToday", "blockedCountTotal"]);
    const todayCount = (stats.blockedCountToday || 0) + 1;
    const totalCount = (stats.blockedCountTotal || 0) + 1;

    await chrome.storage.local.set({
        blockedCountToday: todayCount,
        blockedCountTotal: totalCount,
    });

    // Redirect to the beautiful focus page
    const focusUrl = chrome.runtime.getURL(`focus.html?blockedUrl=${encodeURIComponent(blockedUrl)}`);
    await chrome.tabs.update(tabId, { url: focusUrl });
}

// Main navigation listener to block sites
chrome.webNavigation.onCommitted.addListener(async (details) => {
    // Only handle main frame navigation
    if (details.frameId !== 0) return;

    const { focusModeEnabled = true, blockedSites = [] } = await chrome.storage.local.get([
        "focusModeEnabled",
        "blockedSites",
    ]);

    if (!focusModeEnabled) return;

    if (shouldBlockUrl(details.url, blockedSites)) {
        await redirectTabToFocus(details.tabId, details.url);
    }
});

// youtube-guard.js reports the title/channel of whatever video is on screen and
// asks whether it may keep playing. Replying { block: true } tells the content
// script to pause playback; the redirect follows from here.
async function handleYouTubeVideoCheck(message, sender) {
    const { focusModeEnabled = true } = await chrome.storage.local.get("focusModeEnabled");
    if (!focusModeEnabled) return { block: false };

    if (!isYouTubeTimeBlockActive()) return { block: false };
    if (isAllowedYouTubeContent(message.title, message.channel)) return { block: false };

    const tabId = sender.tab?.id;
    if (tabId !== undefined && tabId !== chrome.tabs.TAB_ID_NONE) {
        redirectTabToFocus(tabId, message.url || sender.tab?.url || "https://www.youtube.com/").catch((e) =>
            console.error("Sai Focus: Failed to redirect blocked YouTube video:", e),
        );
    }
    return { block: true };
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message?.type !== "CHECK_YOUTUBE_VIDEO") return;

    handleYouTubeVideoCheck(message, sender).then(sendResponse);
    return true; // keep the channel open for the async reply
});

// Periodic sweep: catch already-open tabs that drift into a time block
// (e.g. a YouTube tab opened at 9:30PM that crosses into the 10PM block window).
const SWEEP_ALARM_NAME = "sai-focus-time-sweep";

chrome.alarms.create(SWEEP_ALARM_NAME, { periodInMinutes: 1 });

async function sweepOpenTabs() {
    const { focusModeEnabled = true, blockedSites = [] } = await chrome.storage.local.get([
        "focusModeEnabled",
        "blockedSites",
    ]);

    if (!focusModeEnabled) return;

    const tabs = await chrome.tabs.query({ url: ["http://*/*", "https://*/*"] });

    for (const tab of tabs) {
        if (!tab.url || tab.id === undefined || tab.id === chrome.tabs.TAB_ID_NONE) continue;

        if (shouldBlockUrl(tab.url, blockedSites)) {
            try {
                await redirectTabToFocus(tab.id, tab.url);
            } catch (e) {
                console.error("Sai Focus: Failed to redirect tab during sweep:", e);
            }
        }
    }
}

chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === SWEEP_ALARM_NAME) {
        sweepOpenTabs();
    }
});
