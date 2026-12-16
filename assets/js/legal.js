/* =========================================================================
   legal.js — Privacy Policy & Terms & Conditions as modals.

   These used to be standalone pages (privacy.html / terms.html). The copy
   now lives here so every page shares one source of truth: include this
   file plus assets/css/legal.css, and give any link
   data-open-modal="privacy" or data-open-modal="terms".
   ========================================================================= */

(function () {
  'use strict';

  var CONTACT = {
    email: 'contact@snowkingdomphuket.com',
    phone: '+66 997 93 0280',
    address: 'Snow Kingdom, 20/97 Moo 2, Boat Lagoon, Koh Kaew, Phuket, Thailand'
  };

  /* Shown under each modal title. Add an effective date here if you want one. */
  var META = 'Snow Kingdom &nbsp;&middot;&nbsp; Boat Lagoon, Phuket, Thailand';

  var CONTENT = {
    privacy: {
      title: 'Privacy Policy',
      intro:
        '<span class="bold">Snow Kingdom</span> (“we”, “our”, “us”) is committed to ' +
        'protecting your privacy. This policy explains how we handle your information, especially regarding photos ' +
        'taken for marketing purposes, and outlines your rights as a guest.',
      sections: [
        {
          h: 'Information We Collect',
          body:
            '<p>Our website is for informational purposes only. We do not collect, store, or process any personal ' +
            'information from visitors online. Visitors cannot submit, upload, comment, or interact with the website ' +
            'in any way. Only website administrators can update site content.</p>' +
            '<p><strong>Photography &amp; Media:</strong> During your visit to Snow Kingdom, our team may occasionally ' +
            'capture photographs or videos of guests for use in marketing, social media, or promotional materials. ' +
            'We respect your privacy and preferences regarding the use of such media.</p>'
        },
        {
          h: 'Cookies &amp; Tracking',
          body: '<p>We do not use cookies, analytics, or any other tracking technologies on our website.</p>'
        },
        {
          h: 'Data Sharing',
          body:
            '<p>Because we do not collect visitor data through the website, we do not share any personal information ' +
            'with third parties.</p>'
        },
        {
          h: 'Third-Party Links',
          body:
            '<p>Our website may contain links to external sites. We are not responsible for the privacy practices or ' +
            'content of those sites.</p>'
        },
        {
          h: 'Your Rights',
          body:
            '<p>If your photograph or likeness is captured at Snow Kingdom for marketing or promotional purposes, ' +
            'you have the right to:</p>' +
            '<ul>' +
            '<li>Access or view any images in which you appear,</li>' +
            '<li>Request removal of your image from our website, social media, or marketing materials ' +
            '(where feasible),</li>' +
            '<li>Contact us with any concerns regarding your privacy or the use of your image.</li>' +
            '</ul>' +
            '<p>To exercise these rights, please contact us at: ' +
            '<a href="mailto:' + CONTACT.email + '">' + CONTACT.email + '</a></p>'
        },
        {
          h: 'Changes to This Policy',
          body:
            '<p>We may update this Privacy Policy occasionally. Any changes will be posted here with an updated ' +
            'effective date.</p>'
        },
        {
          h: 'Contact Us',
          body:
            '<p>If you have questions or concerns about this Privacy Policy or your data, please contact us at:</p>' +
            '<p><strong>Email:</strong> <a href="mailto:' + CONTACT.email + '">' + CONTACT.email + '</a><br>' +
            '<strong>Phone:</strong> <a href="tel:' + CONTACT.phone.replace(/\s/g, '') + '">' + CONTACT.phone + '</a><br>' +
            '<strong>Address:</strong> ' + CONTACT.address + '</p>'
        }
      ],
      note:
        '<strong>Notice:</strong> Photography and videography may take place at Snow Kingdom for promotional ' +
        'purposes. If you prefer not to be photographed, please notify our staff during your visit.'
    },

    terms: {
      title: 'Terms &amp; Conditions',
      intro:
        'Welcome to <span class="bold">Snow Kingdom</span> at snowkingdomphuket.com. By accessing or using this ' +
        'website, you accept and agree to comply with these Terms and Conditions as a visitor. Please read them ' +
        'carefully before proceeding.',
      sections: [
        {
          h: 'Website Use',
          body:
            '<ul>' +
            '<li>This website is for informational and promotional purposes only.</li>' +
            '<li>You may browse and view the content for personal, non-commercial use.</li>' +
            '<li>You may not reproduce, distribute, or modify any content without written permission from ' +
            'Snow Kingdom.</li>' +
            '</ul>'
        },
        {
          h: 'Intellectual Property',
          body:
            '<ul>' +
            '<li>All text, images, graphics, logos, and other content on this website are the property of ' +
            'Snow Kingdom, unless stated otherwise.</li>' +
            '<li>Unauthorized use of any materials is strictly prohibited.</li>' +
            '</ul>'
        },
        {
          h: 'No User-Generated Content',
          body:
            '<ul>' +
            '<li>Only Snow Kingdom administrators can upload, edit, or manage website content.</li>' +
            '<li>Visitors cannot post, comment, or upload any material to this website.</li>' +
            '</ul>'
        },
        {
          h: 'Accuracy of Information',
          body:
            '<ul>' +
            '<li>We strive to keep the website content accurate and up to date.</li>' +
            '<li>However, we do not guarantee that all information is complete, accurate, or current at all times.</li>' +
            '<li>Snow Kingdom reserves the right to make changes or updates to content at any time, without notice.</li>' +
            '</ul>'
        },
        {
          h: 'Links to Other Websites',
          body:
            '<ul>' +
            '<li>Our website may contain links to external websites for your convenience.</li>' +
            '<li>Snow Kingdom is not responsible for the content or privacy practices of these third-party sites.</li>' +
            '</ul>'
        },
        {
          h: 'Limitation of Liability',
          body:
            '<ul>' +
            '<li>Snow Kingdom is not liable for any direct, indirect, incidental, or consequential damages resulting ' +
            'from your use of this website.</li>' +
            '<li>Your use of the website is at your own risk.</li>' +
            '</ul>'
        },
        {
          h: 'Changes to Terms',
          body:
            '<ul>' +
            '<li>Snow Kingdom may update these Terms &amp; Conditions from time to time.</li>' +
            '<li>Any changes will be posted here with the updated date.</li>' +
            '<li>Your continued use of the website after changes means you accept the new Terms.</li>' +
            '</ul>'
        },
        {
          h: 'Contact Us',
          body:
            '<p>If you have any questions about these Terms &amp; Conditions, please contact us at: ' +
            '<a href="mailto:' + CONTACT.email + '">' + CONTACT.email + '</a></p>'
        }
      ],
      note: 'By using this website, you agree to these Terms &amp; Conditions.'
    }
  };

  function buildModal(key, data) {
    var sections = data.sections.map(function (s) {
      return '<div class="legal-modal__section"><h3>' + s.h + '</h3>' + s.body + '</div>';
    }).join('');

    var modal = document.createElement('div');
    modal.className = 'legal-modal';
    modal.id = 'modal-' + key;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'modal-' + key + '-title');
    modal.setAttribute('aria-hidden', 'true');

    modal.innerHTML =
      '<div class="legal-modal__backdrop"></div>' +
      '<div class="legal-modal__box">' +
        '<button class="legal-modal__close" type="button" aria-label="Close">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" ' +
            'stroke-linecap="round" stroke-linejoin="round" width="15" height="15" aria-hidden="true">' +
            '<path d="M18 6L6 18M6 6l12 12"/>' +
          '</svg>' +
        '</button>' +
        '<div class="legal-modal__scroll">' +
          '<div class="legal-modal__content">' +
            '<span class="legal-modal__tag">Legal</span>' +
            '<h2 class="legal-modal__title" id="modal-' + key + '-title">' + data.title + '</h2>' +
            '<p class="legal-modal__meta">' + META + '</p>' +
            '<p class="legal-modal__intro">' + data.intro + '</p>' +
            sections +
            (data.note ? '<div class="legal-modal__note">' + data.note + '</div>' : '') +
          '</div>' +
        '</div>' +
        '<div class="legal-modal__custom-scrollbar" aria-hidden="true">' +
          '<div class="legal-modal__custom-scrollbar-thumb"></div>' +
        '</div>' +
      '</div>';

    return modal;
  }

  /* Custom scrollbar: keeps the thumb in sync with the scroll area, and lets
     it be dragged / the track clicked to jump. Native bar is hidden in CSS. */
  function initScrollbar(modal) {
    var scrollArea = modal.querySelector('.legal-modal__scroll');
    var track = modal.querySelector('.legal-modal__custom-scrollbar');
    var thumb = modal.querySelector('.legal-modal__custom-scrollbar-thumb');
    if (!scrollArea || !track || !thumb) return null;

    function update() {
      var maxScroll = scrollArea.scrollHeight - scrollArea.clientHeight;
      if (maxScroll <= 0) {
        track.style.opacity = '0';
        return;
      }
      track.style.opacity = '1';
      var travel = (track.clientHeight - thumb.offsetHeight) * (scrollArea.scrollTop / maxScroll);
      thumb.style.transform = 'translateY(' + travel + 'px)';
    }

    scrollArea.addEventListener('scroll', update, { passive: true });

    var dragging = false;
    var startY = 0;
    var startScrollTop = 0;

    function clientY(e) {
      return e.touches ? e.touches[0].clientY : e.clientY;
    }

    function metrics() {
      return {
        maxScroll: scrollArea.scrollHeight - scrollArea.clientHeight,
        maxTravel: track.clientHeight - thumb.offsetHeight
      };
    }

    function onMove(e) {
      if (!dragging) return;
      e.preventDefault();
      var m = metrics();
      if (m.maxScroll <= 0 || m.maxTravel <= 0) return;
      scrollArea.scrollTop = startScrollTop + (clientY(e) - startY) * (m.maxScroll / m.maxTravel);
    }

    function onEnd() {
      dragging = false;
      track.classList.remove('is-dragging');
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onEnd);
      document.removeEventListener('touchmove', onMove);
      document.removeEventListener('touchend', onEnd);
    }

    thumb.addEventListener('mousedown', onThumbDown);
    thumb.addEventListener('touchstart', onThumbDown, { passive: false });

    function onThumbDown(e) {
      e.preventDefault();
      e.stopPropagation();
      dragging = true;
      startY = clientY(e);
      startScrollTop = scrollArea.scrollTop;
      track.classList.add('is-dragging');
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onEnd);
      document.addEventListener('touchmove', onMove, { passive: false });
      document.addEventListener('touchend', onEnd);
    }

    function onTrackDown(e) {
      if (e.target === thumb || thumb.contains(e.target)) return;
      e.preventDefault();
      var m = metrics();
      if (m.maxScroll <= 0 || m.maxTravel <= 0) return;
      var y = clientY(e) - track.getBoundingClientRect().top;
      var target = Math.max(0, Math.min(y - thumb.offsetHeight / 2, m.maxTravel));
      scrollArea.scrollTop = (target / m.maxTravel) * m.maxScroll;
    }

    track.addEventListener('mousedown', onTrackDown);
    track.addEventListener('touchstart', onTrackDown, { passive: false });

    return update;
  }

  function init() {
    var modals = {};
    var updateThumbs = {};
    var savedScrollY = 0;
    var lastFocused = null;

    Object.keys(CONTENT).forEach(function (key) {
      /* Don't duplicate if the page already hand-rolled the markup. */
      var modal = document.getElementById('modal-' + key);
      if (!modal) {
        modal = buildModal(key, CONTENT[key]);
        document.body.appendChild(modal);
      }
      modals[key] = modal;
      updateThumbs[key] = initScrollbar(modal);
    });

    window.addEventListener('resize', function () {
      Object.keys(modals).forEach(function (k) {
        if (updateThumbs[k] && modals[k].classList.contains('is-open')) updateThumbs[k]();
      });
    });

    function anyOpen() {
      return Object.keys(modals).some(function (k) {
        return modals[k].classList.contains('is-open');
      });
    }

    function lockScroll() {
      savedScrollY = window.scrollY || document.documentElement.scrollTop;
      document.documentElement.classList.add('legal-modal-open');
      document.body.style.position = 'fixed';
      document.body.style.top = '-' + savedScrollY + 'px';
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.style.width = '100%';
    }

    function unlockScroll() {
      document.documentElement.classList.remove('legal-modal-open');
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.width = '';
      window.scrollTo({ top: savedScrollY, left: 0, behavior: 'instant' });
    }

    function open(key) {
      var modal = modals[key];
      if (!modal || modal.classList.contains('is-open')) return;

      lastFocused = document.activeElement;
      if (!anyOpen()) lockScroll();

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');

      var scrollArea = modal.querySelector('.legal-modal__scroll');
      if (scrollArea) scrollArea.scrollTop = 0;

      /* Measure once the box has its final size. */
      if (updateThumbs[key]) requestAnimationFrame(updateThumbs[key]);

      var closeBtn = modal.querySelector('.legal-modal__close');
      if (closeBtn) setTimeout(function () { closeBtn.focus(); }, 60);
    }

    function close(modal) {
      if (!modal) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      if (!anyOpen()) {
        unlockScroll();
        if (lastFocused && lastFocused.focus) lastFocused.focus();
      }
    }

    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-open-modal]');
      if (trigger) {
        e.preventDefault();
        open(trigger.getAttribute('data-open-modal'));
        return;
      }
      if (e.target.classList.contains('legal-modal__backdrop')) {
        close(e.target.closest('.legal-modal'));
        return;
      }
      var closeBtn = e.target.closest('.legal-modal__close');
      if (closeBtn) close(closeBtn.closest('.legal-modal'));
    });

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      Object.keys(modals).forEach(function (k) {
        if (modals[k].classList.contains('is-open')) close(modals[k]);
      });
    });

    /* Old bookmarks / external links: #privacy and #terms still work. */
    function openFromHash() {
      var key = (window.location.hash || '').replace('#', '');
      if (key === 'privacy' || key === 'terms') open(key);
    }
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
