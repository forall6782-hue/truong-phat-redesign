/* ==========================================================================
   TRUONG PHAT JSC — BILINGUAL VI/EN I18N ENGINE
   Supports URL ?lang=en|vi + localStorage persistence (works over file:// & http://)
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'tp_lang';

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = params.get('lang');
      if (qLang === 'en' || qLang === 'vi') {
        localStorage.setItem(STORAGE_KEY, qLang);
        return qLang;
      }
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'vi') return saved;
    } catch (e) {}
    return 'vi';
  }

  let currentLang = detectInitialLang();

  function getLang() {
    return currentLang;
  }

  function pick(obj, fallback = '') {
    if (obj === null || obj === undefined) return fallback;
    if (typeof obj === 'string') return obj;
    return obj[currentLang] !== undefined ? obj[currentLang] : (obj.vi || obj.en || fallback);
  }

  function t(path) {
    const parts = path.split('.');
    let node = window.TP_DATA && window.TP_DATA.ui;
    for (const p of parts) {
      if (!node || typeof node !== 'object') return path;
      node = node[p];
    }
    return pick(node, path);
  }

  function pageUrl(file, params = {}) {
    const search = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') search.set(k, v);
    });
    if (currentLang === 'en') search.set('lang', 'en');
    const qs = search.toString();
    return qs ? `${file}?${qs}` : file;
  }

  function setLang(lang) {
    if (lang !== 'vi' && lang !== 'en') return;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
      const url = new URL(window.location.href);
      if (lang === 'en') url.searchParams.set('lang', 'en');
      else url.searchParams.delete('lang');
      window.history.replaceState({}, '', url.toString());
    } catch (e) {}
    document.documentElement.lang = lang;
    if (typeof window.TP_RENDER_APP === 'function') {
      window.TP_RENDER_APP();
    }
  }

  document.documentElement.lang = currentLang;

  window.TP_I18N = {
    getLang,
    setLang,
    pick,
    t,
    pageUrl
  };
})();
