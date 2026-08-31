/* Pandava Sena Alumni — shared behaviour (no dependencies) */
(function () {
  'use strict';

  var nav = document.querySelector('nav.main-nav');

  /* Solid nav on scroll */
  function onScroll() {
    if (!nav) return;
    if (window.scrollY > 40 || nav.classList.contains('menu-open')) {
      nav.classList.add('solid');
    } else {
      nav.classList.remove('solid');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile menu toggle */
  var toggle = document.querySelector('.nav-toggle');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('menu-open');
      var open = nav.classList.contains('menu-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      onScroll();
    });
  }

  /* Dropdown tap support (mobile / touch) */
  document.querySelectorAll('nav li.has-dropdown > a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (window.innerWidth <= 900 || a.getAttribute('href') === '#') {
        e.preventDefault();
        a.parentElement.classList.toggle('open');
      }
    });
  });

  /* Tabs (retreat schedule) */
  document.querySelectorAll('[data-tabs]').forEach(function (wrap) {
    var buttons = wrap.querySelectorAll('.tabs-nav button');
    var panes = wrap.querySelectorAll('.tab-pane');
    buttons.forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.classList.remove('active'); });
        panes.forEach(function (p) { p.classList.remove('active'); });
        btn.classList.add('active');
        if (panes[i]) panes[i].classList.add('active');
      });
    });
  });

  /* Testimonial slider (fade rotation with dots) */
  document.querySelectorAll('[data-slider]').forEach(function (slider) {
    var slides = slider.querySelectorAll('.testimonial');
    var dotsWrap = slider.parentElement.querySelector('.slider-dots');
    if (slides.length < 2) return;
    var idx = 0;
    var timer;

    var dots = [];
    if (dotsWrap) {
      slides.forEach(function (_, i) {
        var li = document.createElement('li');
        var b = document.createElement('button');
        b.setAttribute('aria-label', 'Show testimonial ' + (i + 1));
        b.addEventListener('click', function () { show(i); restart(); });
        li.appendChild(b);
        dotsWrap.appendChild(li);
        dots.push(b);
      });
    }

    function show(i) {
      slides[idx].classList.remove('active');
      if (dots[idx]) dots[idx].classList.remove('active');
      idx = i % slides.length;
      slides[idx].classList.add('active');
      if (dots[idx]) dots[idx].classList.add('active');
    }
    function next() { show((idx + 1) % slides.length); }
    function restart() {
      clearInterval(timer);
      timer = setInterval(next, 7000);
    }

    show(0);
    restart();
  });

  /* Respect reduced motion: pause background videos */
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('video[autoplay]').forEach(function (v) {
      v.removeAttribute('autoplay');
      v.pause();
    });
  }
})();
