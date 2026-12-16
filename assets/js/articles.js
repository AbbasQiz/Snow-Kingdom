/* =========================================================
=  ARTICLE READER — reading progress + figure lightbox
========================================================== */
(function () {
  'use strict';

  /* ---------------- Scroll up button ----------------
     Smooth scroll to the top on a real tap; a touch that lands on it
     mid-flick is ignored so the page never jumps up by accident. */
  (function scrollUp() {
    var btn = document.getElementById('scroll-up');
    if (!btn) return;
    var lastScroll = 0;
    window.addEventListener('scroll', function () { lastScroll = performance.now(); }, { passive: true });
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      if (performance.now() - lastScroll < 180) return;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  })();

  /* ---------------- Reading progress ---------------- */
  (function progress() {
    var article = document.querySelector('[data-article]');
    var bar = document.querySelector('[data-progress]');
    if (!article || !bar) return;

    var ticking = false;

    function update() {
      var rect = article.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      var scrolled = -rect.top;
      var pct = total > 0 ? Math.min(Math.max(scrolled / total, 0), 1) : 0;
      bar.style.transform = 'scaleX(' + pct.toFixed(4) + ')';
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }, { passive: true });

    window.addEventListener('resize', update);
    update();
  })();

  /* ---------------- Lightbox ----------------
     Every image inside the article card is zoomable: the cover and any
     figure in the prose. */
  document.addEventListener('DOMContentLoaded', function () {
    var images = Array.prototype.slice.call(
      document.querySelectorAll('.art-box__cover-img, .prose figure img')
    );
    var overlay = document.getElementById('overlay');
    var preview = document.getElementById('previewImage');
    var closeBtn = document.getElementById('closeBtn');
    var prevBtn = document.getElementById('prevBtn');
    var nextBtn = document.getElementById('nextBtn');
    if (!images.length || !overlay || !preview) return;

    var currentIndex = 0;

    /*
     * Keep the zoom sharp: cap the displayed width at 2x the image's
     * natural size so the browser never has to invent much detail.
     */
    var MAX_UPSCALE = 2;
    var MAX_WIDTH = 1100;

    function fitPreview() {
      var natural = preview.naturalWidth;
      if (!natural) return;
      var cap = Math.min(Math.round(natural * MAX_UPSCALE), MAX_WIDTH);
      preview.style.width = 'min(92vw, ' + cap + 'px)';
    }

    preview.addEventListener('load', fitPreview);

    function showImage(index) {
      var img = images[index];
      preview.style.width = '';
      preview.src = img.dataset.full || img.currentSrc || img.src;
      if (preview.complete) fitPreview();
      overlay.classList.add('active');
      closeBtn.style.display = 'block';
      document.body.style.overflow = 'hidden';
      currentIndex = index;
    }

    images.forEach(function (img, index) {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', function () { showImage(index); });
    });

    function closeOverlay() {
      overlay.classList.remove('active');
      closeBtn.style.display = 'none';
      document.body.style.overflow = '';
      preview.src = '';
    }

    closeBtn.addEventListener('click', closeOverlay);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeOverlay();
    });

    prevBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      showImage((currentIndex - 1 + images.length) % images.length);
    });

    nextBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      showImage((currentIndex + 1) % images.length);
    });

    document.addEventListener('keydown', function (e) {
      if (!overlay.classList.contains('active')) return;
      if (e.key === 'Escape') closeOverlay();
      if (e.key === 'ArrowLeft') prevBtn.click();
      if (e.key === 'ArrowRight') nextBtn.click();
    });

    // Touch swipe
    var startX = 0;
    overlay.addEventListener('touchstart', function (e) {
      startX = e.touches[0].clientX;
    }, { passive: true });

    overlay.addEventListener('touchend', function (e) {
      var endX = e.changedTouches[0].clientX;
      if (endX - startX > 50) prevBtn.click();
      else if (startX - endX > 50) nextBtn.click();
    });
  });

})();
