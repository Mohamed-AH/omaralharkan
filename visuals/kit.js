/* Shared by every scenes page, loaded by tools/build_site.py just before the page's own script.
   1. Container units (cqw) for older Safari (iOS 15 and earlier, e.g. iPhone 7), which draws them as 0 and leaves the
      stage blank. The build rewrites every Ncqw as calc(N * var(--cq, 1cqw)); where the browser has no container
      units, this sets --cq to 1% of each container's width. Its ResizeObserver is made before the page's own, so the
      scenes measure with the right sizes.
   2. Swipe on the stage: towards the left = next scene, towards the right = previous (the page reads right to left).
      It presses the page's own #next / #prev buttons, so it works for any scenes page. */
(function () {
  var me = document.currentScript, sel = (me && me.getAttribute('data-containers')) || '#stage';
  if (!(window.CSS && CSS.supports && CSS.supports('width', '1cqw'))) {
    var upd = function () {
      var els = document.querySelectorAll(sel);
      for (var i = 0; i < els.length; i++) els[i].style.setProperty('--cq', els[i].getBoundingClientRect().width / 100 + 'px');
    };
    upd();
    if (window.ResizeObserver) { var ro = new ResizeObserver(upd), els = document.querySelectorAll(sel); for (var i = 0; i < els.length; i++) ro.observe(els[i]); }
    addEventListener('resize', upd);
  }
  var stage = document.getElementById('stage'); if (!stage) return;
  var sx = null, sy = 0, swiped = false;
  stage.addEventListener('touchstart', function (e) { var p = e.changedTouches[0]; sx = p.clientX; sy = p.clientY; }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (sx == null) return; var p = e.changedTouches[0], dx = p.clientX - sx, dy = p.clientY - sy; sx = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      swiped = true; setTimeout(function () { swiped = false; }, 400);
      var b = document.getElementById(dx < 0 ? 'next' : 'prev'); if (b) b.click();
    }
  }, { passive: true });
  // a swipe is not a tap: keep it from also pausing the lesson
  document.addEventListener('click', function (e) { if (swiped && stage.contains(e.target)) { e.stopPropagation(); e.preventDefault(); swiped = false; } }, true);
})();
