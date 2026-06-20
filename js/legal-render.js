(function () {
  var cfg = window.SITE_LEGAL;
  if (!cfg) {
    return;
  }

  var operator = cfg.operator || {};

  var values = {
    'operator-name': operator.name,
    'operator-short': operator.shortName,
    'operator-inn': operator.inn,
    'operator-ogrnip': operator.ogrnip,
    'operator-phone': operator.phone,
    'operator-address': operator.address,
    'privacy-version': cfg.privacyPolicyVersion,
    'privacy-date': formatDate(cfg.privacyPolicyDate),
    'cookie-version': cfg.cookiePolicyVersion,
    'cookie-date': formatDate(cfg.cookiePolicyDate),
    'site-url': cfg.siteUrl
  };

  function formatDate(iso) {
    if (!iso) {
      return '';
    }
    var parts = iso.split('-');
    if (parts.length !== 3) {
      return iso;
    }
    return parts[2] + '.' + parts[1] + '.' + parts[0];
  }

  function render() {
    document.querySelectorAll('[data-legal]').forEach(function (node) {
      var key = node.getAttribute('data-legal');
      var value = values[key];
      if (!value) {
        var parent = node.closest('[data-legal-hide-empty]');
        if (parent) {
          parent.hidden = true;
        } else {
          node.hidden = true;
        }
        return;
      }
      if (node.tagName === 'A' && key === 'operator-phone') {
        node.href = operator.phoneHref || 'tel:+79858242525';
      }
      node.textContent = value;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
