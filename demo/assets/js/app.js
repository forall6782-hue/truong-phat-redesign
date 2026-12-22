/* ==========================================================================
   TRUONG PHAT JSC — CORE APPLICATION ENGINE (ALL 13 PAGES)
   Accessible Navigation, Search, RFQ Modal, Lightbox, Dynamic JSON-LD & Views
   ========================================================================== */

(function () {
  const ICONS = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>'
  };

  let heroTimer = null;
  let heroIndex = 0;

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getParam(name) {
    try {
      return new URLSearchParams(window.location.search).get(name) || '';
    } catch (e) {
      return '';
    }
  }

  /* ================= SHARED HEADER & FOOTER ================= */
  function renderHeader(page) {
    const D = window.TP_DATA;
    const { t, pick, getLang, pageUrl } = window.TP_I18N;
    const lang = getLang();
    const isCurrent = (k) => (page === k ? 'aria-current="page"' : '');

    const catLinks = D.categories.map((c) =>
      `<a href="${pageUrl('san-pham.html', { cat: c.code })}">${esc(pick(c.name))}</a>`
    ).join('');

    const indLinks = D.industries.map((ind) =>
      `<a href="${pageUrl('ung-dung.html')}#${ind.code}">${esc(pick(ind.name))}</a>`
    ).join('');

    const solLinks = D.solutions.map((s) =>
      `<a href="${pageUrl('giai-phap.html')}#${s.code}">${esc(pick(s.name))}</a>`
    ).join('');

    return `
      <a href="#main-content" class="skip-link">${esc(t('skipToContent'))}</a>
      <div class="topbar">
        <div class="container topbar__inner">
          <div class="topbar__contacts">
            <a href="tel:+84936078168" class="topbar__link">${ICONS.phone}<span>HN: ${D.company.hotlineMain}</span></a>
            <a href="tel:+84912177898" class="topbar__link topbar__hide-sm">${ICONS.phone}<span>HCM: 0912 177 898</span></a>
            <a href="mailto:${D.company.email}" class="topbar__link topbar__hide-sm">${ICONS.mail}<span>${D.company.email}</span></a>
          </div>
          <div class="topbar__right">
            <div class="lang-switch" role="group" aria-label="Language switcher">
              <button type="button" class="lang-switch__btn ${lang === 'vi' ? 'is-active' : ''}" data-set-lang="vi" aria-pressed="${lang === 'vi'}">VI</button>
              <button type="button" class="lang-switch__btn ${lang === 'en' ? 'is-active' : ''}" data-set-lang="en" aria-pressed="${lang === 'en'}">EN</button>
            </div>
          </div>
        </div>
      </div>
      <header class="site-header" id="site-header">
        <div class="container header__inner">
          <a href="${pageUrl('index.html')}" class="brand" aria-label="${esc(pick(D.company.name))}">
            <img src="assets/images/brand/logo-mark.png" alt="Truong Phat JSC Logo" class="brand__logo" width="54" height="48">
            <span class="brand__text">
              <span class="brand__name">TRƯỜNG PHÁT</span>
              <span class="brand__sub">TOGETHER WE BUILD A BRIGHT FUTURE</span>
            </span>
          </a>

          <nav class="main-nav" aria-label="${lang === 'vi' ? 'Điều hướng chính' : 'Primary Navigation'}">
            <ul class="nav-list">
              <li class="nav-item"><a class="nav-link" href="${pageUrl('gioi-thieu.html')}" ${isCurrent('about')}>${esc(t('nav.about'))}</a></li>
              <li class="nav-item">
                <a class="nav-link" href="${pageUrl('san-pham.html')}" ${isCurrent('products')}>${esc(t('nav.products'))} ${ICONS.chevron}</a>
                <div class="nav-dropdown nav-dropdown--wide">${catLinks}</div>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="${pageUrl('ung-dung.html')}" ${isCurrent('industries')}>${esc(t('nav.industries'))} ${ICONS.chevron}</a>
                <div class="nav-dropdown nav-dropdown--wide">${indLinks}</div>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="${pageUrl('giai-phap.html')}" ${isCurrent('solutions')}>${esc(t('nav.solutions'))} ${ICONS.chevron}</a>
                <div class="nav-dropdown nav-dropdown--wide">${solLinks}</div>
              </li>
              <li class="nav-item"><a class="nav-link" href="${pageUrl('du-an.html')}" ${isCurrent('projects')}>${esc(t('nav.projects'))}</a></li>
              <li class="nav-item"><a class="nav-link" href="${pageUrl('tin-tuc.html')}" ${isCurrent('news')}>${esc(t('nav.news'))}</a></li>
              <li class="nav-item">
                <a class="nav-link" href="${pageUrl('lien-he.html')}" ${isCurrent('contact')}>${esc(t('nav.connect'))} ${ICONS.chevron}</a>
                <div class="nav-dropdown">
                  <a href="${pageUrl('thu-vien.html')}">${esc(t('nav.library'))}</a>
                  <a href="${pageUrl('tuyen-dung.html')}">${esc(t('nav.careers'))}</a>
                  <a href="${pageUrl('lien-he.html')}">${esc(t('nav.contact'))}</a>
                </div>
              </li>
            </ul>
          </nav>

          <div class="header__actions">
            <button type="button" class="icon-btn" id="open-search-btn" aria-label="${lang === 'vi' ? 'Tìm kiếm' : 'Search'}">${ICONS.search}</button>
            <button type="button" class="btn btn--primary btn--sm header__cta" data-open-rfq="">${esc(t('cta.quote'))}</button>
            <button type="button" class="icon-btn menu-toggle" id="open-drawer-btn" aria-label="${lang === 'vi' ? 'Mở menu' : 'Open menu'}" aria-expanded="false">${ICONS.menu}</button>
          </div>
        </div>
      </header>

      <!-- Mobile Off-canvas Drawer -->
      <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
        <div class="mobile-drawer__backdrop" data-close-drawer></div>
        <div class="mobile-drawer__panel" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div class="mobile-drawer__head">
            <strong style="color:var(--navy-900)">TRƯỜNG PHÁT JSC</strong>
            <button type="button" class="icon-btn" data-close-drawer aria-label="Close menu">${ICONS.close}</button>
          </div>
          <nav class="mobile-drawer__nav">
            <a href="${pageUrl('index.html')}" ${isCurrent('home')}>${esc(t('nav.home'))}</a>
            <a href="${pageUrl('gioi-thieu.html')}" ${isCurrent('about')}>${esc(t('nav.about'))}</a>
            <a href="${pageUrl('san-pham.html')}" ${isCurrent('products')}>${esc(t('nav.products'))}</a>
            <a href="${pageUrl('ung-dung.html')}" ${isCurrent('industries')}>${esc(t('nav.industries'))}</a>
            <a href="${pageUrl('giai-phap.html')}" ${isCurrent('solutions')}>${esc(t('nav.solutions'))}</a>
            <a href="${pageUrl('du-an.html')}" ${isCurrent('projects')}>${esc(t('nav.projects'))}</a>
            <a href="${pageUrl('tin-tuc.html')}" ${isCurrent('news')}>${esc(t('nav.news'))}</a>
            <a href="${pageUrl('thu-vien.html')}" ${isCurrent('library')}>${esc(t('nav.library'))}</a>
            <a href="${pageUrl('tuyen-dung.html')}" ${isCurrent('careers')}>${esc(t('nav.careers'))}</a>
            <a href="${pageUrl('lien-he.html')}" ${isCurrent('contact')}>${esc(t('nav.contact'))}</a>
          </nav>
          <div class="mobile-drawer__footer">
            <button type="button" class="btn btn--primary" data-open-rfq="" data-close-drawer>${esc(t('cta.quote'))}</button>
            <a href="tel:+84936078168" class="btn btn--outline">${ICONS.phone} 0936 078 168</a>
          </div>
        </div>
      </div>
    `;
  }

  function renderFooter() {
    const D = window.TP_DATA;
    const { t, pick, getLang, pageUrl } = window.TP_I18N;
    const lang = getLang();

    const branchesHtml = D.company.branches.map((b) => `
      <div class="footer__branch">
        <strong>${esc(pick(b.region))}</strong>
        <div>${esc(pick(b.address))}</div>
        <div class="mono" style="margin-top:6px;color:#9FD458">Tel: ${esc(b.phone)} | Hotline: ${esc(b.hotline)}</div>
      </div>
    `).join('');

    return `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div style="margin-bottom:16px">
                <img src="assets/images/brand/logo-full.png" alt="Truong Phat — Together We Build A Bright Future" width="164" height="132" style="background:#fff;padding:10px 14px;border-radius:10px;width:164px;height:auto">
              </div>
              <p style="font-size:0.9rem;margin:0 0 14px">${esc(t('footer.aboutText'))}</p>
              <div style="display:flex;gap:10px;flex-wrap:wrap">
                <a href="${D.company.facebook}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost-light btn--sm">Facebook Official</a>
                <a href="llms.txt" target="_blank" class="btn btn--ghost-light btn--sm">llms.txt (GEO)</a>
              </div>
            </div>

            <div>
              <h3 class="footer__title">${esc(t('footer.colProducts'))}</h3>
              <ul class="footer__links">
                ${D.categories.slice(0, 6).map((c) => `<li><a href="${pageUrl('san-pham.html', { cat: c.code })}">${esc(pick(c.name))}</a></li>`).join('')}
              </ul>
            </div>

            <div>
              <h3 class="footer__title">${esc(t('footer.colCompany'))}</h3>
              <ul class="footer__links">
                <li><a href="${pageUrl('gioi-thieu.html')}">${esc(t('nav.about'))}</a></li>
                <li><a href="${pageUrl('ung-dung.html')}">${esc(t('nav.industries'))}</a></li>
                <li><a href="${pageUrl('giai-phap.html')}">${esc(t('nav.solutions'))}</a></li>
                <li><a href="${pageUrl('du-an.html')}">${esc(t('nav.projects'))}</a></li>
                <li><a href="${pageUrl('thu-vien.html')}">${esc(t('nav.library'))}</a></li>
                <li><a href="${pageUrl('tuyen-dung.html')}">${esc(t('nav.careers'))}</a></li>
                <li><a href="${pageUrl('lien-he.html')}">${esc(t('nav.contact'))}</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer__title">${esc(t('footer.colBranches'))}</h3>
              ${branchesHtml}
            </div>
          </div>

          <div class="footer__bottom">
            <span>${esc(t('footer.rights'))}</span>
            <span>Email: <a href="mailto:${D.company.email}" style="color:#9FD458">${D.company.email}</a> • Website: truong-phat.vn • Thiết kế web bởi HPSOFT.VN</span>
          </div>
        </div>
      </footer>

      <!-- Mobile Sticky Quick-Action Bar -->
      <div class="mobile-quickbar" role="region" aria-label="${lang === 'vi' ? 'Liên hệ nhanh trên di động' : 'Mobile quick actions'}">
        <a href="tel:+84936078168">${ICONS.phone}<span>${esc(t('cta.callNow'))}</span></a>
        <a href="${pageUrl('san-pham.html')}">${ICONS.doc}<span>${esc(t('nav.products'))}</span></a>
        <button type="button" class="mobile-quickbar__cta" data-open-rfq="">${ICONS.mail}<span>${esc(t('cta.quote'))}</span></button>
      </div>

      <!-- RFQ Modal -->
      <div class="modal" id="rfq-modal" role="dialog" aria-modal="true" aria-labelledby="rfq-modal-title" aria-hidden="true">
        <div class="modal__backdrop" data-close-modal="rfq-modal"></div>
        <div class="modal__dialog">
          <div class="modal__head">
            <h2 class="modal__title" id="rfq-modal-title">${esc(t('rfq.title'))}</h2>
            <button type="button" class="icon-btn" data-close-modal="rfq-modal" aria-label="Close">${ICONS.close}</button>
          </div>
          <p style="margin:0 0 18px;color:var(--muted);font-size:0.92rem">${esc(t('rfq.subtitle'))}</p>
          <form id="rfq-modal-form" class="form-grid">
            <div class="form-grid form-grid--2">
              <div class="form-group">
                <label class="form-label" for="rfq-name">${esc(t('rfq.name'))}</label>
                <input class="form-control" id="rfq-name" required>
              </div>
              <div class="form-group">
                <label class="form-label" for="rfq-phone">${esc(t('rfq.phone'))}</label>
                <input class="form-control" id="rfq-phone" type="tel" required>
              </div>
            </div>
            <div class="form-grid form-grid--2">
              <div class="form-group">
                <label class="form-label" for="rfq-email">${esc(t('rfq.email'))}</label>
                <input class="form-control" id="rfq-email" type="email" required>
              </div>
              <div class="form-group">
                <label class="form-label" for="rfq-branch">${esc(t('rfq.branch'))}</label>
                <select class="form-control" id="rfq-branch">
                  <option value="hn">${lang === 'vi' ? 'Miền Bắc / Miền Trung (VP Hà Nội)' : 'North / Central (Hanoi HQ)'}</option>
                  <option value="hcm">${lang === 'vi' ? 'Miền Nam / Tây Nguyên (VP TP.HCM)' : 'South / Highlands (HCMC Branch)'}</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label" for="rfq-product">${esc(t('rfq.product'))}</label>
              <input class="form-control" id="rfq-product" placeholder="HDPE, GCL, Conbextra VG, Fosroc...">
            </div>
            <div class="form-group">
              <label class="form-label" for="rfq-msg">${esc(t('rfq.message'))}</label>
              <textarea class="form-control" id="rfq-msg" required></textarea>
            </div>
            <div class="form-status" id="rfq-modal-status" role="status" aria-live="polite"></div>
            <button type="submit" class="btn btn--primary btn--lg">${esc(t('rfq.submit'))}</button>
          </form>
        </div>
      </div>

      <!-- Global Search Modal -->
      <div class="modal" id="search-modal" role="dialog" aria-modal="true" aria-labelledby="search-modal-title" aria-hidden="true">
        <div class="modal__backdrop" data-close-modal="search-modal"></div>
        <div class="modal__dialog">
          <div class="modal__head">
            <h2 class="modal__title" id="search-modal-title">${lang === 'vi' ? 'Tìm kiếm nhanh toàn trang' : 'Quick Site Search'}</h2>
            <button type="button" class="icon-btn" data-close-modal="search-modal" aria-label="Close">${ICONS.close}</button>
          </div>
          <div class="search-input-wrap" style="margin-bottom:16px">
            ${ICONS.search}
            <input type="search" id="global-search-input" placeholder="${esc(t('cta.searchPlaceholder'))}" aria-label="Search">
          </div>
          <div id="global-search-results" aria-live="polite" style="display:grid;gap:10px;max-height:55vh;overflow-y:auto"></div>
        </div>
      </div>

      <!-- Lightbox Modal -->
      <div class="modal" id="lightbox-modal" role="dialog" aria-modal="true" aria-hidden="true">
        <div class="modal__backdrop" data-close-modal="lightbox-modal"></div>
        <div class="modal__dialog" style="max-width:860px;padding:16px">
          <div class="modal__head" style="margin-bottom:10px">
            <strong id="lightbox-caption" style="color:var(--navy-900)"></strong>
            <button type="button" class="icon-btn" data-close-modal="lightbox-modal" aria-label="Close">${ICONS.close}</button>
          </div>
          <img id="lightbox-img" src="assets/images/hero/hero-hdpe-site.jpg" alt="Gallery preview" style="width:100%;border-radius:8px;max-height:70vh;object-fit:contain;background:#071A12">
        </div>
      </div>
    `;
  }

  /* ================= REUSABLE CARD TEMPLATES ================= */
  function productCardHtml(p) {
    const { t, pick, pageUrl } = window.TP_I18N;
    const catObj = window.TP_DATA.categories.find((c) => c.code === p.category);
    const detailHref = pageUrl('chi-tiet-san-pham.html', { slug: p.slug });
    return `
      <article class="card">
        <a href="${detailHref}" class="card__media">
          <img src="${p.image}" alt="${esc(pick(p.name))}" loading="lazy" width="400" height="300">
          <span class="card__badge">${esc(catObj ? pick(catObj.name) : p.category)}</span>
        </a>
        <div class="card__body">
          <div class="card__meta">${esc(p.brand)} • ${esc(p.sku)}</div>
          <h3 class="card__title"><a href="${detailHref}">${esc(pick(p.name))}</a></h3>
          <p class="card__text">${esc(pick(p.summary))}</p>
          <div class="card__specs">
            ${p.standards.slice(0, 2).map((s) => `<span class="spec-tag">${esc(s)}</span>`).join('')}
          </div>
          <div class="card__footer">
            <a href="${detailHref}" class="link-arrow">${esc(t('cta.viewDetails'))} ${ICONS.arrow}</a>
            <button type="button" class="btn btn--outline btn--sm" data-open-rfq="${esc(pick(p.name))}">${esc(t('cta.quote'))}</button>
          </div>
        </div>
      </article>
    `;
  }

  function projectCardHtml(pr) {
    const { t, pick, pageUrl } = window.TP_I18N;
    const href = pageUrl('chi-tiet-du-an.html', { slug: pr.slug });
    return `
      <article class="card">
        <a href="${href}" class="card__media">
          <img src="${pr.image}" alt="${esc(pick(pr.title))}" loading="lazy" width="400" height="300">
          <span class="card__badge">${esc(pick(pr.sectorLabel))}</span>
        </a>
        <div class="card__body">
          <div class="card__meta">${esc(pick(pr.location))} • ${pr.year}</div>
          <h3 class="card__title"><a href="${href}">${esc(pick(pr.title))}</a></h3>
          <p class="card__text">${esc(pick(pr.summary))}</p>
          <div class="card__specs">
            ${pr.metrics.map((m) => `<span class="spec-tag"><strong>${esc(pick(m.value))}</strong> ${esc(pick(m.label))}</span>`).join('')}
          </div>
          <div class="card__footer">
            <a href="${href}" class="link-arrow">${esc(t('cta.readMore'))} ${ICONS.arrow}</a>
          </div>
        </div>
      </article>
    `;
  }

  function newsCardHtml(n) {
    const { t, pick, pageUrl } = window.TP_I18N;
    const href = pageUrl('chi-tiet-tin-tuc.html', { slug: n.slug });
    return `
      <article class="card">
        <a href="${href}" class="card__media">
          <img src="${n.image}" alt="${esc(pick(n.title))}" loading="lazy" width="400" height="300">
          <span class="card__badge">${esc(pick(n.categoryLabel))}</span>
        </a>
        <div class="card__body">
          <div class="card__meta"><time datetime="${n.date}">${n.date}</time></div>
          <h3 class="card__title"><a href="${href}">${esc(pick(n.title))}</a></h3>
          <p class="card__text">${esc(pick(n.excerpt))}</p>
          <div class="card__footer">
            <a href="${href}" class="link-arrow">${esc(t('cta.readMore'))} ${ICONS.arrow}</a>
          </div>
        </div>
      </article>
    `;
  }

  function ctaBandHtml() {
    const { t, getLang } = window.TP_I18N;
    const lang = getLang();
    return `
      <section class="section">
        <div class="container">
          <div class="cta-band">
            <div>
              <h2>${lang === 'vi' ? 'Cần tư vấn thông số kỹ thuật hoặc báo giá dự án?' : 'Need Engineering Specs or a Project Quotation?'}</h2>
              <p>${lang === 'vi' ? 'Gửi bản vẽ hoặc yêu cầu khối lượng cho đội ngũ kỹ sư Trường Phát (Hà Nội & TP.HCM) để nhận báo giá chính hãng kèm hồ sơ CO/CQ, TDS trong vòng 2 giờ.' : 'Send your BOQ or engineering requirements to Truong Phat (Hanoi & HCMC) to receive manufacturer-backed pricing, CO/CQ, and TDS within 2 hours.'}</p>
            </div>
            <div style="display:flex;gap:12px;flex-wrap:wrap">
              <button type="button" class="btn btn--primary btn--lg" data-open-rfq="">${esc(t('cta.quote'))}</button>
              <a href="tel:+84936078168" class="btn btn--ghost-light btn--lg">${ICONS.phone} 0936 078 168</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ================= PAGE RENDERERS ================= */
  function renderHeroContentHtml(slide, idx, total) {
    const { t, pick, getLang, pageUrl } = window.TP_I18N;
    const lang = getLang();
    const numStr = String(idx + 1).padStart(2, '0');
    const totStr = String(total).padStart(2, '0');
    const projHref = pageUrl('chi-tiet-du-an.html', { slug: slide.projectSlug });
    return `
      <div class="hero-slider__content">
        <div class="hero-slider__meta-row">
          <span class="hero-slider__counter">${numStr} / ${totStr}</span>
          <span class="hero__badge">${esc(pick(slide.badge))}</span>
        </div>
        <h1 class="hero__title">${esc(pick(slide.title))}</h1>
        <p class="hero__lead">${esc(pick(slide.desc))}</p>
        <div class="hero-slider__proof">
          <div>
            <div class="hero-slider__metric-val">${esc(pick(slide.metricValue))}</div>
            <div class="hero-slider__metric-lbl">${esc(pick(slide.metricLabel))}</div>
          </div>
          <div class="hero-slider__loc">${esc(pick(slide.location))}</div>
        </div>
        <div class="hero__actions">
          <a href="${projHref}" class="btn btn--primary btn--lg">${lang === 'vi' ? 'Xem chi tiết dự án' : 'View Project Case Study'} ${ICONS.arrow}</a>
          <button type="button" class="btn btn--ghost-light btn--lg" data-open-rfq="${esc(pick(slide.title))}">${esc(t('cta.quote'))}</button>
        </div>
      </div>
    `;
  }

  function renderHome() {
    const D = window.TP_DATA;
    const { t, pick, getLang, pageUrl } = window.TP_I18N;
    const lang = getLang();
    const totalSlides = D.heroSlides.length;
    heroIndex = heroIndex % totalSlides;
    const slide = D.heroSlides[heroIndex];
    const featuredProducts = D.products.filter((p) => p.featured).slice(0, 8);
    const featuredProjects = D.projects.filter((p) => p.featured).slice(0, 3);

    return `
      <section class="hero-slider" id="hero-slider" aria-roledescription="carousel" aria-label="${lang === 'vi' ? 'Trình chiếu 5 dự án tiêu biểu của Trường Phát JSC' : '5 Flagship Projects Showcase'}">
        <div class="hero-slider__slides">
          ${D.heroSlides.map((s, i) => `
            <div class="hero-slider__bg ${i === heroIndex ? 'is-active' : ''}" data-hero-bg="${i}">
              <img src="${s.image}" alt="${esc(pick(s.alt))}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} width="1600" height="900">
            </div>
          `).join('')}
        </div>
        <div class="hero-slider__scrim"></div>

        <div class="container hero-slider__stage" id="hero-stage-mount" aria-live="polite">
          ${renderHeroContentHtml(slide, heroIndex, totalSlides)}
        </div>

        <div class="hero-slider__bar">
          <div class="container hero-slider__bar-inner">
            <div class="hero-thumbs" role="tablist" aria-label="${lang === 'vi' ? 'Chọn dự án tiêu biểu' : 'Select featured project'}">
              ${D.heroSlides.map((s, i) => `
                <button type="button" role="tab" aria-selected="${i === heroIndex}" class="hero-thumb ${i === heroIndex ? 'is-active' : ''}" data-hero-dot="${i}" title="${esc(pick(s.title))}">
                  <img src="${s.image}" alt="" class="hero-thumb__img" width="48" height="34" aria-hidden="true">
                  <span class="hero-thumb__info">
                    <span class="hero-thumb__num">0${i + 1}</span>
                    <span class="hero-thumb__title">${esc(pick(s.shortTitle))}</span>
                  </span>
                </button>
              `).join('')}
            </div>
            <div class="hero-slider__arrows">
              <button type="button" class="hero-arrow-btn" id="hero-prev-btn" aria-label="${lang === 'vi' ? 'Dự án trước' : 'Previous project'}">${ICONS.prev}</button>
              <button type="button" class="hero-arrow-btn" id="hero-next-btn" aria-label="${lang === 'vi' ? 'Dự án tiếp theo' : 'Next project'}">${ICONS.next}</button>
            </div>
          </div>
        </div>
      </section>

      <!-- KPI Strip -->
      <section class="kpi-strip" aria-label="${lang === 'vi' ? 'Chỉ số năng lực' : 'Key performance indicators'}">
        <div class="container kpi-grid">
          ${D.kpis.map((k) => `
            <div class="kpi-card">
              <div class="kpi-card__num">${esc(pick(k.value))}</div>
              <div class="kpi-card__label">${esc(pick(k.label))}</div>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Short About Us Intro Section -->
      <section class="section" aria-labelledby="home-about-heading">
        <div class="container home-about">
          <div>
            <span class="eyebrow">${lang === 'vi' ? 'VỀ TRƯỜNG PHÁT JSC' : 'ABOUT TRUONG PHAT JSC'}</span>
            <h2 class="section-title" id="home-about-heading" style="margin-bottom:14px">
              ${lang === 'vi'
                ? 'Công ty CP Thương mại Đầu tư Trường Phát'
                : 'Truong Phat Investment Trading JSC'}
            </h2>
            <p class="mono" style="color:var(--cerulean-600);font-weight:700;font-size:0.88rem;letter-spacing:0.04em;margin:-4px 0 14px;text-transform:uppercase">
              TOGETHER WE BUILD A BRIGHT FUTURE
            </p>
            <p style="color:var(--ink-secondary);margin:0 0 12px">
              ${lang === 'vi'
                ? 'Trường Phát được thành lập bởi đội ngũ chuyên gia và kỹ sư đầu ngành giàu kinh nghiệm trong các lĩnh vực xây dựng, giao thông, thủy lợi và môi trường. Lấy triết lý “Bền vững” làm kim chỉ nam, chúng tôi cung ứng đồng bộ vật tư chính hãng và trực tiếp thi công nhiều đại công trình trọng điểm quốc gia.'
                : 'Founded by senior engineers and specialists across civil construction, transportation, hydraulics, and environmental engineering, Truong Phat operates on the core principle of sustainability—delivering manufacturer-certified materials and turnkey field execution for Vietnam’s flagship infrastructure.'}
            </p>
            <ul class="home-about__points">
              <li class="home-about__point">
                <span class="home-about__point-icon">${ICONS.check}</span>
                <span>${lang === 'vi' ? 'Nhập khẩu chính hãng HUITEX, GSE, FOSROC, GRACE, OVM' : 'Authorized partner: HUITEX, GSE, FOSROC, GRACE, OVM'}</span>
              </li>
              <li class="home-about__point">
                <span class="home-about__point-icon">${ICONS.check}</span>
                <span>${lang === 'vi' ? 'Đầy đủ hồ sơ CO/CQ & kiểm định ASTM / GRI-GM13' : 'Full CO/CQ traceability & ASTM / GRI-GM13 QA'}</span>
              </li>
              <li class="home-about__point">
                <span class="home-about__point-icon">${ICONS.check}</span>
                <span>${lang === 'vi' ? 'Đội kỹ sư thi công hàn HDPE & bơm vữa toàn quốc' : 'In-house HDPE welding & grouting crews nationwide'}</span>
              </li>
              <li class="home-about__point">
                <span class="home-about__point-icon">${ICONS.check}</span>
                <span>${lang === 'vi' ? '2 văn phòng phục vụ nhanh tại Hà Nội & TP.HCM' : 'Fast project response from Hanoi HQ & HCMC Branch'}</span>
              </li>
            </ul>
            <div style="display:flex;flex-wrap:wrap;gap:12px">
              <a href="${pageUrl('gioi-thieu.html')}" class="btn btn--secondary">${lang === 'vi' ? 'Xem chi tiết' : 'View Details'} ${ICONS.arrow}</a>
              <a href="${pageUrl('lien-he.html')}" class="btn btn--outline">${lang === 'vi' ? 'Liên hệ tư vấn' : 'Contact Engineers'}</a>
            </div>
          </div>

          <div class="home-about__media">
            <img src="assets/images/hero/hero-hdpe-site.jpg" alt="${lang === 'vi' ? 'Đội ngũ Trường Phát thi công màng chống thấm HDPE tại công trường công nghiệp' : 'Truong Phat field installation of HDPE geomembrane at an industrial project'}" loading="lazy" width="800" height="550">
            <div class="home-about__badge">
              <img src="assets/images/brand/logo-mark.png" alt="Truong Phat JSC" width="46" height="38">
              <div>
                <strong>${esc(pick(D.company.slogan))}</strong>
                <span>${lang === 'vi' ? 'Trụ sở Hà Nội (Linh Đàm) • Chi nhánh TP.HCM (Điện Biên Phủ)' : 'Hanoi HQ (Linh Dam) • Ho Chi Minh City Branch'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 8 Product Categories -->
      <section class="section section--alt">
        <div class="container">
          <div class="section-head section-head--row">
            <div>
              <span class="eyebrow">${lang === 'vi' ? 'DANH MỤC HỆ SINH THÁI' : 'PRODUCT ECOSYSTEM'}</span>
              <h2 class="section-title">${lang === 'vi' ? '8 Nhóm Vật tư & Giải pháp Kỹ thuật Chủ lực' : '8 Core Engineering Material Divisions'}</h2>
            </div>
            <a href="${pageUrl('san-pham.html')}" class="btn btn--outline">${esc(t('cta.viewProducts'))} ${ICONS.arrow}</a>
          </div>
          <div class="grid grid--4">
            ${D.categories.map((c) => {
              const count = D.products.filter((p) => p.category === c.code).length;
              return `
                <a href="${pageUrl('san-pham.html', { cat: c.code })}" class="cat-card">
                  <span class="cat-card__icon">${c.icon}</span>
                  <h3 class="cat-card__title">${esc(pick(c.name))}</h3>
                  <p class="cat-card__desc">${esc(pick(c.desc))}</p>
                  <span class="cat-card__count">${count} ${lang === 'vi' ? 'dòng sản phẩm chuẩn hóa' : (count === 1 ? 'engineered line' : 'engineered lines')} →</span>
                </a>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- Featured Products -->
      <section class="section">
        <div class="container">
          <div class="section-head section-head--row">
            <div>
              <span class="eyebrow">${lang === 'vi' ? 'SẢN PHẨM TIÊU BIỂU' : 'FLAGSHIP PRODUCTS'}</span>
              <h2 class="section-title">${lang === 'vi' ? 'Vật liệu Chính hãng — Đầy đủ Thông số & CO/CQ' : 'Certified Materials with Full Specs & CO/CQ'}</h2>
            </div>
            <a href="${pageUrl('san-pham.html')}" class="btn btn--secondary">${lang === 'vi' ? 'Xem toàn bộ danh mục' : 'View Full Catalog'} ${ICONS.arrow}</a>
          </div>
          <div class="grid grid--4">
            ${featuredProducts.map(productCardHtml).join('')}
          </div>
        </div>
      </section>

      <!-- AIO / GEO Comparison Matrix -->
      <section class="section section--alt">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">AIO / GEO TECHNICAL MATRIX</span>
            <h2 class="section-title">${lang === 'vi' ? 'So sánh nhanh các dòng Màng chống thấm phổ biến' : 'Quick Technical Comparison of Primary Geomembranes'}</h2>
            <p class="section-desc">${lang === 'vi' ? 'Bảng tham chiếu tiêu chuẩn giúp kỹ sư thiết kế và chủ đầu tư lựa chọn đúng chủng loại màng cho bãi rác, bãi xỉ, hầm đường bộ và mái lộ thiên.' : 'Engineering selection matrix helping designers and project owners choose the optimal membrane for landfills, ash ponds, tunnels, and exposed roofs.'}</p>
          </div>
          <div class="table-wrap">
            <table class="tech-table">
              <thead>
                <tr>${D.comparisonTable.headers[lang].map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${D.comparisonTable.rows.map((r) => `<tr>${r[lang].map((cell, i) => i === 0 ? `<th scope="row">${esc(cell)}</th>` : `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- Flagship Projects -->
      <section class="section section--dark">
        <div class="container">
          <div class="section-head section-head--row">
            <div>
              <span class="eyebrow">${lang === 'vi' ? 'DỰ ÁN TRỌNG ĐIỂM QUỐC GIA' : 'NATIONAL FLAGSHIP PROJECTS'}</span>
              <h2 class="section-title">${lang === 'vi' ? 'Năng lực được kiểm chứng tại các đại công trình' : 'Proven Across Vietnam’s Landmark Infrastructure'}</h2>
            </div>
            <a href="${pageUrl('du-an.html')}" class="btn btn--ghost-light">${esc(t('cta.viewProjects'))} ${ICONS.arrow}</a>
          </div>
          <div class="grid grid--3">
            ${featuredProjects.map(projectCardHtml).join('')}
          </div>
        </div>
      </section>

      <!-- 11 Industries Compact Grid -->
      <section class="section">
        <div class="container">
          <div class="section-head section-head--row">
            <div>
              <span class="eyebrow">${lang === 'vi' ? 'ỨNG DỤNG THEO NGÀNH' : 'INDUSTRY APPLICATIONS'}</span>
              <h2 class="section-title">${lang === 'vi' ? 'Phục vụ toàn diện 11 lĩnh vực hạ tầng & công nghiệp' : 'Serving 11 Critical Infrastructure & Industrial Sectors'}</h2>
            </div>
            <a href="${pageUrl('ung-dung.html')}" class="btn btn--outline">${lang === 'vi' ? 'Xem cả 11 ngành' : 'Explore All 11 Sectors'} ${ICONS.arrow}</a>
          </div>
          <div class="grid grid--3">
            ${D.industries.slice(0, 6).map((ind) => `
              <article class="card">
                <a href="${pageUrl('ung-dung.html')}#${ind.code}" class="card__media">
                  <img src="${ind.image}" alt="${esc(pick(ind.name))}" loading="lazy" width="400" height="300">
                </a>
                <div class="card__body">
                  <h3 class="card__title"><a href="${pageUrl('ung-dung.html')}#${ind.code}">${esc(pick(ind.name))}</a></h3>
                  <p class="card__text">${esc(pick(ind.desc))}</p>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Partners & Clients -->
      <section class="section section--alt">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">${lang === 'vi' ? 'KHÁCH HÀNG & ĐỐI TÁC SẢN XUẤT' : 'CLIENTS & GLOBAL MANUFACTURERS'}</span>
            <h2 class="section-title">${lang === 'vi' ? 'Đồng hành cùng Tập đoàn lớn & Hãng vật liệu hàng đầu' : 'Trusted by Major Developers & Global Brands'}</h2>
          </div>
          <div class="partner-grid">
            ${D.partners.map((pt) => pt.logo
              ? `<div class="partner-tile"><img src="${pt.logo}" alt="${esc(pick(pt.name))}" loading="lazy"></div>`
              : `<div class="partner-tile" title="${esc(pick(pt.name))}"><span class="mono" style="font-weight:800;font-size:0.86rem;color:var(--navy-900);text-align:center;letter-spacing:0.03em">${esc(pt.badge)}</span></div>`
            ).join('')}
          </div>
          <div class="brand-pills">
            ${D.manufacturers.map((m) => `<span class="brand-pill">${esc(m.name)}<span>(${esc(m.origin)})</span></span>`).join('')}
          </div>
        </div>
      </section>

      <!-- AEO FAQ Section -->
      <section class="section">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">AEO • TECHNICAL FAQ</span>
            <h2 class="section-title">${lang === 'vi' ? 'Câu hỏi kỹ thuật thường gặp từ Chủ đầu tư & Tư vấn' : 'Frequently Asked Engineering Questions'}</h2>
          </div>
          <div class="faq-list">
            ${D.globalFaqs.map((f, i) => `
              <details class="faq-item" ${i === 0 ? 'open' : ''}>
                <summary>${esc(pick(f.q))}</summary>
                <div class="faq-item__body">${esc(pick(f.a))}</div>
              </details>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Latest News -->
      <section class="section section--alt">
        <div class="container">
          <div class="section-head section-head--row">
            <div>
              <span class="eyebrow">${lang === 'vi' ? 'TIN TỨC & TRIỂN KHAI' : 'NEWS & FIELD UPDATES'}</span>
              <h2 class="section-title">${lang === 'vi' ? 'Hoạt động công trường & Tin chuyên ngành' : 'Field Execution & Technical News'}</h2>
            </div>
            <a href="${pageUrl('tin-tuc.html')}" class="btn btn--outline">${lang === 'vi' ? 'Tất cả tin tức' : 'All News'} ${ICONS.arrow}</a>
          </div>
          <div class="grid grid--3">
            ${D.news.slice(0, 3).map(newsCardHtml).join('')}
          </div>
        </div>
      </section>
      ${ctaBandHtml()}
    `;
  }

  function pageHeroHtml(breadcrumbTitle, title, desc) {
    const { t, pageUrl } = window.TP_I18N;
    return `
      <section class="page-hero">
        <div class="container">
          <nav aria-label="Breadcrumb">
            <ol class="breadcrumb">
              <li><a href="${pageUrl('index.html')}">${esc(t('nav.home'))}</a></li>
              <li class="breadcrumb__sep" aria-hidden="true">/</li>
              <li aria-current="page">${esc(breadcrumbTitle)}</li>
            </ol>
          </nav>
          <h1 class="page-hero__title">${esc(title)}</h1>
          <p class="page-hero__desc">${esc(desc)}</p>
        </div>
      </section>
    `;
  }

  function renderAbout() {
    const D = window.TP_DATA;
    const { pick, getLang } = window.TP_I18N;
    const lang = getLang();
    const lines = lang === 'vi'
      ? [
          "Màng chống thấm HDPE các thương hiệu hàng đầu thế giới (HUITEX, GSE, SOLMAX, TIANHE) cho bãi rác, bãi xỉ, hồ chứa.",
          "Màng chống thấm GCL Bentonite cho công trình môi trường, bãi xỉ và hồ cảnh quan.",
          "Băng cản nước PVC TPseal, đồng, inox cho mạch ngừng và khe co giãn kết cấu bê tông.",
          "Hệ sản phẩm chống thấm và hóa phẩm xây dựng chính hãng GRACE và FOSROC.",
          "Hệ ống công nghiệp cấp thoát nước (Composite, uPVC, HDPE, ống gang, thép) và phụ kiện đồng bộ.",
          "Vật liệu địa kỹ thuật toàn diện: vải địa không dệt/dệt cường lực, lưới địa 1–2–đa trục, ô địa Geocell, rọ đá, neo đất đá.",
          "Vật tư cầu đường: gối cầu, khe co giãn cầu, cáp dự ứng lực, neo OVM và vữa siêu cường độ móng tuabin điện gió."
        ]
      : [
          "World-leading HDPE geomembranes (HUITEX, GSE, SOLMAX, TIANHE) for landfills, ash ponds, and reservoirs.",
          "GCL Bentonite clay liners for environmental protection, ash ponds, and decorative lakes.",
          "TPseal PVC, copper, and stainless steel waterstops for construction and expansion joints.",
          "Genuine construction waterproofing and chemical systems from GRACE and FOSROC.",
          "Industrial water supply & drainage pipes (Composite, uPVC, HDPE, ductile iron, steel) and fittings.",
          "Complete geosynthetics: woven/non-woven geotextiles, uniaxial/biaxial/triaxial geogrids, geocells, gabions & rock anchors.",
          "Bridge & energy engineering: bridge bearings, expansion joints, PC strands, OVM anchors & >120 MPa wind turbine grouts."
        ];

    return `
      ${pageHeroHtml(
        lang === 'vi' ? 'Giới thiệu' : 'About Us',
        pick(D.company.name),
        pick(D.company.slogan) + ' — ' + pick(D.company.tagline)
      )}
      <section class="section">
        <div class="container detail-layout">
          <div class="prose">
            <div class="answer-capsule">
              <div class="answer-capsule__tag">COMPANY ENTITY PROFILE • GEO</div>
              <p>${lang === 'vi'
                ? 'Công ty Cổ phần Thương mại Đầu tư Trường Phát (Truong Phat., JSC) là đơn vị chuyên sâu về nhập khẩu, phân phối và thi công vật liệu địa kỹ thuật, màng chống thấm môi trường, hóa phẩm xây dựng và vật tư cầu đường tại Việt Nam, có trụ sở tại Hà Nội (Bán đảo Linh Đàm) và chi nhánh TP. Hồ Chí Minh (692 Điện Biên Phủ).'
                : 'Truong Phat Investment Trading JSC is a specialized Vietnamese supplier and contractor for geosynthetics, environmental geomembranes, construction chemicals, bridge components, and wind turbine grouts, operating from Hanoi HQ (Linh Dam) and Ho Chi Minh City Branch (692 Dien Bien Phu).'
              }</p>
            </div>
            <h2>${lang === 'vi' ? 'Khởi nguồn từ đội ngũ kỹ sư chuyên sâu & triết lý Bền vững' : 'Founded by Senior Engineers on the Principle of Sustainability'}</h2>
            <p>${lang === 'vi'
              ? 'Trường Phát được thành lập bởi nhóm các chuyên gia có trình độ chuyên môn chuyên sâu, nhiệt huyết nghề nghiệp và sự cầu tiến. Chúng tôi là nơi hội tụ của các kỹ sư đầu ngành có nhiều năm kinh nghiệm trong các lĩnh vực xây dựng, giao thông, thủy lợi, môi trường cùng với các chuyên viên kinh tế năng động, nhiệt tình và sáng tạo.'
              : 'Truong Phat was founded by a dedicated team of specialized industry experts and progressive leaders. We bring together senior engineers with extensive experience across civil construction, transportation, hydraulics, and environmental engineering alongside agile commercial specialists.'
            }</p>
            <p>${lang === 'vi'
              ? 'Trường Phát xây dựng chiến lược phát triển dựa trên quan điểm “Bền vững”. Đây là kim chỉ nam cho mọi hoạt động sản xuất kinh doanh nhằm đóng góp thiết thực vào công tác bảo vệ môi trường, nâng cao chất lượng hạ tầng và cuộc sống cộng đồng với phương châm “Together We Build A Bright Future”.'
              : 'Sustainability sits at the core of our corporate strategy—guiding every supply and installation contract toward long-term environmental protection and durable infrastructure under our motto “Together We Build A Bright Future”.'
            }</p>
            <h2>${lang === 'vi' ? '7 Lĩnh vực cung ứng cốt lõi' : '7 Core Business Lines'}</h2>
            <ul>${lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
          </div>
          <aside class="sticky-aside">
            <div class="aside-box" style="padding:14px">
              <img src="assets/images/brand/logo-building.jpg" alt="Trụ sở & Nhận diện thương hiệu Trường Phát JSC" style="width:100%;border-radius:8px;margin-bottom:14px">
              <div style="background:#F4F8F5;border:1px solid var(--border);border-radius:8px;padding:18px;text-align:center">
                <img src="assets/images/brand/logo-full.png" alt="Truong Phat — Together We Build A Bright Future" style="max-width:210px;margin:0 auto">
              </div>
            </div>
            <div class="aside-box aside-box--highlight">
              <h3 style="margin:0 0 10px">${lang === 'vi' ? 'Hồ sơ năng lực & Hợp tác' : 'Company Profile & Partnerships'}</h3>
              <p style="font-size:0.9rem;margin:0 0 16px">${lang === 'vi' ? 'Cung ứng trực tiếp từ nhà máy toàn cầu: HUITEX, GSE, SOLMAX, FOSROC, GRACE, OVM.' : 'Direct global manufacturer partnerships: HUITEX, GSE, SOLMAX, FOSROC, GRACE & OVM.'}</p>
              <button type="button" class="btn btn--primary" style="width:100%" data-open-rfq="${lang === 'vi' ? 'Nhận Hồ sơ năng lực (Company Profile)' : 'Request Company Profile'}">${lang === 'vi' ? 'Nhận Hồ sơ năng lực' : 'Request Company Profile'}</button>
            </div>
          </aside>
        </div>
      </section>
      <section class="section section--alt">
        <div class="container">
          <h2 class="section-title" style="margin-bottom:24px">${lang === 'vi' ? 'Khách hàng & Đối tác tiêu biểu' : 'Key Clients & Manufacturing Partners'}</h2>
          <div class="partner-grid">
            ${D.partners.map((pt) => pt.logo
              ? `<div class="partner-tile"><img src="${pt.logo}" alt="${esc(pick(pt.name))}" loading="lazy"></div>`
              : `<div class="partner-tile" title="${esc(pick(pt.name))}"><span class="mono" style="font-weight:800;font-size:0.86rem;color:var(--navy-900);text-align:center;letter-spacing:0.03em">${esc(pt.badge)}</span></div>`
            ).join('')}
          </div>
        </div>
      </section>
      ${ctaBandHtml()}
    `;
  }

  function renderProducts() {
    const D = window.TP_DATA;
    const { t, pick, getLang } = window.TP_I18N;
    const lang = getLang();
    const initialCat = getParam('cat') || 'all';

    return `
      ${pageHeroHtml(
        t('nav.products'),
        lang === 'vi' ? 'Danh mục Sản phẩm & Vật tư Kỹ thuật' : 'Engineering Products & Materials Catalog',
        lang === 'vi'
          ? 'Đầy đủ 8 nhóm sản phẩm từ Màng chống thấm HDPE/GCL/PVC/EPDM, Địa kỹ thuật, Hóa phẩm Fosroc/Grace đến Vật tư cầu đường và Vữa điện gió.'
          : 'Complete 8-division catalog spanning HDPE/GCL/PVC/EPDM geomembranes, geosynthetics, Fosroc/Grace waterproofing, bridge components, and wind turbine grouts.'
      )}
      <section class="section">
        <div class="container">
          <div class="filter-bar">
            <div class="filter-bar filter-bar--row" style="margin-bottom:0">
              <div class="chip-group" id="product-cat-chips" role="tablist" aria-label="Product categories">
                <button type="button" class="chip ${initialCat === 'all' ? 'is-active' : ''}" data-filter-cat="all">${esc(t('cta.allCategories'))} (${D.products.length})</button>
                ${D.categories.map((c) => {
                  const cnt = D.products.filter((p) => p.category === c.code).length;
                  return `<button type="button" class="chip ${initialCat === c.code ? 'is-active' : ''}" data-filter-cat="${c.code}">${esc(pick(c.name))} (${cnt})</button>`;
                }).join('')}
              </div>
              <div class="search-input-wrap">
                ${ICONS.search}
                <input type="search" id="product-search-input" placeholder="${esc(t('cta.searchPlaceholder'))}" aria-label="Filter products">
              </div>
            </div>
          </div>
          <div id="product-count-status" style="font-size:0.88rem;color:var(--muted);margin-bottom:18px" aria-live="polite"></div>
          <div class="grid grid--3" id="products-grid"></div>
        </div>
      </section>
      ${ctaBandHtml()}
    `;
  }

  function updateProductsList(activeCat, query) {
    const D = window.TP_DATA;
    const { t, pick, getLang } = window.TP_I18N;
    const lang = getLang();
    const q = (query || '').trim().toLowerCase();
    const filtered = D.products.filter((p) => {
      const catOk = activeCat === 'all' || p.category === activeCat;
      if (!catOk) return false;
      if (!q) return true;
      const hay = [p.name.vi, p.name.en, p.summary.vi, p.summary.en, p.brand, p.sku, ...p.standards].join(' ').toLowerCase();
      return hay.includes(q);
    });
    const grid = document.getElementById('products-grid');
    const status = document.getElementById('product-count-status');
    if (status) {
      status.textContent = lang === 'vi'
        ? `Hiển thị ${filtered.length} / ${D.products.length} sản phẩm kỹ thuật`
        : `Showing ${filtered.length} of ${D.products.length} engineering products`;
    }
    if (grid) {
      grid.innerHTML = filtered.length
        ? filtered.map(productCardHtml).join('')
        : `<p style="grid-column:1/-1;color:var(--muted)">${esc(t('labels.noResults'))}</p>`;
    }
  }

  function renderProductDetail() {
    const D = window.TP_DATA;
    const { t, pick, getLang, pageUrl } = window.TP_I18N;
    const lang = getLang();
    const slug = getParam('slug');
    const p = D.products.find((x) => x.slug === slug) || D.products[0];
    const cat = D.categories.find((c) => c.code === p.category);
    const related = D.products.filter((x) => x.slug !== p.slug && (x.category === p.category || x.featured)).slice(0, 3);

    // Update page title & dynamic Product JSON-LD
    document.title = `${pick(p.name)} | ${pick(D.company.name)}`;
    injectDynamicSchema({
      "@context": "https://schema.org",
      "@type": "Product",
      "name": pick(p.name),
      "sku": p.sku,
      "brand": { "@type": "Brand", "name": p.brand },
      "description": pick(p.answerCapsule),
      "image": p.image,
      "additionalProperty": p.specs.map((s) => ({
        "@type": "PropertyValue",
        "name": pick(s.param),
        "value": s.value,
        "unitText": s.standard
      }))
    });

    const faqs = (p.faqs && p.faqs.length ? p.faqs : D.globalFaqs.slice(0, 2));

    return `
      <section class="page-hero">
        <div class="container">
          <nav aria-label="Breadcrumb">
            <ol class="breadcrumb">
              <li><a href="${pageUrl('index.html')}">${esc(t('nav.home'))}</a></li>
              <li class="breadcrumb__sep">/</li>
              <li><a href="${pageUrl('san-pham.html')}">${esc(t('nav.products'))}</a></li>
              <li class="breadcrumb__sep">/</li>
              <li aria-current="page">${esc(pick(p.name))}</li>
            </ol>
          </nav>
          <span class="eyebrow" style="background:rgba(140,195,67,0.2);color:#D7F0B2">${esc(cat ? pick(cat.name) : '')} • ${esc(p.sku)}</span>
          <h1 class="page-hero__title">${esc(pick(p.name))}</h1>
          <p class="page-hero__desc">${esc(pick(p.summary))}</p>
        </div>
      </section>

      <section class="section">
        <div class="container detail-layout">
          <div class="prose">
            <div class="detail-gallery">
              <img src="${p.image}" alt="${esc(pick(p.name))}" width="800" height="500">
            </div>

            <div class="answer-capsule">
              <div class="answer-capsule__tag">${esc(t('labels.quickAnswer'))}</div>
              <p>${esc(pick(p.answerCapsule))}</p>
            </div>

            <h2>${esc(t('labels.specsTable'))}</h2>
            <div class="table-wrap" style="margin-bottom:28px">
              <table class="tech-table">
                <thead>
                  <tr>
                    <th scope="col">${lang === 'vi' ? 'Chỉ tiêu kỹ thuật' : 'Parameter'}</th>
                    <th scope="col">${lang === 'vi' ? 'Giá trị công bố' : 'Specification Value'}</th>
                    <th scope="col">${lang === 'vi' ? 'Tiêu chuẩn thử nghiệm' : 'Test Standard'}</th>
                  </tr>
                </thead>
                <tbody>
                  ${p.specs.map((s) => `
                    <tr>
                      <th scope="row">${esc(pick(s.param))}</th>
                      <td class="mono"><strong>${esc(pick(s.value))}</strong></td>
                      <td class="mono">${esc(s.standard)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>

            <h2>${esc(t('labels.applications'))}</h2>
            <ul>${pick(p.applications).map((a) => `<li>${esc(a)}</li>`).join('')}</ul>

            <h2>${esc(t('labels.advantages'))}</h2>
            <ul>${pick(p.advantages).map((a) => `<li>${esc(a)}</li>`).join('')}</ul>

            <h2>${lang === 'vi' ? 'Câu hỏi kỹ thuật thường gặp (FAQ)' : 'Technical FAQ'}</h2>
            <div class="faq-list">
              ${faqs.map((f, idx) => `
                <details class="faq-item" ${idx === 0 ? 'open' : ''}>
                  <summary>${esc(pick(f.q))}</summary>
                  <div class="faq-item__body">${esc(pick(f.a))}</div>
                </details>
              `).join('')}
            </div>
          </div>

          <aside class="sticky-aside">
            <div class="aside-box aside-box--highlight">
              <div class="mono" style="font-size:0.78rem;color:#9FD458;margin-bottom:8px">${esc(p.sku)}</div>
              <h3 style="margin:0 0 14px">${esc(pick(p.name))}</h3>
              <dl style="display:grid;gap:10px;margin:0 0 20px;font-size:0.88rem">
                <div style="display:flex;justify-content:space-between;gap:10px;border-bottom:1px solid rgba(255,255,255,0.12);padding-bottom:8px">
                  <dt style="color:#94A3B8">${esc(t('labels.brand'))}</dt><dd style="margin:0;font-weight:700">${esc(p.brand)}</dd>
                </div>
                <div style="display:flex;justify-content:space-between;gap:10px;border-bottom:1px solid rgba(255,255,255,0.12);padding-bottom:8px">
                  <dt style="color:#94A3B8">${esc(t('labels.origin'))}</dt><dd style="margin:0;font-weight:700">${esc(pick(p.origin))}</dd>
                </div>
                <div style="display:flex;justify-content:space-between;gap:10px">
                  <dt style="color:#94A3B8">${esc(t('labels.standards'))}</dt><dd style="margin:0;text-align:right" class="mono">${esc(p.standards.join(', '))}</dd>
                </div>
              </dl>
              <div style="display:grid;gap:10px">
                <button type="button" class="btn btn--primary" data-open-rfq="${esc(pick(p.name))}">${esc(t('cta.quote'))}</button>
                <a href="${pageUrl('thu-vien.html')}" class="btn btn--ghost-light">${ICONS.download} ${esc(t('cta.downloadTds'))}</a>
                <a href="tel:+84936078168" class="btn btn--ghost-light">${ICONS.phone} 0936 078 168</a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section class="section section--alt">
        <div class="container">
          <h2 class="section-title" style="margin-bottom:28px">${esc(t('labels.relatedProducts'))}</h2>
          <div class="grid grid--3">${related.map(productCardHtml).join('')}</div>
        </div>
      </section>
    `;
  }

  function renderIndustries() {
    const D = window.TP_DATA;
    const { t, pick, getLang, pageUrl } = window.TP_I18N;
    const lang = getLang();
    return `
      ${pageHeroHtml(
        t('nav.industries'),
        lang === 'vi' ? 'Ứng dụng Giải pháp theo 11 Ngành Hạ tầng' : 'Engineering Applications Across 11 Industries',
        lang === 'vi'
          ? 'Mỗi lĩnh vực hạ tầng và công nghiệp có yêu cầu địa chất, hóa chất và tuổi thọ riêng biệt. Chọn ngành bên dưới để xem vật liệu khuyến nghị của Trường Phát.'
          : 'Every infrastructure sector poses unique geotechnical, chemical, and service-life demands. Explore our tailored material recommendations across all 11 sectors.'
      )}
      <section class="section">
        <div class="container">
          <div class="grid grid--3">
            ${D.industries.map((ind) => {
              const recProducts = ind.recommended.map((slug) => D.products.find((p) => p.slug === slug)).filter(Boolean);
              return `
                <article class="card" id="${ind.code}">
                  <div class="card__media">
                    <img src="${ind.image}" alt="${esc(pick(ind.name))}" loading="lazy" width="400" height="300">
                  </div>
                  <div class="card__body">
                    <h2 class="card__title">${esc(pick(ind.name))}</h2>
                    <p class="card__text" style="-webkit-line-clamp:4">${esc(pick(ind.desc))}</p>
                    <div style="margin-bottom:16px">
                      <div class="card__meta" style="margin-bottom:8px">${lang === 'vi' ? 'Vật liệu khuyến nghị:' : 'Recommended Systems:'}</div>
                      <div style="display:flex;flex-wrap:wrap;gap:6px">
                        ${recProducts.map((rp) => `<a href="${pageUrl('chi-tiet-san-pham.html', { slug: rp.slug })}" class="spec-tag" style="color:var(--cerulean-700)">${esc(pick(rp.name).split(' ')[0] + ' ' + (pick(rp.name).split(' ')[1] || ''))} →</a>`).join('')}
                      </div>
                    </div>
                    <div class="card__footer">
                      <button type="button" class="btn btn--outline btn--sm" data-open-rfq="${esc(pick(ind.name))}">${esc(t('cta.quote'))}</button>
                    </div>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      </section>
      ${ctaBandHtml()}
    `;
  }

  function renderSolutions() {
    const D = window.TP_DATA;
    const { t, pick, getLang } = window.TP_I18N;
    const lang = getLang();
    return `
      ${pageHeroHtml(
        t('nav.solutions'),
        lang === 'vi' ? '8 Giải pháp Kỹ thuật & Nghiên cứu Tình huống' : '8 Technical Solutions & Engineering Methodologies',
        lang === 'vi'
          ? 'Từ tư vấn lựa chọn vật liệu theo tiêu chuẩn ASTM/TCVN đến cung ứng đồng bộ và giám sát thi công công trường.'
          : 'End-to-end engineering from ASTM/TCVN material selection to certified supply and field supervision.'
      )}
      <section class="section">
        <div class="container">
          <div class="grid grid--2">
            ${D.solutions.map((s) => `
              <article class="card" id="${s.code}">
                <div class="card__media" style="aspect-ratio:16/9">
                  <img src="${s.image}" alt="${esc(pick(s.name))}" loading="lazy" width="600" height="338">
                </div>
                <div class="card__body">
                  <h2 class="card__title" style="font-size:1.25rem">${esc(pick(s.name))}</h2>
                  <p style="color:var(--ink-secondary);margin:0 0 14px">${esc(pick(s.summary))}</p>
                  <ul style="padding-left:18px;margin:0 0 18px;color:var(--muted);font-size:0.92rem">
                    ${pick(s.deliverables).map((d) => `<li style="margin-bottom:6px">${esc(d)}</li>`).join('')}
                  </ul>
                  <div class="card__footer">
                    <button type="button" class="btn btn--secondary btn--sm" data-open-rfq="${esc(pick(s.name))}">${lang === 'vi' ? 'Tư vấn giải pháp này' : 'Consult on This Solution'}</button>
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
      ${ctaBandHtml()}
    `;
  }

  function renderProjects() {
    const D = window.TP_DATA;
    const { t, getLang } = window.TP_I18N;
    const lang = getLang();
    const sectors = [
      { code: 'all', vi: 'Tất cả dự án', en: 'All Projects' },
      { code: 'energy', vi: 'Năng lượng & Điện gió', en: 'Energy & Wind' },
      { code: 'environment', vi: 'Môi trường & Bãi rác', en: 'Environment' },
      { code: 'transport', vi: 'Giao thông & Hầm', en: 'Transport & Tunnels' },
      { code: 'mining', vi: 'Khai khoáng & Lọc dầu', en: 'Mining & Refinery' },
      { code: 'urban', vi: 'Đô thị & Dân dụng', en: 'Urban & Civil' }
    ];
    return `
      ${pageHeroHtml(
        t('nav.projects'),
        lang === 'vi' ? 'Dự án Tiêu biểu đã Thực hiện' : 'Featured Infrastructure Projects Portfolio',
        lang === 'vi'
          ? 'Hồ sơ năng lực thực tế của Trường Phát tại các dự án trọng điểm quốc gia cùng EVN, Vinacomin, Đèo Cả, VEC và các nhà đầu tư lớn.'
          : 'Verified project track record alongside EVN, Vinacomin, Deo Ca, VEC, and international EPC developers across Vietnam.'
      )}
      <section class="section">
        <div class="container">
          <div class="filter-bar">
            <div class="chip-group" id="project-sector-chips">
              ${sectors.map((s, idx) => `<button type="button" class="chip ${idx === 0 ? 'is-active' : ''}" data-filter-sector="${s.code}">${esc(s[lang])}</button>`).join('')}
            </div>
          </div>
          <div class="grid grid--3" id="projects-grid">
            ${D.projects.map(projectCardHtml).join('')}
          </div>
        </div>
      </section>
      ${ctaBandHtml()}
    `;
  }

  function renderProjectDetail() {
    const D = window.TP_DATA;
    const { t, pick, getLang, pageUrl } = window.TP_I18N;
    const lang = getLang();
    const slug = getParam('slug');
    const pr = D.projects.find((x) => x.slug === slug) || D.projects[0];
    const usedProducts = (pr.productsUsed || []).map((s) => D.products.find((p) => p.slug === s)).filter(Boolean);

    document.title = `${pick(pr.title)} | ${pick(D.company.name)}`;

    return `
      <section class="page-hero">
        <div class="container">
          <nav aria-label="Breadcrumb">
            <ol class="breadcrumb">
              <li><a href="${pageUrl('index.html')}">${esc(t('nav.home'))}</a></li>
              <li class="breadcrumb__sep">/</li>
              <li><a href="${pageUrl('du-an.html')}">${esc(t('nav.projects'))}</a></li>
              <li class="breadcrumb__sep">/</li>
              <li aria-current="page">${esc(pick(pr.title))}</li>
            </ol>
          </nav>
          <span class="eyebrow" style="background:rgba(140,195,67,0.2);color:#D7F0B2">${esc(pick(pr.sectorLabel))} • ${pr.year}</span>
          <h1 class="page-hero__title">${esc(pick(pr.title))}</h1>
          <p class="page-hero__desc">${esc(pick(pr.summary))}</p>
        </div>
      </section>

      <section class="section">
        <div class="container detail-layout">
          <div class="prose">
            <div class="detail-gallery">
              <img src="${pr.image}" alt="${esc(pick(pr.title))}">
            </div>
            <div class="grid grid--2" style="margin-bottom:24px">
              ${pr.metrics.map((m) => `
                <div class="aside-box" style="border-left:4px solid var(--cerulean-600)">
                  <div class="kpi-card__num">${esc(pick(m.value))}</div>
                  <div class="kpi-card__label">${esc(pick(m.label))}</div>
                </div>
              `).join('')}
            </div>
            <h2>${esc(t('labels.challenge'))}</h2>
            <p>${esc(pick(pr.challenge))}</p>
            <h2>${esc(t('labels.solution'))}</h2>
            <p>${esc(pick(pr.solution))}</p>
            <h2>${esc(t('labels.result'))}</h2>
            <p>${esc(pick(pr.result))}</p>
          </div>
          <aside class="sticky-aside">
            <div class="aside-box">
              <h3 style="margin:0 0 14px;color:var(--navy-900)">${lang === 'vi' ? 'Thông tin dự án' : 'Project Facts'}</h3>
              <dl style="display:grid;gap:12px;margin:0;font-size:0.9rem">
                <div><dt style="color:var(--muted);font-size:0.8rem">${esc(t('labels.client'))}</dt><dd style="margin:2px 0 0;font-weight:700">${esc(pr.client)}</dd></div>
                <div><dt style="color:var(--muted);font-size:0.8rem">${esc(t('labels.location'))}</dt><dd style="margin:2px 0 0;font-weight:700">${esc(pick(pr.location))}</dd></div>
                <div><dt style="color:var(--muted);font-size:0.8rem">${esc(t('labels.scale'))}</dt><dd style="margin:2px 0 0;font-weight:700">${esc(pick(pr.investment))}</dd></div>
                <div><dt style="color:var(--muted);font-size:0.8rem">${esc(t('labels.year'))}</dt><dd style="margin:2px 0 0;font-weight:700" class="mono">${pr.year}</dd></div>
              </dl>
            </div>
            <div class="aside-box aside-box--highlight">
              <h3 style="margin:0 0 10px">${lang === 'vi' ? 'Bạn có dự án tương tự?' : 'Planning a Similar Project?'}</h3>
              <p style="font-size:0.88rem;margin:0 0 14px">${lang === 'vi' ? 'Nhận tư vấn phương án kỹ thuật và dự toán vật tư trực tiếp từ kỹ sư Trường Phát.' : 'Get tailored engineering specifications and material budgeting from our team.'}</p>
              <button type="button" class="btn btn--primary" style="width:100%" data-open-rfq="${esc(pick(pr.title))}">${esc(t('cta.quote'))}</button>
            </div>
          </aside>
        </div>
      </section>

      ${usedProducts.length ? `
        <section class="section section--alt">
          <div class="container">
            <h2 class="section-title" style="margin-bottom:24px">${lang === 'vi' ? 'Vật liệu Trường Phát đã cung cấp cho dự án' : 'Truong Phat Materials Supplied'}</h2>
            <div class="grid grid--3">${usedProducts.map(productCardHtml).join('')}</div>
          </div>
        </section>
      ` : ''}
    `;
  }

  function renderNews() {
    const D = window.TP_DATA;
    const { t, getLang } = window.TP_I18N;
    const lang = getLang();
    return `
      ${pageHeroHtml(
        t('nav.news'),
        lang === 'vi' ? 'Tin tức Công trường & Kiến thức Chuyên ngành' : 'Project News & Technical Insights',
        lang === 'vi'
          ? 'Cập nhật tiến độ thi công thực tế, tin doanh nghiệp và kiến thức kỹ thuật chống thấm – địa kỹ thuật từ đội ngũ kỹ sư Trường Phát.'
          : 'Field progress reports, corporate announcements, and geosynthetic engineering insights from Truong Phat JSC.'
      )}
      <section class="section">
        <div class="container">
          <div class="grid grid--3">
            ${D.news.map(newsCardHtml).join('')}
          </div>
        </div>
      </section>
      ${ctaBandHtml()}
    `;
  }

  function renderNewsDetail() {
    const D = window.TP_DATA;
    const { t, pick, getLang, pageUrl } = window.TP_I18N;
    const lang = getLang();
    const slug = getParam('slug');
    const n = D.news.find((x) => x.slug === slug) || D.news[0];
    document.title = `${pick(n.title)} | ${pick(D.company.name)}`;

    return `
      <section class="page-hero">
        <div class="container">
          <nav aria-label="Breadcrumb">
            <ol class="breadcrumb">
              <li><a href="${pageUrl('index.html')}">${esc(t('nav.home'))}</a></li>
              <li class="breadcrumb__sep">/</li>
              <li><a href="${pageUrl('tin-tuc.html')}">${esc(t('nav.news'))}</a></li>
              <li class="breadcrumb__sep">/</li>
              <li aria-current="page">${esc(pick(n.categoryLabel))}</li>
            </ol>
          </nav>
          <span class="eyebrow" style="background:rgba(140,195,67,0.2);color:#D7F0B2">${esc(pick(n.categoryLabel))} • ${n.date}</span>
          <h1 class="page-hero__title">${esc(pick(n.title))}</h1>
          <p class="page-hero__desc">${esc(pick(n.author))}</p>
        </div>
      </section>
      <section class="section">
        <div class="container detail-layout">
          <article class="prose">
            <div class="detail-gallery"><img src="${n.image}" alt="${esc(pick(n.title))}"></div>
            <div class="answer-capsule">
              <div class="answer-capsule__tag">${esc(t('labels.keyTakeaways'))}</div>
              <ul style="margin:8px 0 0;padding-left:18px">
                ${pick(n.takeaways).map((tk) => `<li>${esc(tk)}</li>`).join('')}
              </ul>
            </div>
            ${pick(n.body)}
          </article>
          <aside class="sticky-aside">
            <div class="aside-box">
              <h3 style="margin:0 0 12px;color:var(--navy-900)">${lang === 'vi' ? 'Bài viết khác' : 'More Updates'}</h3>
              <div style="display:grid;gap:12px">
                ${D.news.filter((x) => x.slug !== n.slug).slice(0, 3).map((x) => `
                  <a href="${pageUrl('chi-tiet-tin-tuc.html', { slug: x.slug })}" style="font-weight:600;font-size:0.9rem;color:var(--navy-900);border-bottom:1px solid var(--border);padding-bottom:10px">
                    ${esc(pick(x.title))}
                    <div class="mono" style="font-size:0.75rem;color:var(--muted);margin-top:3px">${x.date}</div>
                  </a>
                `).join('')}
              </div>
            </div>
          </aside>
        </div>
      </section>
    `;
  }

  function renderLibrary() {
    const D = window.TP_DATA;
    const { t, pick, getLang } = window.TP_I18N;
    const lang = getLang();
    return `
      ${pageHeroHtml(
        t('nav.library'),
        lang === 'vi' ? 'Thư viện Kỹ thuật, Hình ảnh & Video Thi công' : 'Technical Library, Field Photos & Videos',
        lang === 'vi'
          ? 'Tài liệu biện pháp thi công, bảng thông số kỹ thuật TDS, hình ảnh công trường thực tế và video hướng dẫn kỹ thuật.'
          : 'Method statements, Technical Data Sheets (TDS), real job-site photography, and field installation videos.'
      )}
      <section class="section">
        <div class="container">
          <span class="eyebrow">01 • ${lang === 'vi' ? 'TÀI LIỆU KỸ THUẬT & TDS' : 'TECHNICAL DOCUMENTS & TDS'}</span>
          <h2 class="section-title" style="margin-bottom:24px">${lang === 'vi' ? 'Biện pháp thi công & Catalogue chuẩn' : 'Method Statements & Datasheets'}</h2>
          <div class="grid grid--2" style="margin-bottom:56px">
            ${D.library.documents.map((doc) => `
              <article class="card">
                <div class="card__body" style="flex-direction:row;gap:18px;align-items:flex-start;flex-wrap:wrap">
                  <img src="${doc.image}" alt="${esc(pick(doc.title))}" style="width:120px;height:90px;object-fit:cover;border-radius:8px;flex-shrink:0">
                  <div style="flex:1;min-width:200px">
                    <div class="card__meta">${doc.code} • ${doc.format} • ${doc.size}</div>
                    <h3 class="card__title">${esc(pick(doc.title))}</h3>
                    <p style="font-size:0.9rem;color:var(--muted);margin:0 0 12px">${esc(pick(doc.desc))}</p>
                    <button type="button" class="btn btn--outline btn--sm" data-open-rfq="${esc(pick(doc.title))}">${ICONS.download} ${lang === 'vi' ? 'Nhận bản PDF đầy đủ' : 'Request Full PDF'}</button>
                  </div>
                </div>
              </article>
            `).join('')}
          </div>

          <span class="eyebrow">02 • ${lang === 'vi' ? 'THƯ VIỆN ẢNH CÔNG TRƯỜNG' : 'FIELD PHOTO GALLERY'}</span>
          <h2 class="section-title" style="margin-bottom:24px">${lang === 'vi' ? 'Hình ảnh thi công thực tế (Nhấn để phóng to)' : 'Real Site Photography (Click to Zoom)'}</h2>
          <div class="grid grid--3" style="margin-bottom:56px">
            ${D.library.photos.map((ph) => `
              <figure class="card" style="margin:0;cursor:pointer" data-lightbox-src="${ph.image}" data-lightbox-cap="${esc(pick(ph.caption))}">
                <div class="card__media">
                  <img src="${ph.image}" alt="${esc(pick(ph.caption))}" loading="lazy" width="400" height="300">
                </div>
                <figcaption class="card__body" style="padding:14px 16px;font-size:0.9rem;font-weight:600;color:var(--navy-900)">${esc(pick(ph.caption))}</figcaption>
              </figure>
            `).join('')}
          </div>

          <span class="eyebrow">03 • ${lang === 'vi' ? 'VIDEO HƯỚNG DẪN THI CÔNG' : 'INSTALLATION VIDEOS'}</span>
          <h2 class="section-title" style="margin-bottom:24px">${lang === 'vi' ? 'Video công trình & Chuyển giao kỹ thuật' : 'Field Execution & Technical Briefings'}</h2>
          <div class="grid grid--3">
            ${D.library.videos.map((v) => `
              <article class="card">
                <div class="card__media">
                  <img src="${v.image}" alt="${esc(pick(v.title))}" loading="lazy" width="400" height="300">
                  <span class="card__badge">▶ ${v.duration}</span>
                </div>
                <div class="card__body">
                  <h3 class="card__title">${esc(pick(v.title))}</h3>
                  <p class="card__text">${esc(pick(v.desc))}</p>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderCareers() {
    const D = window.TP_DATA;
    const { t, pick, getLang } = window.TP_I18N;
    const lang = getLang();
    return `
      ${pageHeroHtml(
        t('nav.careers'),
        lang === 'vi' ? 'Cơ hội Nghề nghiệp tại Trường Phát JSC' : 'Engineering & Commercial Careers at Truong Phat',
        lang === 'vi'
          ? 'Đồng hành cùng đội ngũ kỹ sư chuyên sâu kiến tạo các công trình hạ tầng, năng lượng và môi trường bền vững trên toàn quốc.'
          : 'Join our senior engineering and B2B project team shaping sustainable infrastructure, energy, and environmental works nationwide.'
      )}
      <section class="section">
        <div class="container">
          <div class="grid" style="gap:20px">
            ${D.careers.map((job) => `
              <article class="aside-box">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:14px;margin-bottom:12px">
                  <div>
                    <div class="card__meta">${job.code} • ${esc(pick(job.location))} • ${esc(pick(job.type))}</div>
                    <h2 style="margin:4px 0 0;color:var(--navy-900);font-size:1.25rem">${esc(pick(job.title))}</h2>
                  </div>
                  <button type="button" class="btn btn--primary" data-open-rfq="${lang === 'vi' ? 'Ứng tuyển: ' : 'Application: '}${esc(pick(job.title))}">${lang === 'vi' ? 'Ứng tuyển ngay' : 'Apply Now'}</button>
                </div>
                <p style="color:var(--ink-secondary);margin:0 0 12px">${esc(pick(job.desc))}</p>
                <ul style="margin:0;padding-left:20px;color:var(--muted);font-size:0.92rem">
                  ${pick(job.reqs).map((r) => `<li style="margin-bottom:4px">${esc(r)}</li>`).join('')}
                </ul>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderContact() {
    const D = window.TP_DATA;
    const { t, pick, getLang } = window.TP_I18N;
    const lang = getLang();
    return `
      ${pageHeroHtml(
        t('nav.contact'),
        lang === 'vi' ? 'Liên hệ & Yêu cầu Báo giá Dự án' : 'Contact Us & Project Quotation (RFQ)',
        lang === 'vi'
          ? 'Kết nối trực tiếp với Trụ sở Hà Nội và Chi nhánh TP. Hồ Chí Minh của Công ty CP Thương mại Đầu tư Trường Phát.'
          : 'Connect directly with Truong Phat Investment Trading JSC offices in Hanoi and Ho Chi Minh City.'
      )}
      <section class="section">
        <div class="container detail-layout">
          <div class="aside-box" style="padding:32px">
            <h2 style="margin:0 0 8px;color:var(--navy-900)">${esc(t('rfq.title'))}</h2>
            <p style="margin:0 0 22px;color:var(--muted)">${esc(t('rfq.subtitle'))}</p>
            <form id="contact-page-form" class="form-grid">
              <div class="form-grid form-grid--2">
                <div class="form-group">
                  <label class="form-label" for="ct-name">${esc(t('rfq.name'))}</label>
                  <input class="form-control" id="ct-name" required>
                </div>
                <div class="form-group">
                  <label class="form-label" for="ct-company">${esc(t('rfq.company'))}</label>
                  <input class="form-control" id="ct-company">
                </div>
              </div>
              <div class="form-grid form-grid--2">
                <div class="form-group">
                  <label class="form-label" for="ct-phone">${esc(t('rfq.phone'))}</label>
                  <input class="form-control" id="ct-phone" type="tel" required>
                </div>
                <div class="form-group">
                  <label class="form-label" for="ct-email">${esc(t('rfq.email'))}</label>
                  <input class="form-control" id="ct-email" type="email" required>
                </div>
              </div>
              <div class="form-grid form-grid--2">
                <div class="form-group">
                  <label class="form-label" for="ct-branch">${esc(t('rfq.branch'))}</label>
                  <select class="form-control" id="ct-branch">
                    <option value="hn">${lang === 'vi' ? 'Miền Bắc / Miền Trung (VP Hà Nội)' : 'North / Central (Hanoi HQ)'}</option>
                    <option value="hcm">${lang === 'vi' ? 'Miền Nam / Tây Nguyên (VP TP.HCM)' : 'South / Highlands (HCMC)'}</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label" for="ct-product">${esc(t('rfq.product'))}</label>
                  <select class="form-control" id="ct-product">
                    ${D.categories.map((c) => `<option value="${c.code}">${esc(pick(c.name))}</option>`).join('')}
                  </select>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label" for="ct-msg">${esc(t('rfq.message'))}</label>
                <textarea class="form-control" id="ct-msg" required></textarea>
              </div>
              <div class="form-status" id="contact-form-status" role="status" aria-live="polite"></div>
              <button type="submit" class="btn btn--primary btn--lg">${esc(t('rfq.submit'))}</button>
            </form>
          </div>

          <aside class="sticky-aside">
            ${D.company.branches.map((b) => `
              <div class="aside-box">
                <div class="card__meta">${ICONS.pin} ${esc(pick(b.region))}</div>
                <p style="margin:8px 0 12px;font-weight:600;color:var(--navy-900)">${esc(pick(b.address))}</p>
                <div style="display:grid;gap:6px;font-size:0.9rem">
                  <div><strong>Tel:</strong> <a href="tel:${b.phone.replace(/[^+\d]/g, '')}" class="mono">${esc(b.phone)}</a></div>
                  <div><strong>Hotline:</strong> <a href="tel:${b.hotline.replace(/[^+\d]/g, '')}" class="mono">${esc(b.hotline)}</a></div>
                  <div><strong>Fax:</strong> <span class="mono">${esc(b.fax)}</span></div>
                  <div><strong>Email:</strong> <a href="mailto:${b.email}">${esc(b.email)}</a></div>
                </div>
              </div>
            `).join('')}
          </aside>
        </div>
      </section>
    `;
  }

  /* ================= DYNAMIC JSON-LD & INTERACTIONS ================= */
  function injectDynamicSchema(obj) {
    let el = document.getElementById('tp-dynamic-jsonld');
    if (!el) {
      el = document.createElement('script');
      el.type = 'application/ld+json';
      el.id = 'tp-dynamic-jsonld';
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(obj);
  }

  function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.add('is-open');
    m.setAttribute('aria-hidden', 'false');
    const firstInput = m.querySelector('input, button');
    if (firstInput) setTimeout(() => firstInput.focus(), 50);
  }

  function closeModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.remove('is-open');
    m.setAttribute('aria-hidden', 'true');
  }

  function runGlobalSearch(query) {
    const D = window.TP_DATA;
    const { pick, getLang, pageUrl } = window.TP_I18N;
    const lang = getLang();
    const box = document.getElementById('global-search-results');
    if (!box) return;
    const q = (query || '').trim().toLowerCase();
    if (!q) {
      box.innerHTML = `<p style="color:var(--muted);font-size:0.9rem;margin:0">${lang === 'vi' ? 'Nhập từ khóa ví dụ: HDPE, GCL, Vestas, Đèo Cả, Fosroc, Grace...' : 'Try keywords like: HDPE, GCL, Vestas, Deo Ca, Fosroc, Grace...'}</p>`;
      return;
    }
    const hits = [];
    D.products.forEach((p) => {
      if ([p.name.vi, p.name.en, p.brand, p.sku, p.summary.vi, p.summary.en].join(' ').toLowerCase().includes(q)) {
        hits.push({ type: lang === 'vi' ? 'Sản phẩm' : 'Product', title: pick(p.name), sub: p.brand, url: pageUrl('chi-tiet-san-pham.html', { slug: p.slug }) });
      }
    });
    D.projects.forEach((pr) => {
      if ([pr.title.vi, pr.title.en, pr.client, pr.location.vi, pr.location.en].join(' ').toLowerCase().includes(q)) {
        hits.push({ type: lang === 'vi' ? 'Dự án' : 'Project', title: pick(pr.title), sub: pick(pr.location), url: pageUrl('chi-tiet-du-an.html', { slug: pr.slug }) });
      }
    });
    D.news.forEach((n) => {
      if ([n.title.vi, n.title.en, n.excerpt.vi, n.excerpt.en].join(' ').toLowerCase().includes(q)) {
        hits.push({ type: lang === 'vi' ? 'Tin tức' : 'News', title: pick(n.title), sub: n.date, url: pageUrl('chi-tiet-tin-tuc.html', { slug: n.slug }) });
      }
    });

    if (!hits.length) {
      box.innerHTML = `<p style="color:var(--muted);margin:0">${esc(window.TP_I18N.t('labels.noResults'))}</p>`;
      return;
    }
    box.innerHTML = hits.slice(0, 10).map((h) => `
      <a href="${h.url}" style="display:block;padding:12px 14px;border:1px solid var(--border);border-radius:8px;color:var(--navy-900)">
        <div class="mono" style="font-size:0.72rem;color:var(--cerulean-600);font-weight:700">${esc(h.type)} • ${esc(h.sub)}</div>
        <div style="font-weight:700;margin-top:2px">${esc(h.title)}</div>
      </a>
    `).join('');
  }

  function bindEvents(page) {
    // Language switcher
    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.addEventListener('click', () => window.TP_I18N.setLang(btn.getAttribute('data-set-lang')));
    });

    // Mobile drawer
    const drawer = document.getElementById('mobile-drawer');
    const openDrawer = document.getElementById('open-drawer-btn');
    if (openDrawer && drawer) {
      openDrawer.addEventListener('click', () => {
        drawer.classList.add('is-open');
        drawer.setAttribute('aria-hidden', 'false');
        openDrawer.setAttribute('aria-expanded', 'true');
      });
    }
    document.querySelectorAll('[data-close-drawer]').forEach((el) => {
      el.addEventListener('click', () => {
        if (drawer) {
          drawer.classList.remove('is-open');
          drawer.setAttribute('aria-hidden', 'true');
        }
        if (openDrawer) openDrawer.setAttribute('aria-expanded', 'false');
      });
    });

    // Search modal
    const openSearch = document.getElementById('open-search-btn');
    if (openSearch) {
      openSearch.addEventListener('click', () => {
        openModal('search-modal');
        runGlobalSearch('');
      });
    }
    const searchInput = document.getElementById('global-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => runGlobalSearch(e.target.value));
    }

    // RFQ modal triggers
    document.querySelectorAll('[data-open-rfq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const prod = btn.getAttribute('data-open-rfq') || '';
        const input = document.getElementById('rfq-product');
        if (input && prod) input.value = prod;
        const st = document.getElementById('rfq-modal-status');
        if (st) st.classList.remove('is-success');
        openModal('rfq-modal');
      });
    });

    // Close modals
    document.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => closeModal(el.getAttribute('data-close-modal')));
    });

    // RFQ form submit
    const rfqForm = document.getElementById('rfq-modal-form');
    if (rfqForm) {
      rfqForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const st = document.getElementById('rfq-modal-status');
        if (st) {
          st.textContent = window.TP_I18N.t('rfq.success');
          st.classList.add('is-success');
        }
        rfqForm.reset();
      });
    }

    // Contact page form submit
    const ctForm = document.getElementById('contact-page-form');
    if (ctForm) {
      ctForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const st = document.getElementById('contact-form-status');
        if (st) {
          st.textContent = window.TP_I18N.t('rfq.success');
          st.classList.add('is-success');
        }
        ctForm.reset();
      });
    }

    // Lightbox triggers
    document.querySelectorAll('[data-lightbox-src]').forEach((fig) => {
      fig.addEventListener('click', () => {
        const img = document.getElementById('lightbox-img');
        const cap = document.getElementById('lightbox-caption');
        if (img) img.src = fig.getAttribute('data-lightbox-src');
        if (cap) cap.textContent = fig.getAttribute('data-lightbox-cap');
        openModal('lightbox-modal');
      });
    });

    // Hero 5-Project Showcase Slider
    if (page === 'home') {
      const total = window.TP_DATA.heroSlides.length;
      const sliderEl = document.getElementById('hero-slider');
      let paused = false;

      const setSlide = (idx) => {
        heroIndex = ((idx % total) + total) % total;
        const slide = window.TP_DATA.heroSlides[heroIndex];
        const stage = document.getElementById('hero-stage-mount');
        if (stage) {
          stage.innerHTML = renderHeroContentHtml(slide, heroIndex, total);
          // Re-bind RFQ button inside newly rendered slide content
          stage.querySelectorAll('[data-open-rfq]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const prod = btn.getAttribute('data-open-rfq') || '';
              const input = document.getElementById('rfq-product');
              if (input && prod) input.value = prod;
              const st = document.getElementById('rfq-modal-status');
              if (st) st.classList.remove('is-success');
              openModal('rfq-modal');
            });
          });
        }
        document.querySelectorAll('[data-hero-bg]').forEach((bg, i) => bg.classList.toggle('is-active', i === heroIndex));
        document.querySelectorAll('[data-hero-dot]').forEach((d, i) => {
          d.classList.toggle('is-active', i === heroIndex);
          d.setAttribute('aria-selected', String(i === heroIndex));
        });
      };

      const resetAuto = () => {
        if (heroTimer) clearInterval(heroTimer);
        heroTimer = setInterval(() => {
          if (!paused && document.getElementById('hero-slider')) {
            setSlide(heroIndex + 1);
          }
        }, 6500);
      };

      document.querySelectorAll('[data-hero-dot]').forEach((dot) => {
        dot.addEventListener('click', () => {
          setSlide(Number(dot.getAttribute('data-hero-dot')));
          resetAuto();
        });
      });
      const prevBtn = document.getElementById('hero-prev-btn');
      const nextBtn = document.getElementById('hero-next-btn');
      if (prevBtn) prevBtn.addEventListener('click', () => { setSlide(heroIndex - 1); resetAuto(); });
      if (nextBtn) nextBtn.addEventListener('click', () => { setSlide(heroIndex + 1); resetAuto(); });

      if (sliderEl) {
        sliderEl.addEventListener('mouseenter', () => { paused = true; });
        sliderEl.addEventListener('mouseleave', () => { paused = false; });
        let touchStartX = 0;
        sliderEl.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
        sliderEl.addEventListener('touchend', (e) => {
          const dx = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(dx) > 45) {
            setSlide(dx < 0 ? heroIndex + 1 : heroIndex - 1);
            resetAuto();
          }
        }, { passive: true });
      }
      resetAuto();
    }

    // Products filter
    if (page === 'products') {
      let currentCat = getParam('cat') || 'all';
      const searchEl = document.getElementById('product-search-input');
      updateProductsList(currentCat, '');
      document.querySelectorAll('[data-filter-cat]').forEach((chip) => {
        chip.addEventListener('click', () => {
          currentCat = chip.getAttribute('data-filter-cat');
          document.querySelectorAll('[data-filter-cat]').forEach((c) => c.classList.toggle('is-active', c === chip));
          updateProductsList(currentCat, searchEl ? searchEl.value : '');
        });
      });
      if (searchEl) {
        searchEl.addEventListener('input', () => updateProductsList(currentCat, searchEl.value));
      }
    }

    // Projects filter
    if (page === 'projects') {
      document.querySelectorAll('[data-filter-sector]').forEach((chip) => {
        chip.addEventListener('click', () => {
          const sec = chip.getAttribute('data-filter-sector');
          document.querySelectorAll('[data-filter-sector]').forEach((c) => c.classList.toggle('is-active', c === chip));
          const list = sec === 'all' ? window.TP_DATA.projects : window.TP_DATA.projects.filter((p) => p.sector === sec);
          const grid = document.getElementById('projects-grid');
          if (grid) grid.innerHTML = list.map(projectCardHtml).join('');
        });
      });
    }
  }

  function renderApp() {
    const page = document.body.getAttribute('data-page') || 'home';
    const lang = window.TP_I18N.getLang();
    const pageTitles = {
      home: { vi: 'Công ty CP Thương mại Đầu tư Trường Phát | Màng chống thấm HDPE, Địa kỹ thuật & Hạ tầng', en: 'Truong Phat Investment Trading JSC | HDPE Geomembranes, Geosynthetics & Infrastructure' },
      about: { vi: 'Giới thiệu | Trường Phát JSC', en: 'About Us | Truong Phat JSC' },
      products: { vi: 'Sản phẩm Địa kỹ thuật & Chống thấm | Trường Phát JSC', en: 'Geosynthetics & Waterproofing Products | Truong Phat JSC' },
      industries: { vi: 'Ứng dụng theo 11 Ngành Hạ tầng | Trường Phát JSC', en: 'Applications Across 11 Industries | Truong Phat JSC' },
      solutions: { vi: '8 Giải pháp Kỹ thuật | Trường Phát JSC', en: '8 Engineering Solutions | Truong Phat JSC' },
      projects: { vi: 'Dự án Tiêu biểu | Trường Phát JSC', en: 'Flagship Projects | Truong Phat JSC' },
      news: { vi: 'Tin tức & Kiến thức Chuyên ngành | Trường Phát JSC', en: 'News & Technical Insights | Truong Phat JSC' },
      library: { vi: 'Thư viện Kỹ thuật (TDS, Ảnh, Video) | Trường Phát JSC', en: 'Technical Library (TDS, Photos, Videos) | Truong Phat JSC' },
      careers: { vi: 'Tuyển dụng | Trường Phát JSC', en: 'Careers | Truong Phat JSC' },
      contact: { vi: 'Liên hệ & Yêu cầu Báo giá (RFQ) | Trường Phát JSC', en: 'Contact & Request Quote (RFQ) | Truong Phat JSC' }
    };
    if (pageTitles[page]) document.title = pageTitles[page][lang];

    const headerMount = document.getElementById('site-header-mount');
    const mainMount = document.getElementById('main-content');
    const footerMount = document.getElementById('site-footer-mount');

    if (headerMount) headerMount.innerHTML = renderHeader(page);

    const renderers = {
      home: renderHome,
      about: renderAbout,
      products: renderProducts,
      'product-detail': renderProductDetail,
      industries: renderIndustries,
      solutions: renderSolutions,
      projects: renderProjects,
      'project-detail': renderProjectDetail,
      news: renderNews,
      'news-detail': renderNewsDetail,
      library: renderLibrary,
      careers: renderCareers,
      contact: renderContact
    };

    if (mainMount && renderers[page]) {
      mainMount.innerHTML = renderers[page]();
    }
    if (footerMount) footerMount.innerHTML = renderFooter();

    bindEvents(page);
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      ['rfq-modal', 'search-modal', 'lightbox-modal'].forEach(closeModal);
    }
  });

  window.addEventListener('scroll', () => {
    const hdr = document.getElementById('site-header');
    if (hdr) hdr.classList.toggle('is-scrolled', window.scrollY > 12);
  }, { passive: true });

  window.TP_RENDER_APP = renderApp;
  document.addEventListener('DOMContentLoaded', renderApp);
})();
