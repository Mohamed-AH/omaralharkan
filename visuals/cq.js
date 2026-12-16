/* Container units (cqw) for older Safari (iOS 15 and earlier, e.g. iPhone 7), which draws them as 0 and leaves the
   scenes blank. tools/build_site.py rewrites every Ncqw in a scenes page as calc(N * var(--cq, 1cqw)) and loads this
   file first; where the browser has no container units, this sets --cq to 1% of each container's width. Runs before
   the scenes script, and its ResizeObserver is made first, so the scenes measure with the right sizes. */
(function () {
  if (window.CSS && CSS.supports && CSS.supports('width', '1cqw')) return;
  var sel = (document.currentScript && document.currentScript.getAttribute('data-containers')) || '#stage';
  function upd() {
    var els = document.querySelectorAll(sel);
    for (var i = 0; i < els.length; i++) els[i].style.setProperty('--cq', els[i].getBoundingClientRect().width / 100 + 'px');
  }
  upd();
  if (window.ResizeObserver) { var ro = new ResizeObserver(upd), els = document.querySelectorAll(sel); for (var i = 0; i < els.length; i++) ro.observe(els[i]); }
  addEventListener('resize', upd);
})();
