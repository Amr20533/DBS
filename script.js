/* ==========================================================================
   DEVELOPED BY SIGNATURES — behaviour
   Small, dependency-free modules:
     1. preloader
     2. overlays (menu, contact, search) + scroll lock
     3. hero slider
     4. carousels
     5. contact form
   ========================================================================== */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var header = document.getElementById('siteHeader');

  /* ---------------------------------------------------------------- utils */
  function makeDots(container, count, onSelect) {
    container.innerHTML = '';
    for (var i = 0; i < count; i++) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dots__dot';
      dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      (function (index) {
        dot.addEventListener('click', function () { onSelect(index); });
      })(i);
      container.appendChild(dot);
    }
  }

  function markDots(container, active) {
    var dots = container.querySelectorAll('.dots__dot');
    for (var i = 0; i < dots.length; i++) {
      var on = i === active;
      dots[i].classList.toggle('is-active', on);
      dots[i].setAttribute('aria-current', on ? 'true' : 'false');
    }
  }


  /* =======================================================================
     1. PRELOADER
     ===================================================================== */
  (function preloader() {
    var el = document.getElementById('preloader');
    if (!el) return;

    var dismissed = false;

    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      el.classList.add('is-done');
      document.body.classList.remove('is-locked');
      window.setTimeout(function () { el.setAttribute('hidden', ''); }, 1000);
    }

    document.body.classList.add('is-locked');
    window.setTimeout(dismiss, reduceMotion ? 300 : 2200);
    el.addEventListener('click', dismiss);
    window.addEventListener('wheel', dismiss, { passive: true, once: true });
    window.addEventListener('touchstart', dismiss, { passive: true, once: true });
    window.addEventListener('keydown', dismiss, { once: true });
  })();


  /* =======================================================================
     2. OVERLAYS
     ===================================================================== */
  var overlays = (function () {
    var menu = document.getElementById('menuOverlay');
    var contact = document.getElementById('contact');
    var menuToggle = document.getElementById('menuToggle');
    var searchToggle = document.getElementById('searchToggle');
    var searchPanel = document.getElementById('searchPanel');
    var lastFocused = null;

    function anyOpen() {
      return (menu && !menu.hasAttribute('hidden')) ||
             (contact && !contact.hasAttribute('hidden'));
    }

    function sync() {
      var open = anyOpen();
      document.body.classList.toggle('is-locked', open);
      header.classList.toggle('is-over-overlay', open);
      header.classList.toggle('is-menu-open', open);
      header.classList.remove('is-hidden'); /* never leave the bar tucked away behind an overlay */
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.querySelector('.header-btn__label').textContent = open ? 'Close' : 'Menu';
    }

    function closeAll() {
      if (menu) menu.setAttribute('hidden', '');
      if (contact) contact.setAttribute('hidden', '');
      sync();
      if (lastFocused && lastFocused.focus) lastFocused.focus();
      lastFocused = null;
    }

    function openMenu() {
      lastFocused = document.activeElement;
      if (contact) contact.setAttribute('hidden', '');
      menu.removeAttribute('hidden');
      sync();
      var first = menu.querySelector('.menu-list__link');
      if (first) first.focus();
    }

    function openContact() {
      lastFocused = lastFocused || document.activeElement;
      if (menu) menu.setAttribute('hidden', '');
      contact.removeAttribute('hidden');
      sync();
      var first = contact.querySelector('.field__input');
      if (first) first.focus();
    }

    /* menu button toggles between open and closed */
    menuToggle.addEventListener('click', function () {
      if (anyOpen()) { closeAll(); } else { openMenu(); }
    });

    /* menu links: jump to a section and close, except Contact */
    document.querySelectorAll('.menu-list__link').forEach(function (link) {
      link.addEventListener('click', function () {
        /* Contact is handled by the [data-open-contact] delegate below */
        if (link.hasAttribute('data-open-contact')) return;
        closeAll();
      });
    });

    /* search panel */
    searchToggle.addEventListener('click', function () {
      var open = searchPanel.hasAttribute('hidden');
      searchPanel.toggleAttribute('hidden', !open);
      searchToggle.setAttribute('aria-expanded', String(open));
      if (open) document.getElementById('searchInput').focus();
    });

    /* escape closes whatever is open */
    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;
      if (anyOpen()) { closeAll(); return; }
      if (!searchPanel.hasAttribute('hidden')) {
        searchPanel.setAttribute('hidden', '');
        searchToggle.setAttribute('aria-expanded', 'false');
        searchToggle.focus();
      }
    });

    return { closeAll: closeAll, openContact: openContact };
  })();


  /* =======================================================================
     3. HERO SLIDER
     ===================================================================== */
  (function heroSlider() {
    var slides = Array.prototype.slice.call(document.querySelectorAll('.hero__slide'));
    var dotsBox = document.getElementById('heroDots');
    var nextBtn = document.getElementById('heroNext');
    if (slides.length < 2 || !dotsBox) return;

    var current = 0;
    var timer = null;

    function show(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        slide.classList.toggle('is-active', i === current);
        slide.setAttribute('aria-hidden', i === current ? 'false' : 'true');
      });
      markDots(dotsBox, current);
    }

    function play() {
      if (reduceMotion) return;
      stop();
      timer = window.setInterval(function () { show(current + 1); }, 6500);
    }

    function stop() {
      if (timer) window.clearInterval(timer);
      timer = null;
    }

    makeDots(dotsBox, slides.length, function (i) { show(i); play(); });
    show(0);
    play();

    nextBtn.addEventListener('click', function () { show(current + 1); play(); });

    var hero = document.querySelector('.hero__viewport');
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', play);
    hero.addEventListener('focusin', stop);

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { stop(); } else { play(); }
    });
  })();


  /* =======================================================================
     4. CAROUSELS
     ===================================================================== */
  (function carousels() {
    document.querySelectorAll('[data-carousel]').forEach(function (root) {
      var viewport = root.querySelector('[data-carousel-viewport]');
      var track = root.querySelector('[data-carousel-track]');
      var prev = root.querySelector('[data-carousel-prev]');
      var next = root.querySelector('[data-carousel-next]');
      var dotsBox = root.querySelector('[data-carousel-dots]');
      var slides = Array.prototype.slice.call(track.children);
      if (!slides.length) return;

      var page = 0;
      var pages = 1;

      function metrics() {
        var styles = window.getComputedStyle(root);
        var perView = parseFloat(styles.getPropertyValue('--per-view')) || 1;
        var gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
        var step = Math.max(1, Math.floor(perView));
        var slideW = slides[0].getBoundingClientRect().width;
        return { step: step, gap: gap, slideW: slideW };
      }

      function maxScroll() {
        /* the track is the scrolling box: its overflow is what we can travel */
        return Math.max(0, track.scrollWidth - track.clientWidth);
      }

      function apply() {
        var m = metrics();
        var offset = Math.min(page * m.step * (m.slideW + m.gap), maxScroll());
        track.style.transform = 'translate3d(' + (-offset) + 'px,0,0)';
        if (dotsBox) markDots(dotsBox, page);
        if (prev) prev.disabled = page === 0;
        if (next) next.disabled = page >= pages - 1;
      }

      function build() {
        var m = metrics();
        pages = Math.max(1, Math.ceil(slides.length / m.step));
        page = Math.min(page, pages - 1);
        /* every card already visible -> hide the arrows and dots */
        root.classList.toggle('is-static', pages <= 1);
        if (dotsBox) {
          makeDots(dotsBox, pages, function (i) { page = i; apply(); });
        }
        apply();
      }

      if (prev) prev.addEventListener('click', function () {
        page = Math.max(0, page - 1);
        apply();
      });

      if (next) next.addEventListener('click', function () {
        page = Math.min(pages - 1, page + 1);
        apply();
      });

      /* keyboard support when the carousel has focus */
      root.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowRight' && next) next.click();
        if (event.key === 'ArrowLeft' && prev) prev.click();
      });

      /* touch swipe */
      var startX = null;
      viewport.addEventListener('touchstart', function (e) {
        startX = e.touches[0].clientX;
      }, { passive: true });

      viewport.addEventListener('touchend', function (e) {
        if (startX === null) return;
        var delta = e.changedTouches[0].clientX - startX;
        if (Math.abs(delta) > 45) {
          if (delta < 0 && next) next.click();
          if (delta > 0 && prev) prev.click();
        }
        startX = null;
      });

      var resizeTimer;
      window.addEventListener('resize', function () {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(build, 160);
      });

      build();
      window.addEventListener('load', build);
    });
  })();


  /* =======================================================================
     5. CONTACT FORM
     ===================================================================== */
  (function contactForm() {
    var form = document.getElementById('contactForm');
    var status = document.getElementById('contactStatus');
    if (!form) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var name = form.querySelector('#fieldName');
      var email = form.querySelector('#fieldEmail');

      if (!name.value.trim()) {
        status.textContent = 'Add your name so we know who to reply to.';
        name.focus();
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        status.textContent = 'Check the email address — we could not read that one.';
        email.focus();
        return;
      }

      /* No endpoint in this static build: confirm and reset. */
      status.textContent = 'Message sent. Our team will be in touch shortly.';
      form.reset();
    });
  })();


  /* ------------------------------------------------- open contact anywhere */
  document.querySelectorAll('[data-open-contact]').forEach(function (el) {
    el.addEventListener('click', function (event) {
      event.preventDefault();
      overlays.openContact();
    });
  });


  /* =======================================================================
     6. HERO TITLES — split into words so each rises when its slide activates
     ===================================================================== */
  (function heroTitles() {
    var titles = document.querySelectorAll('.hero__title');
    if (!titles.length) return;

    titles.forEach(function (title) {
      var frag = document.createDocumentFragment();
      var w = 0;

      Array.prototype.slice.call(title.childNodes).forEach(function (node) {
        if (node.nodeType === 3) {                 /* text node -> wrap each word */
          node.textContent.split(/(\s+)/).forEach(function (token) {
            if (token === '') return;
            if (/^\s+$/.test(token)) { frag.appendChild(document.createTextNode(token)); return; }
            var word = document.createElement('span');
            word.className = 'word';
            var inner = document.createElement('span');
            inner.className = 'word__inner';
            inner.textContent = token;
            inner.style.setProperty('--w', w++);
            word.appendChild(inner);
            frag.appendChild(word);
          });
        } else {                                   /* keep <br> and anything else */
          frag.appendChild(node.cloneNode(true));
        }
      });

      title.textContent = '';
      title.appendChild(frag);
    });
  })();


  /* =======================================================================
     7. SCROLL REVEALS — fade + rise as elements enter the viewport
     ===================================================================== */
  (function reveals() {
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
    if (!items.length) return;

    /* number each revealed descendant inside a group, for the staggered delay */
    document.querySelectorAll('[data-reveal-group]').forEach(function (group) {
      var kids = group.querySelectorAll('[data-reveal]');
      for (var i = 0; i < kids.length; i++) {
        kids[i].style.setProperty('--i', i);
      }
    });

    /* no observer / reduced motion: show everything, skip the animation */
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-inview', 'is-settled'); });
      return;
    }

    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add('is-inview');
        el.addEventListener('transitionend', function settle(ev) {
          if (ev.propertyName !== 'transform' && ev.propertyName !== 'opacity') return;
          el.classList.add('is-settled');
          el.removeEventListener('transitionend', settle);
        });
        obs.unobserve(el);
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });

    items.forEach(function (el) { io.observe(el); });
  })();


  /* =======================================================================
     8. PARALLAX — nudge full-bleed media against the scroll
     ===================================================================== */
  (function parallax() {
    if (reduceMotion) return;
    var els = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
    if (!els.length) return;

    var vh = window.innerHeight;
    var ticking = false;

    function clamp(n, min, max) { return n < min ? min : n > max ? max : n; }

    function update() {
      ticking = false;
      els.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.bottom < -80 || rect.top > vh + 80) return;   /* well off-screen */
        var strength = parseFloat(el.getAttribute('data-parallax')) || 0.05;
        var centre = rect.top + rect.height / 2;
        /* -1 (element at top of viewport) .. +1 (at the bottom) */
        var progress = clamp((centre - vh / 2) / (vh / 2 + rect.height / 2), -1, 1);
        var offset = -progress * strength * rect.height;        /* stays within scale headroom */
        el.style.setProperty('--py', offset.toFixed(1) + 'px');
      });
    }

    function onScroll() {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () { vh = window.innerHeight; onScroll(); });
    update();
  })();


  /* =======================================================================
     9. HEADER — compact on scroll, tuck away when scrolling down
     ===================================================================== */
  (function headerScroll() {
    if (!header) return;
    var lastY = window.pageYOffset;
    var ticking = false;

    function update() {
      ticking = false;
      var y = window.pageYOffset;
      header.classList.toggle('is-scrolled', y > 8);

      if (!header.classList.contains('is-over-overlay')) {
        if (y > lastY && y > 220) {
          header.classList.add('is-hidden');       /* scrolling down, past the fold */
        } else {
          header.classList.remove('is-hidden');     /* scrolling up, or near the top */
        }
      }
      lastY = y;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  })();


  /* =======================================================================
     10. MAGNETIC — the hero "Next" control leans toward the cursor
     ===================================================================== */
  (function magnetic() {
    if (reduceMotion) return;
    document.querySelectorAll('[data-magnetic]').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var mx = (e.clientX - (r.left + r.width / 2)) * 0.3;
        var my = (e.clientY - (r.top + r.height / 2)) * 0.3;
        el.style.transform = 'translate(' + mx.toFixed(1) + 'px,' + my.toFixed(1) + 'px)';
      });
      el.addEventListener('mouseleave', function () { el.style.transform = ''; });
    });
  })();
})();
