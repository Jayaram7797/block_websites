// popup.js

document.addEventListener('DOMContentLoaded', async () => {
  const focusToggle = document.getElementById('focus-toggle');
  const focusStatus = document.getElementById('focus-status');
  const statToday = document.getElementById('stat-today');
  const statTotal = document.getElementById('stat-total');
  const incognitoWarning = document.getElementById('incognito-warning');
  const enableIncognitoBtn = document.getElementById('enable-incognito-btn');
  const openFocusBtn = document.getElementById('open-focus-btn');
  const optionsBtn = document.getElementById('options-btn');

  // 1. Check and Render Incognito Permission State
  const checkIncognitoPermission = async () => {
    const isAllowed = await chrome.extension.isAllowedIncognitoAccess();
    if (isAllowed) {
      incognitoWarning.classList.add('hidden');
    } else {
      incognitoWarning.classList.remove('hidden');
    }
  };
  await checkIncognitoPermission();

  // Setup click for incognito configuration redirect
  enableIncognitoBtn.addEventListener('click', () => {
    const isEdge = navigator.userAgent.includes("Edg");
    const settingsUrl = isEdge 
      ? `edge://extensions/?id=${chrome.runtime.id}` 
      : `chrome://extensions/?id=${chrome.runtime.id}`;
    
    chrome.tabs.create({ url: settingsUrl });
  });

  // 2. Fetch and Render Current Settings/Stats
  const loadStatsAndSettings = async () => {
    const data = await chrome.storage.local.get([
      "focusModeEnabled",
      "blockedCountToday",
      "blockedCountTotal"
    ]);

    // Focus blocker status toggle
    const isEnabled = data.focusModeEnabled !== false; // Default true
    focusToggle.checked = isEnabled;
    updateStatusText(isEnabled);

    // Counts
    statToday.textContent = data.blockedCountToday || 0;
    statTotal.textContent = data.blockedCountTotal || 0;
  };
  await loadStatsAndSettings();

  // 3. Handle Status Toggle Changes
  focusToggle.addEventListener('change', async (e) => {
    const isEnabled = e.target.checked;
    await chrome.storage.local.set({ focusModeEnabled: isEnabled });
    updateStatusText(isEnabled);
  });

  function updateStatusText(isEnabled) {
    if (isEnabled) {
      focusStatus.textContent = "Active";
      focusStatus.className = "status-value active";
    } else {
      focusStatus.textContent = "Paused";
      focusStatus.className = "status-value paused";
    }
  }

  // 4. Quick Actions
  openFocusBtn.addEventListener('click', () => {
    chrome.tabs.create({ url: 'focus.html' });
  });

  optionsBtn.addEventListener('click', () => {
    chrome.runtime.openOptionsPage();
  });
});
