/* ==========================================================================
   Mastery Broadcast — Zero-iFrame Shared Navigation Bar (navbar.js)
   Usage: Add <script src="navbar.js"></script> right before </body>
          on every sub-page HTML file in your GitHub Pages repository.
   ========================================================================== */
(function () {
  if (document.getElementById('mb-global-header')) return;

  const MENU = [
    { label: 'Home', file: 'index.html', icon: '🏠' },
    {
      label: "Teachers' Section",
      icon: '👨‍🏫',
      children: [
        {
          label: 'Calculators',
          icon: '🧮',
          children: [
            { label: 'Calculate Option Date (ROPA 2019)', file: 'ropa-option-date.html', icon: '📅' },
            { label: 'Arrear DA 2008-2019', file: 'arrear-da.html', icon: '💰' },
            { label: 'Income Tax Calculator', file: 'income-tax.html', icon: '🧾' },
            { label: "Employee's Finance", file: 'employees-finance.html', icon: '🏦' },
            { label: 'Routine Maker', file: 'routine-maker.html', icon: '🗓️' }
          ]
        },
        { label: 'Important Links', file: 'important-links.html', icon: '🔗' },
        { label: 'Orders', file: 'orders.html', icon: '📜' },
        { label: 'SMS Marks Entry Utility', file: 'sms-marks-entry.html', icon: '📊' }
      ]
    },
    {
      label: "Students' Section",
      icon: '🎓',
      children: [
        { label: 'CMP', file: 'cmp.html', icon: '🧠' },
        { label: 'Free Text Book', file: 'free-text-book.html', icon: '📚' }
      ]
    },
    { label: 'YT Channel', file: 'yt-channel.html', icon: '▶️' },
    { label: 'WBBSE Holiday & Tour Plan', file: 'holiday-tour-plan.html', icon: '🧳' },
    { label: 'Admin Section', file: 'admin.html', icon: '🔐' },
    { label: 'About Me', file: 'about-me.html', icon: '👤' }
  ];

  // Auto-detect GitHub Pages base URL & active page (works on both GitHub Pages AND Google Apps Script!)
  const curScript = document.currentScript;
  const scriptSrc = (curScript && curScript.src) ? curScript.src : '';
  const baseUrl = scriptSrc ? scriptSrc.replace(/navbar\.js(\?.*)?$/i, '') : './';
  const forcedActive = (curScript && curScript.getAttribute('data-active')) ? curScript.getAttribute('data-active').trim().toLowerCase() : '';

  const pathParts = (window.location.pathname || '').split('/').filter(Boolean);
  const lastSeg = pathParts.length ? pathParts[pathParts.length - 1] : '';
  const currentFile = forcedActive || (lastSeg.endsWith('.html') ? lastSeg.toLowerCase() : 'index.html');

  function linkAttrs(file) {
    return `href="${baseUrl}${file}" target="_top"`;
  }

  function isGroupActive(node) {
    if (node.file && node.file.toLowerCase() === currentFile) return true;
    if (node.children) return node.children.some(isGroupActive);
    return false;
  }

  // Scoped CSS so navbar NEVER clashes with any sub-page's Tailwind/Bootstrap/custom CSS
  const style = document.createElement('style');
  style.id = 'mb-global-header-style';
  style.textContent = `
    #mb-global-header, #mb-global-header * {
      box-sizing: border-box;
      font-family: 'Inter', 'Noto Sans Bengali', system-ui, -apple-system, sans-serif;
    }
    #mb-global-header {
      position: sticky;
      top: 0;
      z-index: 99990;
      width: 100%;
      background: rgba(255, 255, 255, 0.97);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border-bottom: 1px solid #e2e8f0;
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);
      color: #0f172a;
      line-height: 1.4;
    }
    .mb-nav-inner {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 16px;
      height: 62px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .mb-brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: #0f172a;
      flex-shrink: 0;
    }
    .mb-brand-crest {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background: linear-gradient(135deg, #0b1c40 0%, #1d4ed8 100%);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 6px rgba(15, 23, 42, 0.2);
      border: 2px solid rgba(251, 191, 36, 0.6);
      overflow: hidden;
      flex-shrink: 0;
    }
    .mb-brand-crest img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      background: #ffffff;
      display: none;
    }
    .mb-brand-title {
      font-size: 15px;
      font-weight: 800;
      color: #0f172a;
      letter-spacing: -0.01em;
      line-height: 1.15;
    }
    .mb-brand-sub {
      font-size: 11px;
      font-weight: 600;
      color: #1e40af;
      line-height: 1.15;
    }
    .mb-desktop-nav {
      display: none;
      align-items: center;
      gap: 4px;
    }
    @media (min-width: 1120px) {
      .mb-desktop-nav { display: flex; }
      #mb-mob-toggle { display: none !important; }
    }
    .mb-nav-link {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 8px 11px;
      border-radius: 8px;
      font-size: 12.5px;
      font-weight: 600;
      color: #334155;
      text-decoration: none;
      background: transparent;
      border: none;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.15s ease, color 0.15s ease;
    }
    .mb-nav-link:hover {
      background: #f1f5f9;
      color: #0b1c40;
    }
    .mb-nav-link.mb-active {
      background: #0b1c40;
      color: #ffffff;
      font-weight: 700;
    }
    .mb-group {
      position: relative;
    }
    .mb-dropdown {
      position: absolute;
      top: 100%;
      left: 0;
      padding-top: 6px;
      min-width: 220px;
      opacity: 0;
      visibility: hidden;
      transform: translateY(6px);
      transition: all 0.15s ease;
      z-index: 99995;
    }
    .mb-group:hover > .mb-dropdown,
    .mb-group:focus-within > .mb-dropdown {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }
    .mb-dropdown-card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 6px;
      box-shadow: 0 16px 32px -8px rgba(15, 23, 42, 0.18);
    }
    .mb-drop-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      width: 100%;
      padding: 8px 10px;
      border-radius: 8px;
      font-size: 12.5px;
      font-weight: 600;
      color: #334155;
      text-decoration: none;
      background: transparent;
      border: none;
      cursor: pointer;
      text-align: left;
      transition: background 0.14s ease, color 0.14s ease;
    }
    .mb-drop-item:hover {
      background: #eff6ff;
      color: #1e3a8a;
    }
    .mb-drop-item.mb-active {
      background: #0b1c40;
      color: #ffffff;
      font-weight: 700;
    }
    .mb-sub-group {
      position: relative;
    }
    .mb-flyout {
      position: absolute;
      left: 100%;
      top: 0;
      padding-left: 6px;
      min-width: 255px;
      opacity: 0;
      visibility: hidden;
      transform: translateX(6px);
      transition: all 0.15s ease;
      z-index: 99998;
    }
    .mb-sub-group:hover > .mb-flyout,
    .mb-sub-group:focus-within > .mb-flyout {
      opacity: 1;
      visibility: visible;
      transform: translateX(0);
    }
    .mb-mob-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 13px;
      border-radius: 9px;
      background: #0b1c40;
      color: #ffffff;
      border: none;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .mb-mob-btn:hover { background: #1e3a8a; }
    #mb-mob-drawer {
      display: none;
      background: #ffffff;
      border-top: 1px solid #e2e8f0;
      max-height: 78vh;
      overflow-y: auto;
      padding: 12px 16px 16px;
      box-shadow: 0 18px 30px rgba(15, 23, 42, 0.14);
    }
    #mb-mob-drawer.mb-open { display: block; }
    .mb-mob-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      padding: 10px 12px;
      margin-bottom: 4px;
      border-radius: 10px;
      font-size: 13.5px;
      font-weight: 700;
      color: #0f172a;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      text-decoration: none;
      cursor: pointer;
    }
    .mb-mob-item.mb-active {
      background: #0b1c40;
      color: #ffffff;
      border-color: #0b1c40;
    }
    .mb-mob-sub {
      display: none;
      padding: 4px 0 6px 14px;
      margin-bottom: 6px;
      border-left: 2px solid #cbd5e1;
      margin-left: 10px;
    }
    .mb-mob-sub.mb-open { display: block; }
    .mb-mob-leaf {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 10px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      color: #334155;
      text-decoration: none;
    }
    .mb-mob-leaf:hover { background: #eff6ff; color: #1e3a8a; }
    .mb-mob-leaf.mb-active { background: #0b1c40; color: #ffffff; }
    @media print {
      #mb-global-header { display: none !important; }
    }
  `;
  document.head.appendChild(style);

  function renderDesktopItems() {
    return MENU.map(item => {
      if (!item.children) {
        const cls = isGroupActive(item) ? 'mb-nav-link mb-active' : 'mb-nav-link';
        return `<a ${linkAttrs(item.file)} class="${cls}">${item.label}</a>`;
      }
      const grpCls = isGroupActive(item) ? 'mb-nav-link mb-active' : 'mb-nav-link';
      const subHtml = item.children.map(sub => {
        if (sub.children) {
          const leaves = sub.children.map(leaf => {
            const lCls = isGroupActive(leaf) ? 'mb-drop-item mb-active' : 'mb-drop-item';
            return `<a ${linkAttrs(leaf.file)} class="${lCls}"><span>${leaf.icon} ${leaf.label}</span></a>`;
          }).join('');
          return `
            <div class="mb-sub-group">
              <button type="button" class="mb-drop-item">
                <span>${sub.icon} ${sub.label}</span>
                <span style="opacity:.6">▸</span>
              </button>
              <div class="mb-flyout">
                <div class="mb-dropdown-card">${leaves}</div>
              </div>
            </div>
          `;
        }
        const sCls = isGroupActive(sub) ? 'mb-drop-item mb-active' : 'mb-drop-item';
        return `<a ${linkAttrs(sub.file)} class="${sCls}"><span>${sub.icon} ${sub.label}</span></a>`;
      }).join('');

      return `
        <div class="mb-group">
          <button type="button" class="${grpCls}">${item.label} <span style="font-size:10px;opacity:.75">▾</span></button>
          <div class="mb-dropdown">
            <div class="mb-dropdown-card">${subHtml}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderMobileItems() {
    return MENU.map((item, idx) => {
      if (!item.children) {
        const cls = isGroupActive(item) ? 'mb-mob-item mb-active' : 'mb-mob-item';
        return `<a ${linkAttrs(item.file)} class="${cls}"><span>${item.icon} ${item.label}</span></a>`;
      }
      const subId = `mb-mob-sub-${idx}`;
      const subHtml = item.children.map((sub, sIdx) => {
        if (sub.children) {
          const nestedId = `mb-mob-sub-${idx}-${sIdx}`;
          const leaves = sub.children.map(leaf => {
            const lCls = isGroupActive(leaf) ? 'mb-mob-leaf mb-active' : 'mb-mob-leaf';
            return `<a ${linkAttrs(leaf.file)} class="${lCls}"><span>${leaf.icon}</span><span>${leaf.label}</span></a>`;
          }).join('');
          return `
            <button type="button" class="mb-mob-item" data-mb-acc="${nestedId}" style="font-size:12.5px;padding:8px 10px;">
              <span>${sub.icon} ${sub.label}</span><span>▾</span>
            </button>
            <div id="${nestedId}" class="mb-mob-sub">${leaves}</div>
          `;
        }
        const sCls = isGroupActive(sub) ? 'mb-mob-leaf mb-active' : 'mb-mob-leaf';
        return `<a ${linkAttrs(sub.file)} class="${sCls}"><span>${sub.icon}</span><span>${sub.label}</span></a>`;
      }).join('');

      return `
        <button type="button" class="mb-mob-item" data-mb-acc="${subId}">
          <span>${item.icon} ${item.label}</span><span>▾</span>
        </button>
        <div id="${subId}" class="mb-mob-sub">${subHtml}</div>
      `;
    }).join('');
  }

  const header = document.createElement('header');
  header.id = 'mb-global-header';
  header.className = 'no-print';
  header.innerHTML = `
    <div class="mb-nav-inner">
      <a ${linkAttrs("index.html")} class="mb-brand">
        <div class="mb-brand-crest">
          <img id="mb-nav-logo-img" src="${baseUrl}logo.png" alt="Mastery Broadcast Logo" />
          <svg id="mb-nav-logo-fb" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5z"/>
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 14l6.16-3.422A12.083 12.083 0 0118 17.5c0 .9-.1 1.75-.3 2.5-1.7-1.1-3.6-1.75-5.7-1.75s-4 .65-5.7 1.75A9.97 9.97 0 016 17.5c0-2.5.84-4.8 2.16-6.922L12 14z"/>
          </svg>
        </div>
        <div>
          <div class="mb-brand-title">Mastery Broadcast</div>
          <div class="mb-brand-sub">Education &amp; Utility Hub</div>
        </div>
      </a>
      <nav class="mb-desktop-nav" aria-label="Mastery Broadcast Navigation">${renderDesktopItems()}</nav>
      <button type="button" id="mb-mob-toggle" class="mb-mob-btn" aria-label="Toggle Menu">☰ Menu</button>
    </div>
    <div id="mb-mob-drawer">${renderMobileItems()}</div>
  `;

  if (document.body) {
    document.body.insertBefore(header, document.body.firstChild);
  }

  const navLogoImg = document.getElementById('mb-nav-logo-img');
  const navLogoFb = document.getElementById('mb-nav-logo-fb');
  if (navLogoImg && navLogoFb) {
    navLogoImg.addEventListener('load', function () {
      if (navLogoImg.naturalWidth > 0) {
        navLogoImg.style.display = 'block';
        navLogoFb.style.display = 'none';
      }
    });
    navLogoImg.addEventListener('error', function () {
      navLogoImg.style.display = 'none';
      navLogoFb.style.display = 'block';
    });
  }

  // Also set browser tab favicon automatically if page doesn't have one
  if (!document.querySelector('link[rel~="icon"]')) {
    const fav = document.createElement('link');
    fav.rel = 'icon';
    fav.type = 'image/png';
    fav.href = baseUrl + 'logo.png';
    document.head.appendChild(fav);
  }

  const toggleBtn = document.getElementById('mb-mob-toggle');
  const drawer = document.getElementById('mb-mob-drawer');
  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', function () {
      drawer.classList.toggle('mb-open');
      toggleBtn.textContent = drawer.classList.contains('mb-open') ? '✕ Close' : '☰ Menu';
    });
    drawer.addEventListener('click', function (e) {
      const acc = e.target.closest('[data-mb-acc]');
      if (acc) {
        const panel = document.getElementById(acc.getAttribute('data-mb-acc'));
        if (panel) panel.classList.toggle('mb-open');
      }
    });
  }
})();