/* ==========================================================================
   Mastery Broadcast — Single Source of Truth Menu + Shared Navbar (navbar.js)
   --------------------------------------------------------------------------
   1. Edit ONLY the MENU array below to add/rename/remove any menu or sub-menu.
      Both index.html (Home) AND every sub-page navbar update automatically!
   2. On GitHub Pages sub-pages, add before </body>:
      <script src="navbar.js"></script>
   3. On Google Apps Script HTML pages, add before </body>:
      <script src="https://<username>.github.io/<repo>/navbar.js" data-active="cmp.html"></script>
   ========================================================================== */
(function () {
  const MENU = [
    {
      id: 'home',
      label: 'Home',
      file: 'index.html',
      icon: '🏠',
      isHome: true
    },
    {
      id: 'teachers',
      label: "Teachers' Section",
      icon: '👨‍🏫',
      children: [
        {
          id: 'calculators',
          label: 'Calculators',
          icon: '🧮',
          children: [
            {
              id: 'ropa-option-date',
              label: 'Calculate Option Date (ROPA 2019)',
              file: 'ropa-option-date.html',
              category: 'teachers-calc',
              breadcrumb: "Teachers' Section › Calculators",
              icon: '📅',
              accent: 'blue',
              desc: 'ROPA 2019 অনুযায়ী সর্বোচ্চ লাভজনক Option Date ও Pay Fixation হিসাব করুন।',
              keywords: 'ropa 2019 option date pay fixation increment teacher calculator'
            },
            {
              id: 'arrear-da',
              label: 'Arrear DA 2008-2019',
              file: 'arrear-da.html',
              category: 'teachers-calc',
              breadcrumb: "Teachers' Section › Calculators",
              icon: '💰',
              accent: 'blue',
              desc: 'পশ্চিমবঙ্গ সরকারি ও সাহায্যপ্রাপ্ত বিদ্যালয়ের কর্মীদের ২০০৮–২০১৯ বকেয়া DA ক্যালকুলেটর।',
              keywords: 'arrear da 2008 2019 dearness allowance wb teacher calculator'
            },
            {
              id: 'income-tax',
              label: 'Income Tax Calculator',
              file: 'income-tax.html',
              category: 'teachers-calc',
              breadcrumb: "Teachers' Section › Calculators",
              icon: '🧾',
              accent: 'blue',
              desc: 'Old ও New Tax Regime তুলনা, Standard Deduction ও ট্যাক্স স্টেটমেন্ট ক্যালকুলেটর।',
              keywords: 'income tax calculator old new regime salary rebate'
            },
            {
              id: 'employees-finance',
              label: "Employee's Finance",
              file: 'employees-finance.html',
              category: 'teachers-calc',
              breadcrumb: "Teachers' Section › Calculators",
              icon: '🏦',
              accent: 'blue',
              desc: 'বেতন, GPF, গ্র্যাচুইটি ও বার্ষিক স্যালারি-ফাইন্যান্স ম্যানেজমেন্ট পোর্টাল।',
              keywords: 'employee finance salary gpf provident fund school'
            },
            {
              id: 'routine-maker',
              label: 'Routine Maker',
              file: 'routine-maker.html',
              category: 'teachers-calc',
              breadcrumb: "Teachers' Section › Calculators",
              icon: '🗓️',
              accent: 'blue',
              desc: 'স্কুলের ক্লাস ও শিক্ষকভিত্তিক সাপ্তাহিক রুটিন তৈরির স্মার্ট টুল।',
              keywords: 'routine maker timetable school class schedule'
            }
          ]
        },
        {
          id: 'important-links',
          label: 'Important Links',
          file: 'important-links.html',
          category: 'teachers-util',
          breadcrumb: "Teachers' Section",
          icon: '🔗',
          accent: 'indigo',
          desc: 'Banglar Shiksha, WBBSE, WBCSSC, OSMS ও জরুরি সরকারি পোর্টালের সরাসরি লিংক।',
          keywords: 'important links banglar shiksha wbbse osms portal'
        },
        {
          id: 'orders',
          label: 'Orders',
          file: 'orders.html',
          category: 'teachers-util',
          breadcrumb: "Teachers' Section",
          icon: '📜',
          accent: 'indigo',
          desc: 'শিক্ষা দপ্তরের সাম্প্রতিক সরকারি অর্ডার, মেমো নম্বর ও বিজ্ঞপ্তির সার্চেবল সংগ্রহ।',
          keywords: 'orders notifications memo circular govt wb school'
        },
        {
          id: 'sms-marks-entry',
          label: 'SMS Marks Entry Utility',
          file: 'sms-marks-entry.html',
          category: 'teachers-util',
          breadcrumb: "Teachers' Section",
          icon: '📊',
          accent: 'indigo',
          desc: 'Summative & Formative মার্কস এন্ট্রি, মার্কশিট, QR ভেরিফিকেশন, Promotion, TC ও Book Register।',
          keywords: 'sms marks entry utility marksheet rank list promotion tc book distribution'
        }
      ]
    },
    {
      id: 'students',
      label: "Students' Section",
      icon: '🎓',
      children: [
        {
          id: 'cmp',
          label: 'CMP',
          file: 'cmp.html',
          category: 'students',
          breadcrumb: "Students' Section",
          icon: '🧠',
          accent: 'emerald',
          desc: 'Continuous Memorization Process (CMP) — বিজ্ঞানসম্মত পুনরাবৃত্তি ও স্মৃতিশক্তি অনুশীলন অ্যাপ।',
          keywords: 'cmp continuous memorization process recall master study'
        },
        {
          id: 'free-text-book',
          label: 'Free Text Book',
          file: 'free-text-book.html',
          category: 'students',
          breadcrumb: "Students' Section",
          icon: '📚',
          accent: 'emerald',
          desc: 'পঞ্চম থেকে দ্বাদশ শ্রেণির পাঠ্যবই (PDF), নোটস ও পড়াশোনার ফ্রি রিসোর্স।',
          keywords: 'free text book pdf wbbse class v vi vii viii ix x books'
        }
      ]
    },
     {
  id: 'msk-ssk-schools',
  label: 'MSK SSK Schools',
  icon: '📂',
  children: [
    {
      id: 'new-school-directory',
      label: '1782 New Schools',
      file: 'new-school-directory.html',
      category: 'media-plan',
      breadcrumb: 'MSK SSK Schools',
      icon: '📝',
      accent: 'blue',
      desc: 'New School Directory',
      keywords: 'new school directory 1782 new schools msk ssk schools'
    },
    {
      id: 'msk-ssk',
      label: 'Subject-wise List',
      file: 'msk-ssk.html',
      category: 'media-plan',
      breadcrumb: 'MSK SSK Schools',
      icon: '📄',
      accent: 'blue',
      desc: 'Subject-wise List of Schools',
      keywords: 'msk ssk subject-wise list msk ssk schools'
    }
  ]
},
    {
      id: 'yt-channel',
      label: 'YT Channel',
      file: 'yt-channel.html',
      category: 'media-plan',
      breadcrumb: 'Media & Updates',
      icon: '▶️',
      accent: 'rose',
      externalUrl: 'https://www.youtube.com/@masterybroadcast',
      desc: 'Mastery Broadcast YouTube চ্যানেলের সমস্ত ভিডিও, ডকুমেন্ট লিংক ও আপডেট হাব।',
      keywords: 'yt youtube channel mastery broadcast video updates'
    },
    {
      id: 'holiday-tour-plan',
      label: 'WBBSE Holiday & Tour Plan',
      file: 'holiday-tour-plan.html',
      category: 'media-plan',
      breadcrumb: 'Calendar & Travel',
      icon: '🧳',
      accent: 'amber',
      desc: 'WBBSE ছুটির তালিকা ও ছুটির দিন মিলিয়ে ভ্রমণ পরিকল্পনার ইন্টারঅ্যাক্টিভ গাইড।',
      keywords: 'wbbse holiday list calendar tour plan travel vacation'
    },
    {
      id: 'admin-section',
      label: 'Admin Section',
      file: 'admin.html',
      category: 'admin-about',
      breadcrumb: 'Administration',
      icon: '🔐',
      accent: 'slate',
      desc: 'পাসওয়ার্ড-সুরক্ষিত মডুলার অ্যাডমিন প্যানেল, স্টুডিও ও ডেটা ম্যানেজমেন্ট ড্যাশবোর্ড।',
      keywords: 'admin section login panel dashboard control'
    },
    {
      id: 'about-me',
      label: 'About Me',
      file: 'about-me.html',
      category: 'admin-about',
      breadcrumb: 'Profile & Contact',
      icon: '👤',
      accent: 'slate',
      desc: 'পরিচিতি, শিক্ষামূলক উদ্যোগ, যোগাযোগ ও Mastery Broadcast-এর লক্ষ্য।',
      keywords: 'about me profile contact author mastery broadcast'
    }
  ];

  // Expose MENU globally so index.html can read it as a Single Source of Truth
  window.MASTERY_MENU = MENU;
  try { window.dispatchEvent(new Event('mb-menu-ready')); } catch (e) {}

  // Skip injecting duplicate navbar on index.html (which renders its own hero header)
  if ((document.body && document.body.getAttribute('data-mb-no-inject') === '1') || document.getElementById('mb-global-header')) {
    return;
  }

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

  // Scoped CSS so navbar NEVER clashes with any sub-page's CSS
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
    .mb-brand-title { font-size: 15px; font-weight: 800; color: #0f172a; letter-spacing: -0.01em; line-height: 1.15; }
    .mb-brand-sub { font-size: 11px; font-weight: 600; color: #1e40af; line-height: 1.15; }
    .mb-desktop-nav { display: none; align-items: center; gap: 4px; }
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
    .mb-nav-link:hover { background: #f1f5f9; color: #0b1c40; }
    .mb-nav-link.mb-active { background: #0b1c40; color: #ffffff; font-weight: 700; }
    .mb-group { position: relative; }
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
    .mb-group:focus-within > .mb-dropdown { opacity: 1; visibility: visible; transform: translateY(0); }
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
    .mb-drop-item:hover { background: #eff6ff; color: #1e3a8a; }
    .mb-drop-item.mb-active { background: #0b1c40; color: #ffffff; font-weight: 700; }
    .mb-sub-group { position: relative; }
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
    .mb-sub-group:focus-within > .mb-flyout { opacity: 1; visibility: visible; transform: translateX(0); }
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
    .mb-mob-item.mb-active { background: #0b1c40; color: #ffffff; border-color: #0b1c40; }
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
    @media print { #mb-global-header { display: none !important; } }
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
            return `<a ${linkAttrs(leaf.file)} class="${lCls}"><span>${leaf.icon || '📄'} ${leaf.label}</span></a>`;
          }).join('');
          return `
            <div class="mb-sub-group">
              <button type="button" class="mb-drop-item">
                <span>${sub.icon || '📂'} ${sub.label}</span>
                <span style="opacity:.6">▸</span>
              </button>
              <div class="mb-flyout"><div class="mb-dropdown-card">${leaves}</div></div>
            </div>
          `;
        }
        const sCls = isGroupActive(sub) ? 'mb-drop-item mb-active' : 'mb-drop-item';
        return `<a ${linkAttrs(sub.file)} class="${sCls}"><span>${sub.icon || '📄'} ${sub.label}</span></a>`;
      }).join('');

      return `
        <div class="mb-group">
          <button type="button" class="${grpCls}">${item.label} <span style="font-size:10px;opacity:.75">▾</span></button>
          <div class="mb-dropdown"><div class="mb-dropdown-card">${subHtml}</div></div>
        </div>
      `;
    }).join('');
  }

  function renderMobileItems() {
    return MENU.map((item, idx) => {
      if (!item.children) {
        const cls = isGroupActive(item) ? 'mb-mob-item mb-active' : 'mb-mob-item';
        return `<a ${linkAttrs(item.file)} class="${cls}"><span>${item.icon || '📄'} ${item.label}</span></a>`;
      }
      const subId = `mb-mob-sub-${idx}`;
      const subHtml = item.children.map((sub, sIdx) => {
        if (sub.children) {
          const nestedId = `mb-mob-sub-${idx}-${sIdx}`;
          const leaves = sub.children.map(leaf => {
            const lCls = isGroupActive(leaf) ? 'mb-mob-leaf mb-active' : 'mb-mob-leaf';
            return `<a ${linkAttrs(leaf.file)} class="${lCls}"><span>${leaf.icon || '📄'}</span><span>${leaf.label}</span></a>`;
          }).join('');
          return `
            <button type="button" class="mb-mob-item" data-mb-acc="${nestedId}" style="font-size:12.5px;padding:8px 10px;">
              <span>${sub.icon || '📂'} ${sub.label}</span><span>▾</span>
            </button>
            <div id="${nestedId}" class="mb-mob-sub">${leaves}</div>
          `;
        }
        const sCls = isGroupActive(sub) ? 'mb-mob-leaf mb-active' : 'mb-mob-leaf';
        return `<a ${linkAttrs(sub.file)} class="${sCls}"><span>${sub.icon || '📄'}</span><span>${sub.label}</span></a>`;
      }).join('');

      return `
        <button type="button" class="mb-mob-item" data-mb-acc="${subId}">
          <span>${item.icon || '📂'} ${item.label}</span><span>▾</span>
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
      <a ${linkAttrs('index.html')} class="mb-brand">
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
