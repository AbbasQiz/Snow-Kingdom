/* =========================================================================
   snowfall.js — shared background snowfall.

   This is the ONLY place snowfall behaviour is defined. Every page loads
   this file and renders it into <div class="snow-fall"></div>, so the
   effect is identical site-wide. The matching CSS block (".snow-fall" /
   ".snowFlake" / "@keyframes fall") is kept in sync in every stylesheet.
   ========================================================================= */

(function () {
  'use strict';

  /* Deliberately light — a calm background layer, not a blizzard. */
  var SETTINGS = {
    desktop: { max: 42, spawnMs: 200, minSize: 9, maxSize: 17, minFall: 8, maxFall: 14 },
    mobile:  { max: 22, spawnMs: 340, minSize: 7, maxSize: 13, minFall: 9, maxFall: 15 }
  };

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function start() {
    var layer = document.querySelector('.snow-fall');
    if (!layer) return;

    /* Users who ask for less motion get a still background. */
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var live = 0;
    var timer = null;

    function settings() {
      return window.innerWidth <= 900 ? SETTINGS.mobile : SETTINGS.desktop;
    }

    /* preroll: start the flake part-way down (negative animation delay) so it
       is already mid-fall on its first frame instead of entering from the top. */
    function spawn(preroll) {
      var s = settings();
      if (live >= s.max) return;

      var duration = rand(s.minFall, s.maxFall);
      var delay = preroll ? rand(0, duration) : 0;

      var flake = document.createElement('div');
      flake.className = 'snowFlake';
      flake.textContent = '❄';
      flake.style.left = rand(0, 100).toFixed(2) + '%';
      flake.style.fontSize = rand(s.minSize, s.maxSize).toFixed(1) + 'px';
      flake.style.animationDuration = duration.toFixed(2) + 's';
      if (delay) flake.style.animationDelay = '-' + delay.toFixed(2) + 's';
      flake.style.setProperty('--flake-opacity', rand(0.35, 0.85).toFixed(2));
      flake.style.setProperty('--drift', rand(-60, 60).toFixed(0) + 'px');

      live++;
      var removed = false;
      function remove() {
        if (removed) return;
        removed = true;
        live--;
        if (flake.parentNode) flake.parentNode.removeChild(flake);
      }

      flake.addEventListener('animationend', remove);
      /* Safety net in case animationend never fires (background tab, etc.). */
      setTimeout(remove, (duration - delay) * 1000 + 800);

      layer.appendChild(flake);
    }

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function run() {
      stop();
      timer = setInterval(function () { spawn(false); }, settings().spawnMs);
    }

    /* Open at full strength: a whole screen's worth of flakes, each already
       at a random point in its own fall. No burst arriving from the top on
       load — the snow just looks like it has been falling all along. From
       here the interval only tops up flakes as they land. */
    for (var i = 0, n = settings().max; i < n; i++) spawn(true);
    run();

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        stop();
        return;
      }
      /* Coming back to the tab tops the screen up mid-fall as well, so it
         never restarts with a clump of flakes at the top edge. */
      for (var i = 0, n = settings().max; i < n; i++) spawn(true);
      run();
    });

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(run, 200);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
