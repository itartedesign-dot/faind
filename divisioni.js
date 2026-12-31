/* FAIND.org — conteggio dei clic sulla barra delle divisioni e sugli accessi in home (solo il nome dell'evento, nessun dato personale),
   e link a Production nella lingua della pagina. Nessun cookie, nessun tracciamento nuovo. */
(function () {
  'use strict';
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-dv]');
    if (a && window.faindEvent) window.faindEvent('division-' + a.getAttribute('data-dv'));
  });
  var SUF = { it: '', en: 'en/', fr: 'fr/', de: 'de/' };
  function sync() {
    var l = (document.documentElement.lang || 'it').slice(0, 2);
    var suf = SUF[l] != null ? SUF[l] : '';
    document.querySelectorAll('a[data-prodlink]').forEach(function (a) { a.setAttribute('href', 'production/' + suf); });
  }
  sync();
  if (window.MutationObserver) new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
