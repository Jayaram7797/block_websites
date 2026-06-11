// focus.js

// State variables
let timerInterval = null;
let timerSecondsRemaining = 25 * 60; // Default 25 minutes
let timerIsRunning = false;
let breathingInterval = null;
let breathingActive = false;

// Audio Synth for completion bell
function playFocusBell() {
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;

        const ctx = new AudioContext();

        // Play dual tone (chime effect)
        const tones = [523.25, 659.25]; // C5 and E5

        tones.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gainNode = ctx.createGain();

            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.1);

            gainNode.gain.setValueAtTime(0, ctx.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.3, ctx.currentTime + idx * 0.1 + 0.05);
            gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.1 + 2.0);

            osc.connect(gainNode);
            gainNode.connect(ctx.destination);

            osc.start(ctx.currentTime + idx * 0.1);
            osc.stop(ctx.currentTime + idx * 0.1 + 2.0);
        });
    } catch (err) {
        console.error("Audio synth error:", err);
    }
}

document.addEventListener("DOMContentLoaded", async () => {
    // 1. Initialize UI elements
    const quoteText = document.getElementById("quote-text");
    const newQuoteBtn = document.getElementById("new-quote-btn");
    const blockCountStat = document.getElementById("block-count-stat");
    const linksContainer = document.getElementById("links-container");

    const timerMinutes = document.getElementById("timer-minutes");
    const timerSeconds = document.getElementById("timer-seconds");
    const timerStartBtn = document.getElementById("timer-start-btn");
    const timerPauseBtn = document.getElementById("timer-pause-btn");
    const timerResetBtn = document.getElementById("timer-reset-btn");

    const breathCircle = document.getElementById("breath-circle");
    const breathText = document.getElementById("breath-text");
    const startBreathBtn = document.getElementById("start-breath-btn");

    const reflectionInput = document.getElementById("reflection-input");
    const commitBtn = document.getElementById("commit-btn");
    const commitStatus = document.getElementById("commit-status");
    const savedCommitmentBox = document.getElementById("saved-commitment-box");
    const savedCommitmentText = document.getElementById("saved-commitment-text");
    const clearCommitmentBtn = document.getElementById("clear-commitment-btn");
    const reflectionForm = document.querySelector(".reflection-form");

    const openSettingsBtn = document.getElementById("open-settings-btn");
    const closeTabBtn = document.getElementById("close-tab-btn");

    // 2. Fetch extension data
    const data = await chrome.storage.local.get(["quotes", "learningLinks", "blockedCountToday", "activeCommitment"]);

    // Render Stats
    blockCountStat.textContent = data.blockedCountToday || 0;

    // Render Quote
    const quotes = data.quotes || ["Time waste is life waste."];
    const displayRandomQuote = () => {
        const idx = Math.floor(Math.random() * quotes.length);
        quoteText.textContent = `"${quotes[idx]}"`;
    };
    displayRandomQuote();

    newQuoteBtn.addEventListener("click", displayRandomQuote);

    // Render Learning Links
    const links = data.learningLinks || [];
    linksContainer.innerHTML = "";
    links.forEach((link) => {
        const a = document.createElement("a");
        a.href = link.url;
        a.textContent = link.name;
        a.target = "_blank";
        linksContainer.appendChild(a);
    });

    // Render Saved Commitment
    if (data.activeCommitment) {
        showSavedCommitment(data.activeCommitment);
    } else {
        showCommitmentForm();
    }

    // 3. Commitment Logic
    commitBtn.addEventListener("click", async () => {
        const text = reflectionInput.value.trim();
        if (!text) {
            commitStatus.textContent = "Please enter a valid commitment.";
            return;
        }

        // Save active commitment
        await chrome.storage.local.set({ activeCommitment: text });

        // Save to commitment history
        const historyData = await chrome.storage.local.get("commitmentHistory");
        const history = historyData.commitmentHistory || [];
        history.unshift({
            text: text,
            timestamp: new Date().toLocaleString(),
        });

        // Limit history to 15 items
        if (history.length > 15) {
            history.pop();
        }
        await chrome.storage.local.set({ commitmentHistory: history });

        showSavedCommitment(text);
        commitStatus.textContent = "";
    });

    clearCommitmentBtn.addEventListener("click", async () => {
        await chrome.storage.local.remove("activeCommitment");
        showCommitmentForm();
        reflectionInput.value = "";
    });

    function showSavedCommitment(text) {
        savedCommitmentText.textContent = text;
        savedCommitmentBox.classList.remove("hidden");
        reflectionForm.classList.add("hidden");
    }

    function showCommitmentForm() {
        savedCommitmentBox.classList.add("hidden");
        reflectionForm.classList.remove("hidden");
    }

    // 4. Timer Logic
    function updateTimerDisplay() {
        const mins = Math.floor(timerSecondsRemaining / 60);
        const secs = timerSecondsRemaining % 60;
        timerMinutes.textContent = String(mins).padStart(2, "0");
        timerSeconds.textContent = String(secs).padStart(2, "0");
    }

    timerStartBtn.addEventListener("click", () => {
        if (timerIsRunning) return;

        timerIsRunning = true;
        timerStartBtn.disabled = true;
        timerPauseBtn.disabled = false;

        timerInterval = setInterval(() => {
            if (timerSecondsRemaining > 0) {
                timerSecondsRemaining--;
                updateTimerDisplay();
            } else {
                clearInterval(timerInterval);
                timerIsRunning = false;
                timerStartBtn.disabled = false;
                timerPauseBtn.disabled = true;
                playFocusBell();
                alert("Focus session complete! Take a short break, then restart.");
            }
        }, 1000);
    });

    timerPauseBtn.addEventListener("click", () => {
        if (!timerIsRunning) return;

        clearInterval(timerInterval);
        timerIsRunning = false;
        timerStartBtn.disabled = false;
        timerPauseBtn.disabled = true;
        timerStartBtn.textContent = "Resume";
    });

    timerResetBtn.addEventListener("click", () => {
        clearInterval(timerInterval);
        timerIsRunning = false;
        timerSecondsRemaining = 25 * 60;
        updateTimerDisplay();
        timerStartBtn.disabled = false;
        timerPauseBtn.disabled = true;
        timerStartBtn.textContent = "Start Timer";
    });

    // 5. Breathing Guide Logic
    let breathCycleCount = 0;

    function runBreathingStep(step, duration, callback) {
        if (!breathingActive) return;

        // Reset classes
        breathCircle.className = "breath-circle";

        if (step === "inhale") {
            breathCircle.classList.add("inhale");
            breathText.textContent = "Breathe In";
        } else if (step === "hold") {
            breathCircle.classList.add("hold");
            breathText.textContent = "Hold";
        } else if (step === "exhale") {
            breathCircle.classList.add("exhale");
            breathText.textContent = "Breathe Out";
        }

        setTimeout(() => {
            if (breathingActive) callback();
        }, duration);
    }

    function startBreathingGuide() {
        breathingActive = true;
        startBreathBtn.textContent = "Stop Guide";
        startBreathBtn.classList.replace("primary-btn", "secondary-btn");
        breathCycleCount = 0;

        const runCycle = () => {
            if (!breathingActive) return;

            if (breathCycleCount >= 3) {
                stopBreathingGuide("Peaceful");
                return;
            }

            breathCycleCount++;
            runBreathingStep("inhale", 4000, () => {
                runBreathingStep("hold", 4000, () => {
                    runBreathingStep("exhale", 4000, runCycle);
                });
            });
        };

        runCycle();
    }

    function stopBreathingGuide(endText = "Start") {
        breathingActive = false;
        startBreathBtn.textContent = "Begin Breathing Guide";
        startBreathBtn.classList.replace("secondary-btn", "primary-btn");

        breathCircle.className = "breath-circle";
        breathText.textContent = endText;
    }

    startBreathBtn.addEventListener("click", () => {
        if (breathingActive) {
            stopBreathingGuide();
        } else {
            startBreathingGuide();
        }
    });

    // 5.5 Devotional Chants Audio Player
    const mantramAudio = document.getElementById("mantram-audio");
    const audioPlayBtn = document.getElementById("audio-play-btn");
    const audioPauseBtn = document.getElementById("audio-pause-btn");
    const audioStatus = document.getElementById("audio-status");
    const audioVolumeSlider = document.getElementById("audio-volume-slider");
    const audioVolumeValue = document.getElementById("audio-volume-value");
    let isAudioPlaying = false;

    // Default volume to 20% on page load.
    const DEFAULT_VOLUME_PERCENT = 5;

    const applyVolume = (percent) => {
        const clamped = Math.min(100, Math.max(0, Number(percent) || 0));
        mantramAudio.volume = clamped / 100;
        if (audioVolumeSlider) audioVolumeSlider.value = String(clamped);
        if (audioVolumeValue) audioVolumeValue.textContent = `${Math.round(clamped)}%`;
    };

    applyVolume(DEFAULT_VOLUME_PERCENT);

    if (audioVolumeSlider) {
        audioVolumeSlider.addEventListener("input", (e) => {
            applyVolume(e.target.value);
        });
    }

    const setAudioUiState = (isPlaying) => {
        isAudioPlaying = isPlaying;
        audioPlayBtn.disabled = isPlaying;
        audioPauseBtn.disabled = !isPlaying;
    };

    const playAudio = () => {
        mantramAudio
            .play()
            .then(() => {
                setAudioUiState(true);
                audioStatus.textContent = "";
            })
            .catch((err) => {
                console.error("Audio playback error:", err);
                audioStatus.innerHTML =
                    "Unable to auto-play audio. Click Play to try again. Make sure <code>Gayatri Mantram.mp3</code> is in the extension root.";
            });
    };

    const pauseAudio = () => {
        mantramAudio.pause();
        setAudioUiState(false);
    };

    audioPlayBtn.addEventListener("click", playAudio);
    audioPauseBtn.addEventListener("click", pauseAudio);

    // Keep button state in sync with browser media events.
    mantramAudio.addEventListener("play", () => {
        setAudioUiState(true);
    });

    mantramAudio.addEventListener("pause", () => {
        setAudioUiState(false);
    });

    // Auto-play attempt (with browser policy fallback)
    const attemptAutoplay = () => {
        mantramAudio
            .play()
            .then(() => {
                setAudioUiState(true);
            })
            .catch(() => {
                setAudioUiState(false);

                // Autoplay blocked: trigger first play on user interaction.
                const triggerPlayOnInteraction = () => {
                    playAudio();
                    document.removeEventListener("click", triggerPlayOnInteraction);
                    document.removeEventListener("keydown", triggerPlayOnInteraction);
                };

                document.addEventListener("click", triggerPlayOnInteraction);
                document.addEventListener("keydown", triggerPlayOnInteraction);
            });
    };

    mantramAudio.addEventListener("error", () => {
        audioStatus.innerHTML =
            "Audio file not found. Please keep <code>Gayatri Mantram.mp3</code> in the extension root folder.";
        audioPlayBtn.disabled = true;
        audioPauseBtn.disabled = true;
        audioPlayBtn.style.opacity = "0.5";
        audioPauseBtn.style.opacity = "0.5";
    });

    // Start autoplay check
    attemptAutoplay();

    // 6. Navigation Buttons
    openSettingsBtn.addEventListener("click", () => {
        chrome.runtime.openOptionsPage();
    });

    closeTabBtn.addEventListener("click", async () => {
        // Open a blank tab
        await chrome.tabs.create({});

        // Close current focus tab
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (tab) {
            await chrome.tabs.remove(tab.id);
        }
    });
});
