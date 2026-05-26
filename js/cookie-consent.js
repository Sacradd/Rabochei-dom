(function () {
  var STORAGE_KEY = 'rabochei_cookie_consent';
  var BANNER_ID = 'cookieConsentBanner';

  function getPrivacyHref() {
    var path = window.location.pathname || '/';
    if (path.indexOf('/') === path.length - 1 || path.slice(-1) === '/') {
      return 'privacy.html';
    }
    return path.replace(/[^/]+$/, '') + 'privacy.html';
  }

  function hideBanner() {
    var banner = document.getElementById(BANNER_ID);
    if (banner) {
      banner.remove();
    }
    document.body.classList.remove('cookie-banner-visible');
  }

  function acceptConsent() {
    try {
      localStorage.setItem(STORAGE_KEY, 'accepted');
    } catch (e) {}
    hideBanner();
    if (typeof window.initYandexMetrika === 'function') {
      window.initYandexMetrika();
    }
  }

  function declineConsent() {
    try {
      localStorage.setItem(STORAGE_KEY, 'declined');
    } catch (e) {}
    hideBanner();
  }

  function showBanner() {
    if (document.getElementById(BANNER_ID)) {
      return;
    }

    var privacyHref = getPrivacyHref();
    var banner = document.createElement('div');
    banner.id = BANNER_ID;
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Согласие на использование cookie');
    banner.innerHTML =
      '<div class="cookie-banner__inner container">' +
      '<p class="cookie-banner__text">Мы используем файлы cookie и сервис <strong>Яндекс.Метрика</strong> для статистики посещений. ' +
      'Данные обрабатываются только после вашего согласия. ' +
      '<a href="' + privacyHref + '">Политика конфиденциальности</a>.</p>' +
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

  function init() {
    var consent = null;
    try {
      consent = localStorage.getItem(STORAGE_KEY);
    } catch (e) {}

    if (consent === 'accepted') {
      if (typeof window.initYandexMetrika === 'function') {
        window.initYandexMetrika();
      }
      return;
    }

    if (consent === 'declined') {
      return;
    }

    showBanner();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
