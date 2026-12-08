(function () {
  var SUPPORTED = ['uk', 'ru', 'en'];
  var DEFAULT = 'uk';
  var STORAGE_KEY = 'dmsr-lang';
  // Priority: ?lang= → previously chosen language → Ukrainian.
  function detectLang() {
    var match = /[?&]lang=([A-Za-z]+)/.exec(window.location.search);
    var fromUrl = match && match[1].toLowerCase();
    if (SUPPORTED.indexOf(fromUrl) !== -1) return fromUrl;

    var stored = null;
    try { stored = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    return SUPPORTED.indexOf(stored) !== -1 ? stored : DEFAULT;
  }

  function applyLang(lang) {
    document.documentElement.setAttribute('lang', lang);
    var title = document.documentElement.getAttribute('data-title-' + lang);
    if (title) document.title = title;

    // Carry the language over to the other pages of the site.
    var links = document.querySelectorAll('a[href^="index.html"], a[href^="guide.html"], a[href^="privacy.html"]');
    for (var k = 0; k < links.length; k++) {
      links[k].setAttribute('href', links[k].getAttribute('href').split('?')[0] + '?lang=' + lang);
    }

    var blocks = document.querySelectorAll('[data-lang-block]');
    for (var i = 0; i < blocks.length; i++) {
      blocks[i].hidden = blocks[i].getAttribute('data-lang-block') !== lang;
    }

    var buttons = document.querySelectorAll('.lang-btn');
    for (var j = 0; j < buttons.length; j++) {
      var active = buttons[j].getAttribute('data-set-lang') === lang;
      buttons[j].classList.toggle('active', active);
      buttons[j].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function chooseLang(lang) {
    applyLang(lang);
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    // Keep ?lang= in step with the visible text, so that reload and sharing match.
    try {
      var url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      window.history.replaceState(null, '', url.toString());
    } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyLang(detectLang());

    // The switch is useless without JavaScript, so it is hidden until now.
    var switches = document.querySelectorAll('.lang-switch');
    for (var s = 0; s < switches.length; s++) switches[s].hidden = false;

    var buttons = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        chooseLang(this.getAttribute('data-set-lang'));
      });
    }
  });
})();
