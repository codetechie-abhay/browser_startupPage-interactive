(() => {
  const STORAGE_KEYS = {
    settings: 'startpage_0xa13h4y_settings_v1',
    links: 'startpage_0xa13h4y_links_v2',
    collapsed: 'startpage_0xa13h4y_collapsed_v1',
    visits: 'startpage_0xa13h4y_visits_v1',
    avatar: 'startpage_0xa13h4y_avatar_v1',
    notes: 'startpage_0xa13h4y_notes_v1',
    todos: 'startpage_0xa13h4y_todos_v1'
  };

  const DEFAULT_SETTINGS = {
    theme: 'slate',
    use24h: true,
    showSeconds: true,
    showGif: true,
    showParticles: true,
    showCartoons: true,
    engineIndex: 0,
    profileName: '0xA13H4Y',
    typeLines: [
      'Developer | Tech & ML Enthusiast | AI Fan',
      'Building cool things on the web 🚀',
      'CS Explorer | Problem Solver 🧠',
      'Stay focused. Ship daily. ⚡'
    ]
  };

  const DEFAULT_CATEGORIES = [
    {
      id: 'ai',
      title: 'AI & Research',
      emoji: '🤖',
      accent: 'tertiary',
      links: [
        { label: 'Gemini', url: 'https://gemini.google.com', emoji: '✨', tag: 'Google AI' },
        { label: 'Claude', url: 'https://claude.ai', emoji: '🧠', tag: 'Reasoning & Code' },
        { label: 'ChatGPT', url: 'https://chatgpt.com', emoji: '💬', tag: 'OpenAI' },
        { label: 'Perplexity', url: 'https://www.perplexity.ai', emoji: '🧭', tag: 'AI Search' },
        { label: 'DeepSeek', url: 'https://chat.deepseek.com', emoji: '🔍', tag: 'DeepSeek Chat' },
        { label: 'Hugging Face', url: 'https://huggingface.co', emoji: '🤗', tag: 'ML Models' }
      ]
    },
    {
      id: 'dev',
      title: 'Dev & Practice',
      emoji: '💻',
      accent: 'secondary',
      links: [
        { label: 'GitHub', url: 'https://github.com', emoji: '🐙', tag: 'Repos & OSS' },
        { label: 'LeetCode', url: 'https://leetcode.com', emoji: '🧩', tag: 'DSA & Contests' },
        { label: 'Stack Overflow', url: 'https://stackoverflow.com/questions', emoji: '💡', tag: 'Dev Q&A' },
        { label: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org', emoji: '🟢', tag: 'CS Prep' },
        { label: 'Kaggle', url: 'https://www.kaggle.com', emoji: '📊', tag: 'ML & Datasets' },
        { label: 'MonkeyType', url: 'https://monkeytype.com', emoji: '🐒', tag: 'Typing Speed' }
      ]
    },
    {
      id: 'daily',
      title: 'Daily & Study',
      emoji: '⚡',
      accent: 'primary',
      links: [
        { label: 'YouTube', url: 'https://www.youtube.com', emoji: '▶️', tag: 'Watch & Learn' },
        { label: 'Gmail', url: 'https://mail.google.com', emoji: '📧', tag: 'Inbox' },
        { label: 'Google Drive', url: 'https://drive.google.com', emoji: '📁', tag: 'Cloud Files' },
        { label: 'Notion', url: 'https://www.notion.so', emoji: '📝', tag: 'Notes & Docs' },
        { label: 'Excalidraw', url: 'https://excalidraw.com', emoji: '✏️', tag: 'Diagrams' },
        { label: 'DVRUO GATE', url: 'https://dvruo-test-series.netlify.app', emoji: '🎯', tag: 'Mock Tests' }
      ]
    },
    {
      id: 'social',
      title: 'Social & Chats',
      emoji: '🌐',
      accent: 'tertiary',
      links: [
        { label: 'LinkedIn', url: 'https://www.linkedin.com', emoji: '💼', tag: 'Career' },
        { label: 'X (Twitter)', url: 'https://x.com/home', emoji: '🐦', tag: 'Tech Feed' },
        { label: 'Reddit', url: 'https://www.reddit.com', emoji: '👽', tag: 'Communities' },
        { label: 'Discord', url: 'https://discord.com/app', emoji: '🎮', tag: 'Servers' },
        { label: 'WhatsApp', url: 'https://web.whatsapp.com', emoji: '📱', tag: 'Messages' },
        { label: 'Telegram', url: 'https://web.telegram.org', emoji: '✈️', tag: 'Channels' }
      ]
    }
  ];

  const SEARCH_ENGINES = [
    { name: 'Google', icon: 'fab fa-google', url: (q) => `https://www.google.com/search?q=${encodeURIComponent(q)}` },
    { name: 'DuckDuckGo', icon: 'fas fa-shield-halved', url: (q) => `https://duckduckgo.com/?q=${encodeURIComponent(q)}` },
    { name: 'Perplexity', icon: 'fas fa-wand-magic-sparkles', url: (q) => `https://www.perplexity.ai/search?q=${encodeURIComponent(q)}` },
    { name: 'GitHub', icon: 'fab fa-github', url: (q) => `https://github.com/search?q=${encodeURIComponent(q)}` }
  ];

  const BANGS = {
    y: (q) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`,
    yt: (q) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`,
    r: (q) => `https://www.reddit.com/search/?q=${encodeURIComponent(q)}`,
    gh: (q) => `https://github.com/search?q=${encodeURIComponent(q)}`,
    so: (q) => `https://stackoverflow.com/search?q=${encodeURIComponent(q)}`,
    gfg: (q) => `https://www.geeksforgeeks.org/search/?q=${encodeURIComponent(q)}`,
    lc: (q) => `https://leetcode.com/problemset/?search=${encodeURIComponent(q)}`,
    kg: (q) => `https://www.kaggle.com/search?q=${encodeURIComponent(q)}`,
    hf: (q) => `https://huggingface.co/models?search=${encodeURIComponent(q)}`,
    d: (q) => `https://duckduckgo.com/?q=${encodeURIComponent(q)}`,
    npm: (q) => `https://www.npmjs.com/search?q=${encodeURIComponent(q)}`,
    py: (q) => `https://pypi.org/search/?q=${encodeURIComponent(q)}`,
    ai: (q) => `https://www.perplexity.ai/search?q=${encodeURIComponent(q)}`
  };

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : structuredClone(fallback);
    } catch {
      return structuredClone(fallback);
    }
  }

  function writeJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore quota errors cleanly
    }
  }

  let settings = { ...DEFAULT_SETTINGS, ...readJSON(STORAGE_KEYS.settings, DEFAULT_SETTINGS) };
  let categories = readJSON(STORAGE_KEYS.links, DEFAULT_CATEGORIES);
  let collapsedMap = readJSON(STORAGE_KEYS.collapsed, {});
  let visitCounts = readJSON(STORAGE_KEYS.visits, {});
  let todos = readJSON(STORAGE_KEYS.todos, []);

  // --- Toast ---
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  // --- Online status & Profile Avatar ---
  const netDot = document.getElementById('netDot');
  function syncOnlineStatus() {
    netDot.classList.toggle('offline', !navigator.onLine);
  }
  window.addEventListener('online', syncOnlineStatus);
  window.addEventListener('offline', syncOnlineStatus);
  syncOnlineStatus();

  const avatarBtn = document.getElementById('avatarBtn');
  const avatarImg = document.getElementById('avatarImg');
  const avatarFallback = document.getElementById('avatarFallback');
  const avatarInput = document.getElementById('avatarInput');

  function applyAvatarSrc(src) {
    if (!src) {
      avatarImg.hidden = true;
      avatarFallback.hidden = false;
      return;
    }
    avatarImg.src = src;
  }

  avatarImg.addEventListener('load', () => {
    avatarImg.hidden = false;
    avatarFallback.hidden = true;
  });

  avatarImg.addEventListener('error', () => {
    avatarImg.hidden = true;
    avatarFallback.hidden = false;
  });

  try {
    const savedAvatar = localStorage.getItem(STORAGE_KEYS.avatar);
    if (savedAvatar) applyAvatarSrc(savedAvatar);
    else applyAvatarSrc('src/avatar.jpg');
  } catch {
    applyAvatarSrc('src/avatar.jpg');
  }

  avatarBtn.addEventListener('click', () => avatarInput.click());

  avatarInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const tempImg = new Image();
      tempImg.onload = () => {
        // Center-crop & resize to 160x160 so it fits comfortably in localStorage
        const size = 160;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const cctx = canvas.getContext('2d');
        const minSide = Math.min(tempImg.width, tempImg.height);
        const sx = (tempImg.width - minSide) / 2;
        const sy = (tempImg.height - minSide) / 2;
        cctx.drawImage(tempImg, sx, sy, minSide, minSide, 0, 0, size, size);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.86);
        try {
          localStorage.setItem(STORAGE_KEYS.avatar, dataUrl);
        } catch {
          // Ignore storage limit
        }
        applyAvatarSrc(dataUrl);
        showToast('Profile photo updated!');
      };
      tempImg.src = String(reader.result);
    };
    reader.readAsDataURL(file);
    avatarInput.value = '';
  });

  // --- Clock & Dynamic Greeting ---
  const clockTime = document.getElementById('clockTime');
  const clockDateText = document.getElementById('clockDateText');
  const greetingText = document.getElementById('greetingText');

  function updateClock() {
    const now = new Date();
    const h24 = now.getHours();
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');

    let displayHour = h24;
    let suffix = '';
    if (!settings.use24h) {
      suffix = h24 >= 12 ? ' PM' : ' AM';
      displayHour = h24 % 12 || 12;
    }
    const hh = String(displayHour).padStart(2, '0');
    clockTime.textContent = settings.showSeconds ? `${hh}:${m}:${s}${suffix}` : `${hh}:${m}${suffix}`;

    clockDateText.textContent = now.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });

    const name = settings.profileName || '0xA13H4Y';
    let greet = `Late night coding, ${name}`;
    if (h24 >= 5 && h24 < 12) greet = `Good morning, ${name}`;
    else if (h24 >= 12 && h24 < 17) greet = `Good afternoon, ${name}`;
    else if (h24 >= 17 && h24 < 22) greet = `Good evening, ${name}`;
    greetingText.textContent = greet;
  }
  updateClock();
  setInterval(updateClock, 1000);

  // --- Typewriter (supports live updates from Settings) ---
  let typeTimer = null;
  function restartTypewriter(customLines) {
    const el = document.getElementById('typewriterTarget');
    if (!el) return;
    clearTimeout(typeTimer);

    const words = Array.isArray(customLines) && customLines.length
      ? customLines
      : DEFAULT_SETTINGS.typeLines;
    const period = parseInt(el.getAttribute('data-period'), 10) || 1800;
    let loopNum = 0;
    let txt = '';
    let isDeleting = false;

    function tick() {
      const fullTxt = words[loopNum % words.length];
      txt = isDeleting ? fullTxt.slice(0, txt.length - 1) : fullTxt.slice(0, txt.length + 1);
      el.innerHTML = `<span class="wrap">${txt}</span>`;

      let delta = 95 - Math.random() * 40;
      if (isDeleting) delta /= 2;

      if (!isDeleting && txt === fullTxt) {
        delta = period;
        isDeleting = true;
      } else if (isDeleting && txt === '') {
        isDeleting = false;
        loopNum += 1;
        delta = 420;
      }
      typeTimer = setTimeout(tick, delta);
    }
    tick();
  }
  restartTypewriter(settings.typeLines);

  // --- Smart Search, Bangs, Direct URL & Live Math ---
  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');
  const engineBtn = document.getElementById('engineBtn');
  const engineIcon = document.getElementById('engineIcon');
  const engineLabel = document.getElementById('engineLabel');
  const livePreview = document.getElementById('livePreview');

  function renderEngine() {
    const eng = SEARCH_ENGINES[settings.engineIndex % SEARCH_ENGINES.length];
    engineIcon.className = eng.icon;
    engineLabel.textContent = eng.name;
  }
  renderEngine();

  engineBtn.addEventListener('click', () => {
    settings.engineIndex = (settings.engineIndex + 1) % SEARCH_ENGINES.length;
    writeJSON(STORAGE_KEYS.settings, settings);
    renderEngine();
    showToast(`Search engine: ${SEARCH_ENGINES[settings.engineIndex].name}`);
  });

  function tryEvaluateMath(raw) {
    const cleaned = raw.startsWith('=') ? raw.slice(1).trim() : raw.trim();
    if (!cleaned || !/^[0-9+\-*/().%\s^]+$/.test(cleaned) || !/[+\-*/%^]/.test(cleaned)) {
      return null;
    }
    try {
      const jsExpr = cleaned.replace(/\^/g, '**');
      const result = Function(`"use strict"; return (${jsExpr});`)();
      if (typeof result === 'number' && Number.isFinite(result)) {
        return Number(result.toFixed(8));
      }
    } catch {
      return null;
    }
    return null;
  }

  function looksLikeUrl(str) {
    if (/\s/.test(str)) return false;
    return /^(https?:\/\/)?(localhost(:\d+)?|(\d{1,3}\.){3}\d{1,3}(:\d+)?|[a-z0-9-]+\.[a-z]{2,})(\/.*)?$/i.test(str);
  }

  searchInput.addEventListener('input', () => {
    const val = searchInput.value.trim();
    highlightMatchingLinks(val);

    const mathVal = tryEvaluateMath(val);
    if (mathVal !== null) {
      livePreview.hidden = false;
      livePreview.innerHTML = `<span>= ${mathVal}</span><small>Enter to copy</small>`;
      return;
    }
    if (looksLikeUrl(val)) {
      livePreview.hidden = false;
      livePreview.innerHTML = `<span>Open URL → ${val}</span><small>Press Enter</small>`;
      return;
    }
    livePreview.hidden = true;
    livePreview.textContent = '';
  });

  async function performSearch() {
    const raw = searchInput.value.trim();
    if (!raw) return;

    const mathVal = tryEvaluateMath(raw);
    if (mathVal !== null) {
      try {
        await navigator.clipboard.writeText(String(mathVal));
        showToast(`Copied result: ${mathVal}`);
      } catch {
        showToast(`Result: ${mathVal}`);
      }
      return;
    }

    if (looksLikeUrl(raw)) {
      const target = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
      window.location.href = target;
      return;
    }

    const parts = raw.split(/\s+/);
    const rawPrefix = parts[0].toLowerCase().replace(/^!/, '').replace(/:$/, '');
    const rest = parts.slice(1).join(' ');

    if (rawPrefix in BANGS && rest) {
      window.location.href = BANGS[rawPrefix](rest);
      return;
    }

    const eng = SEARCH_ENGINES[settings.engineIndex % SEARCH_ENGINES.length];
    window.location.href = eng.url(raw);
  }

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') performSearch();
  });
  searchBtn.addEventListener('click', performSearch);

  document.querySelectorAll('.hint-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      searchInput.value = chip.dataset.prefix || '';
      searchInput.focus();
    });
  });

  // --- Bookmarks Grid & Edit Mode ---
  const linksGrid = document.getElementById('linksGrid');
  const editModeBtn = document.getElementById('editModeBtn');
  const linkModal = document.getElementById('linkModal');
  const linkForm = document.getElementById('linkForm');
  const linkCategorySelect = document.getElementById('linkCategory');
  const linkLabelInput = document.getElementById('linkLabel');
  const linkUrlInput = document.getElementById('linkUrl');
  const linkTagInput = document.getElementById('linkTag');
  const linkEmojiInput = document.getElementById('linkEmoji');

  function getFaviconUrl(rawUrl) {
    try {
      const host = new URL(rawUrl).hostname;
      return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=32`;
    } catch {
      return '';
    }
  }

  function highlightMatchingLinks(query) {
    const q = query.toLowerCase();
    const isCommand = !q || q.startsWith('=') || /^[a-z]{1,4}:/.test(q) || q.startsWith('!');
    document.querySelectorAll('.link-item').forEach((row) => {
      if (isCommand) {
        row.classList.remove('match', 'dimmed');
        return;
      }
      const haystack = row.dataset.search || '';
      const matched = haystack.includes(q);
      row.classList.toggle('match', matched);
      row.classList.toggle('dimmed', !matched);
    });
  }

  function renderLinks() {
    linksGrid.innerHTML = '';
    linkCategorySelect.innerHTML = '';

    categories.forEach((cat) => {
      const opt = document.createElement('option');
      opt.value = cat.id;
      opt.textContent = `${cat.emoji} ${cat.title}`;
      linkCategorySelect.appendChild(opt);

      const section = document.createElement('section');
      section.className = `container${collapsedMap[cat.id] ? ' collapsed' : ''}`;
      section.dataset.accent = cat.accent || 'primary';

      // Spotlight cursor glow tracking
      section.addEventListener('pointermove', (e) => {
        const rect = section.getBoundingClientRect();
        section.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        section.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });

      const header = document.createElement('div');
      header.className = 'cat-header';

      const titleWrap = document.createElement('div');
      titleWrap.className = 'cat-title-wrap';

      const h2 = document.createElement('h2');
      h2.textContent = `${cat.emoji} ${cat.title}`;

      const countPill = document.createElement('span');
      countPill.className = 'cat-count';
      countPill.textContent = String(cat.links.length);

      titleWrap.append(h2, countPill);

      const controls = document.createElement('div');
      controls.className = 'cat-controls';

      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'add-link-btn';
      addBtn.innerHTML = '<i class="fas fa-plus"></i> Add';
      addBtn.addEventListener('click', () => {
        linkCategorySelect.value = cat.id;
        linkModal.hidden = false;
        linkLabelInput.focus();
      });

      const collapseBtn = document.createElement('button');
      collapseBtn.type = 'button';
      collapseBtn.className = 'collapse-btn';
      collapseBtn.setAttribute('aria-label', `Toggle ${cat.title}`);
      collapseBtn.innerHTML = '<i class="fas fa-chevron-down"></i>';
      collapseBtn.addEventListener('click', () => {
        collapsedMap[cat.id] = !collapsedMap[cat.id];
        writeJSON(STORAGE_KEYS.collapsed, collapsedMap);
        section.classList.toggle('collapsed', collapsedMap[cat.id]);
      });

      controls.append(addBtn, collapseBtn);
      header.append(titleWrap, controls);

      const list = document.createElement('div');
      list.className = 'links-list';

      cat.links.forEach((item, index) => {
        const row = document.createElement('div');
        row.className = 'link-item';
        row.dataset.search = `${item.label} ${item.tag || ''} ${item.url}`.toLowerCase();

        const a = document.createElement('a');
        a.href = item.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';

        // Icon tile (favicon with emoji fallback)
        const iconBox = document.createElement('span');
        iconBox.className = 'link-icon-box';
        const favUrl = getFaviconUrl(item.url);
        if (favUrl) {
          const img = document.createElement('img');
          img.className = 'link-favicon';
          img.src = favUrl;
          img.alt = '';
          img.loading = 'lazy';
          img.addEventListener('error', () => {
            iconBox.textContent = item.emoji || '🔗';
          });
          iconBox.appendChild(img);
        } else {
          iconBox.textContent = item.emoji || '🔗';
        }

        // Label + tag
        const meta = document.createElement('span');
        meta.className = 'link-meta';
        const nameEl = document.createElement('span');
        nameEl.className = 'link-name';
        nameEl.textContent = item.label;
        meta.appendChild(nameEl);

        let fallbackHost = '';
        try {
          fallbackHost = new URL(item.url).hostname.replace(/^www\./, '');
        } catch {
          fallbackHost = '';
        }
        const tagText = item.tag || fallbackHost;
        if (tagText) {
          const tagEl = document.createElement('span');
          tagEl.className = 'link-tag';
          tagEl.textContent = tagText;
          meta.appendChild(tagEl);
        }

        // Right side: visit badge + launch arrow
        const right = document.createElement('span');
        right.className = 'link-right';
        const vBadge = document.createElement('span');
        vBadge.className = 'visit-badge';
        const visits = visitCounts[item.url] || 0;
        if (visits > 0) {
          vBadge.textContent = `${visits}×`;
        } else {
          vBadge.hidden = true;
        }
        right.appendChild(vBadge);

        const arrow = document.createElement('i');
        arrow.className = 'fas fa-arrow-up-right-from-square launch-arrow';
        right.appendChild(arrow);

        a.append(iconBox, meta, right);
        a.addEventListener('click', () => {
          const next = (visitCounts[item.url] || 0) + 1;
          visitCounts[item.url] = next;
          writeJSON(STORAGE_KEYS.visits, visitCounts);
          vBadge.hidden = false;
          vBadge.textContent = `${next}×`;
        });

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'del-link-btn';
        delBtn.ariaLabel = `Delete ${item.label}`;
        delBtn.innerHTML = '<i class="fas fa-trash"></i>';
        delBtn.addEventListener('click', () => {
          cat.links.splice(index, 1);
          writeJSON(STORAGE_KEYS.links, categories);
          renderLinks();
          showToast(`Removed ${item.label}`);
        });

        row.append(a, delBtn);
        list.appendChild(row);
      });

      section.append(header, list);
      linksGrid.appendChild(section);
    });

    highlightMatchingLinks(searchInput.value.trim());
  }
  renderLinks();

  editModeBtn.addEventListener('click', () => {
    const active = document.body.classList.toggle('edit-mode');
    editModeBtn.setAttribute('aria-pressed', String(active));
    showToast(active ? 'Edit mode ON — add or remove links' : 'Edit mode OFF');
  });

  document.getElementById('closeModalBtn').addEventListener('click', () => {
    linkModal.hidden = true;
  });

  linkModal.addEventListener('click', (e) => {
    if (e.target === linkModal) linkModal.hidden = true;
  });

  linkForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const catId = linkCategorySelect.value;
    const label = linkLabelInput.value.trim();
    let url = linkUrlInput.value.trim();
    const tag = linkTagInput.value.trim();
    const emoji = linkEmojiInput.value.trim() || '🔗';
    if (!label || !url) return;
    if (!/^https?:\/\//i.test(url)) url = `https://${url}`;

    const cat = categories.find((c) => c.id === catId);
    if (cat) {
      cat.links.push({ label, url, emoji, tag });
      writeJSON(STORAGE_KEYS.links, categories);
      renderLinks();
      linkForm.reset();
      linkModal.hidden = true;
      showToast(`Added ${label}`);
    }
  });

  // --- Pomodoro Focus Timer ---
  const pomoModeEl = document.getElementById('pomoMode');
  const pomoTimeEl = document.getElementById('pomoTime');
  const pomoToggleBtn = document.getElementById('pomoToggleBtn');
  const pomoPlayIcon = document.getElementById('pomoPlayIcon');
  const pomoResetBtn = document.getElementById('pomoResetBtn');

  let pomoPhase = 'FOCUS';
  let pomoSeconds = 25 * 60;
  let pomoInterval = null;

  function renderPomo() {
    const mm = String(Math.floor(pomoSeconds / 60)).padStart(2, '0');
    const ss = String(pomoSeconds % 60).padStart(2, '0');
    pomoModeEl.textContent = pomoPhase;
    pomoTimeEl.textContent = `${mm}:${ss}`;
  }

  function playPomoBeep() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.06, ctx.currentTime + idx * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.12 + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.12);
        osc.stop(ctx.currentTime + idx * 0.12 + 0.26);
      });
    } catch {
      // Audio unavailable
    }
  }

  pomoToggleBtn.addEventListener('click', () => {
    if (pomoInterval) {
      clearInterval(pomoInterval);
      pomoInterval = null;
      pomoPlayIcon.className = 'fas fa-play';
      return;
    }
    pomoPlayIcon.className = 'fas fa-pause';
    pomoInterval = setInterval(() => {
      pomoSeconds -= 1;
      if (pomoSeconds < 0) {
        playPomoBeep();
        pomoPhase = pomoPhase === 'FOCUS' ? 'BREAK' : 'FOCUS';
        pomoSeconds = pomoPhase === 'FOCUS' ? 25 * 60 : 5 * 60;
        showToast(pomoPhase === 'BREAK' ? 'Focus complete! Take a 5m break ☕' : 'Break over! Back to focus ⚡');
      }
      renderPomo();
    }, 1000);
  });

  pomoResetBtn.addEventListener('click', () => {
    clearInterval(pomoInterval);
    pomoInterval = null;
    pomoPhase = 'FOCUS';
    pomoSeconds = 25 * 60;
    pomoPlayIcon.className = 'fas fa-play';
    renderPomo();
  });

  // --- Notes & Todos Drawer ---
  const notesDrawer = document.getElementById('notesDrawer');
  const settingsDrawer = document.getElementById('settingsDrawer');
  const scratchpadInput = document.getElementById('scratchpadInput');
  const todoForm = document.getElementById('todoForm');
  const todoInput = document.getElementById('todoInput');
  const todoList = document.getElementById('todoList');

  function closeDrawers() {
    notesDrawer.classList.remove('open');
    settingsDrawer.classList.remove('open');
    notesDrawer.setAttribute('aria-hidden', 'true');
    settingsDrawer.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('notesToggleBtn').addEventListener('click', () => {
    const willOpen = !notesDrawer.classList.contains('open');
    closeDrawers();
    if (willOpen) {
      notesDrawer.classList.add('open');
      notesDrawer.setAttribute('aria-hidden', 'false');
    }
  });
  document.getElementById('closeNotesBtn').addEventListener('click', closeDrawers);

  document.getElementById('settingsToggleBtn').addEventListener('click', () => {
    const willOpen = !settingsDrawer.classList.contains('open');
    closeDrawers();
    if (willOpen) {
      settingsDrawer.classList.add('open');
      settingsDrawer.setAttribute('aria-hidden', 'false');
    }
  });
  document.getElementById('closeSettingsBtn').addEventListener('click', closeDrawers);

  try {
    scratchpadInput.value = localStorage.getItem(STORAGE_KEYS.notes) || '';
  } catch {
    scratchpadInput.value = '';
  }
  scratchpadInput.addEventListener('input', () => {
    try {
      localStorage.setItem(STORAGE_KEYS.notes, scratchpadInput.value);
    } catch {
      // Ignore storage error
    }
  });

  function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach((todo, idx) => {
      const li = document.createElement('li');
      li.className = `todo-item${todo.done ? ' done' : ''}`;

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = Boolean(todo.done);
      cb.addEventListener('change', () => {
        todos[idx].done = cb.checked;
        writeJSON(STORAGE_KEYS.todos, todos);
        renderTodos();
      });

      const span = document.createElement('span');
      span.textContent = todo.text;

      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'icon-btn';
      rm.innerHTML = '<i class="fas fa-xmark"></i>';
      rm.addEventListener('click', () => {
        todos.splice(idx, 1);
        writeJSON(STORAGE_KEYS.todos, todos);
        renderTodos();
      });

      li.append(cb, span, rm);
      todoList.appendChild(li);
    });
  }
  renderTodos();

  todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = todoInput.value.trim();
    if (!text) return;
    todos.push({ text, done: false });
    writeJSON(STORAGE_KEYS.todos, todos);
    todoInput.value = '';
    renderTodos();
  });

  // --- Settings, Profile, Themes, Cartoons & Backup ---
  const introNameEl = document.getElementById('introName');
  const profileNameInput = document.getElementById('profileNameInput');
  const typeLinesInput = document.getElementById('typeLinesInput');
  const saveProfileBtn = document.getElementById('saveProfileBtn');
  const themeChips = Array.from(document.querySelectorAll('.theme-chip'));
  const toggle24h = document.getElementById('toggle24h');
  const toggleSeconds = document.getElementById('toggleSeconds');
  const toggleGif = document.getElementById('toggleGif');
  const toggleParticles = document.getElementById('toggleParticles');
  const toggleCartoons = document.getElementById('toggleCartoons');

  function applySettings() {
    document.documentElement.setAttribute('data-theme', settings.theme);
    document.body.classList.toggle('no-gif', !settings.showGif);
    themeChips.forEach((chip) => chip.classList.toggle('active', chip.dataset.theme === settings.theme));
    toggle24h.checked = settings.use24h;
    toggleSeconds.checked = settings.showSeconds;
    toggleGif.checked = settings.showGif;
    toggleParticles.checked = settings.showParticles;
    toggleCartoons.checked = settings.showCartoons;

    const name = settings.profileName || '0xA13H4Y';
    introNameEl.textContent = name;
    document.title = `Startpage — ${name}`;
    profileNameInput.value = name;
    typeLinesInput.value = (settings.typeLines || DEFAULT_SETTINGS.typeLines).join('\n');

    updateClock();
  }
  applySettings();

  saveProfileBtn.addEventListener('click', () => {
    const newName = profileNameInput.value.trim() || '0xA13H4Y';
    const newLines = typeLinesInput.value
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    settings.profileName = newName;
    settings.typeLines = newLines.length ? newLines : structuredClone(DEFAULT_SETTINGS.typeLines);
    writeJSON(STORAGE_KEYS.settings, settings);
    applySettings();
    restartTypewriter(settings.typeLines);
    showToast('Name & typing lines updated!');
  });

  themeChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      settings.theme = chip.dataset.theme;
      writeJSON(STORAGE_KEYS.settings, settings);
      applySettings();
    });
  });

  [
    [toggle24h, 'use24h'],
    [toggleSeconds, 'showSeconds'],
    [toggleGif, 'showGif'],
    [toggleParticles, 'showParticles'],
    [toggleCartoons, 'showCartoons']
  ].forEach(([el, key]) => {
    el.addEventListener('change', () => {
      settings[key] = el.checked;
      writeJSON(STORAGE_KEYS.settings, settings);
      applySettings();
      if (key === 'showCartoons' && !settings.showCartoons) {
        hideCartoonBuddy(true);
      }
    });
  });

  document.getElementById('exportConfigBtn').addEventListener('click', () => {
    const payload = {
      settings,
      categories,
      todos,
      notes: scratchpadInput.value
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'startpage-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup exported');
  });

  const importFileInput = document.getElementById('importFileInput');
  document.getElementById('importConfigBtn').addEventListener('click', () => importFileInput.click());
  importFileInput.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (parsed.settings) settings = { ...DEFAULT_SETTINGS, ...parsed.settings };
      if (Array.isArray(parsed.categories)) categories = parsed.categories;
      if (Array.isArray(parsed.todos)) todos = parsed.todos;
      if (typeof parsed.notes === 'string') {
        scratchpadInput.value = parsed.notes;
        localStorage.setItem(STORAGE_KEYS.notes, parsed.notes);
      }
      writeJSON(STORAGE_KEYS.settings, settings);
      writeJSON(STORAGE_KEYS.links, categories);
      writeJSON(STORAGE_KEYS.todos, todos);
      applySettings();
      restartTypewriter(settings.typeLines);
      renderEngine();
      renderLinks();
      renderTodos();
      showToast('Backup imported!');
    } catch {
      showToast('Invalid backup JSON');
    } finally {
      importFileInput.value = '';
    }
  });

  document.getElementById('resetDefaultsBtn').addEventListener('click', () => {
    categories = structuredClone(DEFAULT_CATEGORIES);
    writeJSON(STORAGE_KEYS.links, categories);
    renderLinks();
    showToast('Default links restored');
  });

  // --- Global Keyboard Shortcuts ---
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

    if ((e.key === '/' && !isTyping) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    } else if (e.altKey && e.key.toLowerCase() === 'n') {
      e.preventDefault();
      document.getElementById('notesToggleBtn').click();
    } else if (e.key === 'Escape') {
      closeDrawers();
      linkModal.hidden = true;
      if (document.activeElement === searchInput) searchInput.blur();
    }
  });

  // --- Subtle Interactive Particle Constellation Canvas ---
  const bgCanvas = document.getElementById('bgCanvas');
  const ctx = bgCanvas.getContext('2d');
  let particles = [];
  const mouse = { x: -9999, y: -9999 };

  function initParticles() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
    const count = Math.min(55, Math.floor((bgCanvas.width * bgCanvas.height) / 24000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * bgCanvas.width,
      y: Math.random() * bgCanvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: 1.2 + Math.random() * 1.4
    }));
  }

  window.addEventListener('resize', initParticles);
  window.addEventListener('pointermove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  function drawParticles() {
    ctx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    if (settings.showParticles) {
      const rgb = getComputedStyle(document.documentElement).getPropertyValue('--primary-rgb').trim() || '126, 154, 171';
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > bgCanvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > bgCanvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, 0.45)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 115) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${rgb}, ${(1 - dist / 115) * 0.16})`;
            ctx.stroke();
          }
        }

        const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (mDist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${rgb}, ${(1 - mDist / 130) * 0.28})`;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(drawParticles);
  }

  initParticles();
  drawParticles();

  // --- Random Nostalgic Cartoon Buddies ---
  const cartoonBuddyEl = document.getElementById('cartoonBuddy');
  const buddyNameEl = document.getElementById('buddyName');
  const buddyMsgEl = document.getElementById('buddyMsg');
  const buddyAvatarBtn = document.getElementById('buddyAvatarBtn');
  const buddyCloseBtn = document.getElementById('buddyCloseBtn');
  const summonBuddyBtn = document.getElementById('summonBuddyBtn');

  const CARTOON_BUDDIES = [
    {
      name: 'Dora',
      quotes: [
        'Hii {name}! Need a gadget for that bug? 🔔',
        'Anywhere Door se seedha production mein chalein? 🚪',
        'Doracake break le lo, phir code karna! 🥞',
        'Hi! Thoda paani pi lo yaar 💧'
      ],
      svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="52" r="36" fill="#2196f3" stroke="#1b263b" stroke-width="3"/>
        <ellipse cx="50" cy="59" rx="28" ry="25" fill="#fff"/>
        <ellipse cx="42" cy="36" rx="8" ry="10" fill="#fff" stroke="#1b263b" stroke-width="2.5"/>
        <ellipse cx="58" cy="36" rx="8" ry="10" fill="#fff" stroke="#1b263b" stroke-width="2.5"/>
        <circle cx="44" cy="37" r="3" fill="#1b263b"/>
        <circle cx="56" cy="37" r="3" fill="#1b263b"/>
        <circle cx="50" cy="46" r="5" fill="#e63946"/>
        <path d="M50 51 L50 64 M34 57 Q50 74 66 57" fill="none" stroke="#1b263b" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M26 48 L38 51 M25 55 L38 55 M74 48 L62 51 M75 55 L62 55" stroke="#1b263b" stroke-width="2" stroke-linecap="round"/>
        <rect x="28" y="80" width="44" height="7" rx="3.5" fill="#e63946"/>
        <circle cx="50" cy="85" r="6" fill="#ffd166" stroke="#1b263b" stroke-width="2"/>
      </svg>`
    },
    {
      name: 'Shin',
      quotes: [
        'Oye {name}! Action Kamen dekhoge ya code karoge? 😜',
        'Hehe hii! Thoda smile toh kar do yaar ✨',
        'Shimla mirch mat khana, bas focus karo! 🫑',
        'Chocobi khake ek aur problem solve karein? 🍫'
      ],
      svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
        <path d="M28 74 L72 74 L76 94 L24 94 Z" fill="#ef233c" stroke="#1b263b" stroke-width="2.5"/>
        <ellipse cx="22" cy="54" rx="7" ry="10" fill="#ffd6ba" stroke="#1b263b" stroke-width="2.5"/>
        <ellipse cx="78" cy="54" rx="7" ry="10" fill="#ffd6ba" stroke="#1b263b" stroke-width="2.5"/>
        <path d="M24 44 C24 20 76 20 76 44 C78 66 64 76 46 76 C30 76 22 64 24 44 Z" fill="#ffd6ba" stroke="#1b263b" stroke-width="3"/>
        <path d="M25 36 C28 19 72 19 75 36 C65 27 35 27 25 36 Z" fill="#1d1e22"/>
        <path d="M32 39 Q39 33 46 39 M54 39 Q61 33 68 39" fill="none" stroke="#1d1e22" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="39" cy="48" r="5" fill="#fff" stroke="#1b263b" stroke-width="2"/>
        <circle cx="61" cy="48" r="5" fill="#fff" stroke="#1b263b" stroke-width="2"/>
        <circle cx="39" cy="48" r="2.2" fill="#1d1e22"/>
        <circle cx="61" cy="48" r="2.2" fill="#1d1e22"/>
        <ellipse cx="32" cy="58" rx="6" ry="3.5" fill="#ff8fab" opacity="0.7"/>
        <ellipse cx="68" cy="58" rx="6" ry="3.5" fill="#ff8fab" opacity="0.7"/>
        <path d="M44 64 Q50 70 57 64" fill="none" stroke="#1b263b" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`
    },
    {
      name: 'Nobi',
      quotes: [
        'Hii {name}! Ye DSA question solve ho jayega, chill! 🤓',
        'Doraemon! Mujhe bhi 100% focus gadget chahiye 😭',
        'Bas 5 min rest... phir wapas kaam par! 🎯',
        'Aaj kuch naya seekha? Good luck! 👋'
      ],
      svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
        <path d="M28 74 L72 74 L76 94 L24 94 Z" fill="#ffd166" stroke="#1b263b" stroke-width="2.5"/>
        <circle cx="50" cy="48" r="28" fill="#ffd6ba" stroke="#1b263b" stroke-width="3"/>
        <path d="M23 42 C24 18 76 18 77 42 C66 30 34 30 23 42 Z" fill="#2b2d42"/>
        <circle cx="39" cy="48" r="9" fill="#fff" stroke="#2b2d42" stroke-width="3"/>
        <circle cx="61" cy="48" r="9" fill="#fff" stroke="#2b2d42" stroke-width="3"/>
        <line x1="48" y1="48" x2="52" y2="48" stroke="#2b2d42" stroke-width="3"/>
        <circle cx="39" cy="48" r="2.6" fill="#2b2d42"/>
        <circle cx="61" cy="48" r="2.6" fill="#2b2d42"/>
        <path d="M43 64 Q50 69 57 64" fill="none" stroke="#1b263b" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`
    },
    {
      name: 'Pika',
      quotes: [
        'Pika-pi! Stay charged {name} ⚡',
        'Hii! Ek aur cool feature ship karte hain 🚀',
        'Pika-pika! Posture seedha rakho ✨',
        'Coffee ya chai? Energy full rakho 💛'
      ],
      svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
        <path d="M28 38 L18 12 L40 28 Z" fill="#ffd60a" stroke="#1b263b" stroke-width="2.5"/>
        <path d="M24 24 L18 12 L30 19 Z" fill="#1b263b"/>
        <path d="M72 38 L82 12 L60 28 Z" fill="#ffd60a" stroke="#1b263b" stroke-width="2.5"/>
        <path d="M76 24 L82 12 L70 19 Z" fill="#1b263b"/>
        <ellipse cx="50" cy="58" rx="31" ry="27" fill="#ffd60a" stroke="#1b263b" stroke-width="3"/>
        <circle cx="37" cy="52" r="4.5" fill="#1b263b"/>
        <circle cx="35.5" cy="50.5" r="1.5" fill="#fff"/>
        <circle cx="63" cy="52" r="4.5" fill="#1b263b"/>
        <circle cx="61.5" cy="50.5" r="1.5" fill="#fff"/>
        <circle cx="29" cy="63" r="6" fill="#ef233c"/>
        <circle cx="71" cy="63" r="6" fill="#ef233c"/>
        <path d="M44 63 Q50 68 56 63" fill="none" stroke="#1b263b" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`
    }
  ];

  let activeBuddy = null;
  let buddyHideTimer = null;

  function formatBuddyQuote(template) {
    const name = settings.profileName || '0xA13H4Y';
    return template.replace('{name}', name);
  }

  function hideCartoonBuddy(immediate = false) {
    clearTimeout(buddyHideTimer);
    if (cartoonBuddyEl.hidden) return;
    if (immediate) {
      cartoonBuddyEl.hidden = true;
      cartoonBuddyEl.classList.remove('leaving');
      return;
    }
    cartoonBuddyEl.classList.add('leaving');
    setTimeout(() => {
      cartoonBuddyEl.hidden = true;
      cartoonBuddyEl.classList.remove('leaving');
    }, 300);
  }

  function showRandomBuddy() {
    if (!settings.showCartoons) return;
    const pool = CARTOON_BUDDIES;
    activeBuddy = pool[Math.floor(Math.random() * pool.length)];
    const quote = activeBuddy.quotes[Math.floor(Math.random() * activeBuddy.quotes.length)];

    cartoonBuddyEl.classList.toggle('left-side', Math.random() > 0.55);
    cartoonBuddyEl.classList.remove('leaving');
    buddyNameEl.textContent = activeBuddy.name;
    buddyMsgEl.textContent = formatBuddyQuote(quote);
    buddyAvatarBtn.innerHTML = activeBuddy.svg;
    cartoonBuddyEl.hidden = false;

    clearTimeout(buddyHideTimer);
    buddyHideTimer = setTimeout(() => hideCartoonBuddy(false), 7000);
  }

  buddyAvatarBtn.addEventListener('click', () => {
    if (!activeBuddy) return;
    const quote = activeBuddy.quotes[Math.floor(Math.random() * activeBuddy.quotes.length)];
    buddyMsgEl.textContent = formatBuddyQuote(quote);
    clearTimeout(buddyHideTimer);
    buddyHideTimer = setTimeout(() => hideCartoonBuddy(false), 7000);
  });

  buddyCloseBtn.addEventListener('click', () => hideCartoonBuddy(false));
  summonBuddyBtn.addEventListener('click', () => {
    if (!settings.showCartoons) {
      settings.showCartoons = true;
      writeJSON(STORAGE_KEYS.settings, settings);
      applySettings();
    }
    showRandomBuddy();
  });

  // First friendly peek 3.5s after open, then randomly every 26s
  setTimeout(showRandomBuddy, 3500);
  setInterval(() => {
    if (cartoonBuddyEl.hidden && Math.random() > 0.25) {
      showRandomBuddy();
    }
  }, 26000);
})();
