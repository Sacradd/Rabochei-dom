(function () {
  var cfg = window.SITE_LEGAL || {};
  var CONSENT_KEY = 'rabochei_cookie_consent_v2';
  var LEGACY_KEY = 'rabochei_cookie_consent';
  var BANNER_ID = 'cookieConsentBanner';
  var PRIVACY_VERSION = cfg.privacyPolicyVersion || '2.0';
  var COOKIE_POLICY_VERSION = cfg.cookiePolicyVersion || '1.0';

  function getPolicyHref(filename) {
    var path = window.location.pathname || '/';
    if (path.slice(-1) === '/') {
      return filename;
    }
    return path.replace(/[^/]+$/, '') + filename;
  }

  function getConsentRecord() {
    try {
      var raw = localStorage.getItem(CONSENT_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.status) {
          return parsed;
        }
      }

      var legacy = localStorage.getItem(LEGACY_KEY);
      if (legacy === 'accepted' || legacy === 'declined') {
        var migrated = {
          status: legacy,
          timestamp: new Date().toISOString(),
          privacyVersion: '1.0',
          cookiePolicyVersion: '1.0',
          source: 'banner',
          page: window.location.pathname || '/',
          migratedFromLegacy: true
        };
        saveConsent(migrated);
        localStorage.removeItem(LEGACY_KEY);
        return migrated;
      }
    } catch (e) {}

    return null;
  }

  function saveConsent(record) {
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(record));
    } catch (e) {}
  }

  function buildConsentRecord(status) {
    return {
      status: status,
      timestamp: new Date().toISOString(),
      privacyVersion: PRIVACY_VERSION,
      cookiePolicyVersion: COOKIE_POLICY_VERSION,
      source: 'banner',
      page: window.location.pathname || '/'
    };
  }

  function hideBanner() {
    var banner = document.getElementById(BANNER_ID);
    if (banner) {
      banner.remove();
    }
    document.body.classList.remove('cookie-banner-visible');
  }

  function initAnalytics() {
    if (typeof window.initYandexMetrika === 'function') {
      window.initYandexMetrika();
    }
  }

  function acceptConsent() {
    saveConsent(buildConsentRecord('accepted'));
    hideBanner();
    initAnalytics();
  }

  function declineConsent() {
    saveConsent(buildConsentRecord('declined'));
    hideBanner();
  }

  function showBanner(force) {
    if (!force && document.getElementById(BANNER_ID)) {
      return;
    }

    hideBanner();

    var privacyHref = getPolicyHref('privacy.html');
    var cookiesHref = getPolicyHref('cookies.html');
    var banner = document.createElement('div');
    banner.id = BANNER_ID;
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-modal', 'true');
    banner.setAttribute('aria-label', 'Согласие на обработку данных и cookie');
    banner.innerHTML =
      '<div class="cookie-banner__inner container">' +
      '<div class="cookie-banner__content">' +
      '<p class="cookie-banner__title">Мы заботимся о вашей конфиденциальности</p>' +
      '<p class="cookie-banner__text">Сайт использует файлы cookie и сервис <strong>Яндекс.Метрика</strong> ' +
      'для сбора обезличенной статистики: IP-адрес, идентификаторы cookie, сведения о посещённых страницах и действиях на сайте. ' +
      'Аналитика подключается <strong>только после вашего согласия</strong>. ' +
      'Подробнее — в <a href="' + privacyHref + '">Политике конфиденциальности</a> и ' +
      '<a href="' + cookiesHref + '">Политике cookie</a>.</p>' +
      '<p class="cookie-banner__hint">Нажимая «Принять», вы даёте согласие на обработку указанных данных. ' +
      'Отказ не влияет на возможность пользоваться сайтом. Cookie можно отключить в настройках браузера.</p>' +
      '</div>' +
      '<div class="cookie-banner__actions">' +
      '<button type="button" class="btn btn--primary cookie-banner__accept">Принять</button>' +
      '<button type="button" class="btn btn--secondary cookie-banner__decline">Отклонить</button>' +
      '</div>' +
      '</div>';

    document.body.appendChild(banner);
    document.body.classList.add('cookie-banner-visible');

    banner.querySelector('.cookie-banner__accept').addEventListener('click', acceptConsent);
    banner.querySelector('.cookie-banner__decline').addEventListener('click', declineConsent);
  }

  function openSettings() {
    try {
      localStorage.removeItem(CONSENT_KEY);
      localStorage.removeItem(LEGACY_KEY);
    } catch (e) {}
    window.__yandexMetrikaInitialized = false;
    window.location.reload();
  }

  function isConsentCurrent(consent) {
    return consent.privacyVersion === PRIVACY_VERSION &&
      consent.cookiePolicyVersion === COOKIE_POLICY_VERSION;
  }

  function init() {
    var consent = getConsentRecord();

    if (consent && consent.status === 'accepted') {
      if (!isConsentCurrent(consent)) {
        showBanner();
        return;
      }
      initAnalytics();
      return;
    }

    if (consent && consent.status === 'declined') {
      if (!isConsentCurrent(consent)) {
        showBanner();
      }
      return;
    }

    showBanner();
  }

  window.manageCookieConsent = {
    getStatus: getConsentRecord,
    accept: acceptConsent,
    decline: declineConsent,
    openSettings: openSettings,
    showBanner: function () {
      showBanner(true);
    }
  };

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-cookie-settings]');
    if (trigger) {
      e.preventDefault();
      openSettings();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
