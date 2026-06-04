// options.js

// Default arrays to fall back on for reset
const DEFAULT_QUOTES = [
  "Time waste is life waste.",
  "Start the day with Love; spend the day with Love; fill the day with Love; end the day with Love; this is the way to God.",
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
  "See no evil, hear no evil, speak no evil, do no evil."
];

const DEFAULT_LEARNING_LINKS = [
  { name: "Wikipedia", url: "https://wikipedia.org" },
  { name: "Coursera", url: "https://www.coursera.org" },
  { name: "Khan Academy", url: "https://www.khanacademy.org" },
  { name: "edX", url: "https://www.edx.org" },
  { name: "MDN Web Docs", url: "https://developer.mozilla.org" }
];

document.addEventListener('DOMContentLoaded', async () => {
  // --- Tab Navigation Setup ---
  const navItems = document.querySelectorAll('.nav-item');
  const tabPanes = document.querySelectorAll('.tab-pane');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetTab = item.getAttribute('data-tab');
      
      navItems.forEach(n => n.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      item.classList.add('active');
      document.getElementById(`tab-${targetTab}`).classList.add('active');
      
      if (targetTab === 'insights') {
        loadInsights();
      }
    });
  });

  // --- Blocklist Tab ---
  const newSiteInput = document.getElementById('new-site-input');
  const addSiteBtn = document.getElementById('add-site-btn');
  const blockedSitesList = document.getElementById('blocked-sites-list');
  const searchSitesInput = document.getElementById('search-sites');

  let currentBlockedSites = [];

  const loadBlocklist = async () => {
    const data = await chrome.storage.local.get("blockedSites");
    currentBlockedSites = data.blockedSites || [];
    renderBlocklist();
  };

  const renderBlocklist = (filter = "") => {
    blockedSitesList.innerHTML = '';
    const filtered = currentBlockedSites.filter(site => 
      site.toLowerCase().includes(filter.toLowerCase())
    );

    if (filtered.length === 0) {
      blockedSitesList.innerHTML = '<li class="list-item" style="color: var(--text-secondary)">No blocked sites found</li>';
      return;
    }

    filtered.forEach((site) => {
      const li = document.createElement('li');
      li.className = 'list-item';
      
      const span = document.createElement('span');
      span.textContent = site;
      
      const btn = document.createElement('button');
      btn.className = 'btn warning-btn btn-sm';
      btn.textContent = 'Remove';
      btn.addEventListener('click', async () => {
        currentBlockedSites = currentBlockedSites.filter(s => s !== site);
        await chrome.storage.local.set({ blockedSites: currentBlockedSites });
        renderBlocklist(searchSitesInput.value);
      });

      li.appendChild(span);
      li.appendChild(btn);
      blockedSitesList.appendChild(li);
    });
  };

  addSiteBtn.addEventListener('click', async () => {
    const site = newSiteInput.value.trim().toLowerCase();
    if (!site) return;

    // Clean site name (remove protocol or www prefix if they just pasted a full link)
    let cleanSite = site;
    try {
      if (site.includes('://')) {
        const urlObj = new URL(site);
        cleanSite = urlObj.hostname + urlObj.pathname;
      }
    } catch(e) {
      // Not a full URL, treat as hostname
    }

    // Clean leading www.
    if (cleanSite.startsWith('www.')) {
      cleanSite = cleanSite.substring(4);
    }
    
    // Remove trailing slash if present
    if (cleanSite.endsWith('/')) {
      cleanSite = cleanSite.substring(0, cleanSite.length - 1);
    }

    if (cleanSite && !currentBlockedSites.includes(cleanSite)) {
      currentBlockedSites.push(cleanSite);
      await chrome.storage.local.set({ blockedSites: currentBlockedSites });
      newSiteInput.value = '';
      renderBlocklist(searchSitesInput.value);
    }
  });

  searchSitesInput.addEventListener('input', (e) => {
    renderBlocklist(e.target.value);
  });


  // --- Quotes Tab ---
  const newQuoteInput = document.getElementById('new-quote-input');
  const addQuoteBtn = document.getElementById('add-quote-btn');
  const quotesList = document.getElementById('quotes-list');
  const resetQuotesBtn = document.getElementById('reset-quotes-btn');

  let currentQuotes = [];

  const loadQuotes = async () => {
    const data = await chrome.storage.local.get("quotes");
    currentQuotes = data.quotes || DEFAULT_QUOTES;
    renderQuotes();
  };

  const renderQuotes = () => {
    quotesList.innerHTML = '';
    currentQuotes.forEach((quote, index) => {
      const li = document.createElement('li');
      li.className = 'list-item quote-item';
      
      const text = document.createElement('p');
      text.className = 'quote-body';
      text.textContent = `"${quote}"`;

      const footer = document.createElement('div');
      footer.className = 'quote-footer';

      const author = document.createElement('span');
      author.className = 'quote-author';
      author.textContent = '— Bhagavan Sri Sathya Sai Baba';

      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'btn warning-btn btn-sm';
      deleteBtn.textContent = 'Remove';
      deleteBtn.addEventListener('click', async () => {
        currentQuotes.splice(index, 1);
        await chrome.storage.local.set({ quotes: currentQuotes });
        renderQuotes();
      });

      footer.appendChild(author);
      footer.appendChild(deleteBtn);
      
      li.appendChild(text);
      li.appendChild(footer);
      quotesList.appendChild(li);
    });
  };

  addQuoteBtn.addEventListener('click', async () => {
    const text = newQuoteInput.value.trim();
    if (!text) return;

    currentQuotes.unshift(text);
    await chrome.storage.local.set({ quotes: currentQuotes });
    newQuoteInput.value = '';
    renderQuotes();
  });

  resetQuotesBtn.addEventListener('click', async () => {
    if (confirm("Are you sure you want to reset the quotes to default?")) {
      currentQuotes = [...DEFAULT_QUOTES];
      await chrome.storage.local.set({ quotes: currentQuotes });
      renderQuotes();
    }
  });


  // --- Focus Links Tab ---
  const newLinkName = document.getElementById('new-link-name');
  const newLinkUrl = document.getElementById('new-link-url');
  const addLinkBtn = document.getElementById('add-link-btn');
  const linksList = document.getElementById('links-list');
  const resetLinksBtn = document.getElementById('reset-links-btn');

  let currentLinks = [];

  const loadLinks = async () => {
    const data = await chrome.storage.local.get("learningLinks");
    currentLinks = data.learningLinks || DEFAULT_LEARNING_LINKS;
    renderLinks();
  };

  const renderLinks = () => {
    linksList.innerHTML = '';
    currentLinks.forEach((link, index) => {
      const li = document.createElement('li');
      li.className = 'list-item';
      
      const span = document.createElement('span');
      span.innerHTML = `<strong>${link.name}</strong> - <a href="${link.url}" target="_blank" style="color: var(--accent-blue); text-decoration: none;">${link.url}</a>`;
      
      const btn = document.createElement('button');
      btn.className = 'btn warning-btn btn-sm';
      btn.textContent = 'Remove';
      btn.addEventListener('click', async () => {
        currentLinks.splice(index, 1);
        await chrome.storage.local.set({ learningLinks: currentLinks });
        renderLinks();
      });

      li.appendChild(span);
      li.appendChild(btn);
      linksList.appendChild(li);
    });
  };

  addLinkBtn.addEventListener('click', async () => {
    const name = newLinkName.value.trim();
    let url = newLinkUrl.value.trim();
    
    if (!name || !url) return;

    // Validate URL protocol
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }

    currentLinks.push({ name, url });
    await chrome.storage.local.set({ learningLinks: currentLinks });
    newLinkName.value = '';
    newLinkUrl.value = '';
    renderLinks();
  });

  resetLinksBtn.addEventListener('click', async () => {
    if (confirm("Reset learning links to default?")) {
      currentLinks = [...DEFAULT_LEARNING_LINKS];
      await chrome.storage.local.set({ learningLinks: currentLinks });
      renderLinks();
    }
  });


  // --- Insights Tab ---
  const insightToday = document.getElementById('insight-today');
  const insightTotal = document.getElementById('insight-total');
  const commitmentHistoryList = document.getElementById('commitment-history');
  const resetStatsBtn = document.getElementById('reset-stats-btn');

  const loadInsights = async () => {
    const data = await chrome.storage.local.get([
      "blockedCountToday",
      "blockedCountTotal",
      "commitmentHistory"
    ]);

    insightToday.textContent = data.blockedCountToday || 0;
    insightTotal.textContent = data.blockedCountTotal || 0;

    commitmentHistoryList.innerHTML = '';
    const history = data.commitmentHistory || [];
    
    if (history.length === 0) {
      commitmentHistoryList.innerHTML = '<li style="color: var(--text-secondary); font-size: 0.85rem;">No commitments logged yet. Set one on the Focus Board!</li>';
      return;
    }

    history.forEach(item => {
      const li = document.createElement('li');
      li.className = 'reflection-history-item';
      
      const time = document.createElement('span');
      time.className = 'timestamp';
      time.textContent = item.timestamp;

      const content = document.createElement('p');
      content.className = 'content';
      content.textContent = item.text;

      li.appendChild(time);
      li.appendChild(content);
      commitmentHistoryList.appendChild(li);
    });
  };

  resetStatsBtn.addEventListener('click', async () => {
    if (confirm("Are you sure you want to reset all blocked counts back to zero?")) {
      await chrome.storage.local.set({
        blockedCountToday: 0,
        blockedCountTotal: 0
      });
      loadInsights();
    }
  });


  // --- Initial Data Load ---
  await loadBlocklist();
  await loadQuotes();
  await loadLinks();
});
