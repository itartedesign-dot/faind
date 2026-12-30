/* FAIND Production: il player YouTube si carica solo dopo il clic (nessuna richiesta a YouTube prima), e gli eventi GoatCounter (nessun dato personale). */
(function () {
  'use strict';
  function ev(n) { if (window.faindEvent) window.faindEvent(n); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-ev]');
    if (a) ev(a.getAttribute('data-ev'));
  });
  document.querySelectorAll('.player[data-yt]').forEach(function (box) {
    var btn = box.querySelector('.play');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + box.getAttribute('data-yt') + '?autoplay=1&rel=0&playsinline=1';
      f.title = box.getAttribute('data-title') || 'Video';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.setAttribute('allowfullscreen', '');
      f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      box.appendChild(f);
      btn.remove();
      f.focus();
      ev('production-play-click-' + box.getAttribute('data-film'));
    });
  });
})();
