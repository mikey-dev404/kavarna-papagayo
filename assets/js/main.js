(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.add('js');

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header state */
  const header = $('.site-header');
  const updateHeader = () => header && header.classList.toggle('is-scrolled', window.scrollY > 12);
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* Show the sticky call action only after the hero */
  const mobileCall = $('.mobile-call');
  const hero = $('.hero');
  const updateMobileCall = () => {
    if (!mobileCall || !hero) return;
    mobileCall.classList.toggle('is-visible', window.scrollY > hero.offsetHeight - 160);
  };
  window.addEventListener('scroll', updateMobileCall, { passive: true });
  window.addEventListener('resize', updateMobileCall);
  updateMobileCall();

  /* Mobile navigation */
  const nav = $('#site-nav');
  const navToggle = $('.nav-toggle');
  let lastFocused = null;

  const closeNav = (restore = true) => {
    if (!nav || !navToggle) return;
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Odpri meni');
    document.body.classList.remove('nav-open');
    if (restore && lastFocused) lastFocused.focus();
  };

  if (nav && navToggle) {
    navToggle.addEventListener('click', () => {
      const open = navToggle.getAttribute('aria-expanded') === 'true';
      if (open) {
        closeNav();
      } else {
        lastFocused = navToggle;
        nav.classList.add('is-open');
        navToggle.setAttribute('aria-expanded', 'true');
        navToggle.setAttribute('aria-label', 'Zapri meni');
        document.body.classList.add('nav-open');
        requestAnimationFrame(() => {
          const first = $('a', nav);
          if (first) first.focus();
        });
      }
    });
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) closeNav(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) closeNav();
    });
  }

  /* Opening status — Europe/Ljubljana, based on public listing hours. */
  const schedule = {
    0: [],
    1: [[420, 1380]],
    2: [[420, 1380]],
    3: [[420, 1380]],
    4: [[420, 1380]],
    5: [[420, 1620]],
    6: [[540, 1500]]
  };
  const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const fmtTime = (mins) => {
    const m = ((mins % 1440) + 1440) % 1440;
    return `${String(Math.floor(m / 60)).padStart(2, '0')}.${String(m % 60).padStart(2, '0')}`;
  };

  const getLocalParts = () => {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Ljubljana', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(new Date());
    const get = (type) => parts.find((p) => p.type === type)?.value;
    return { day: dayMap[get('weekday')], minutes: Number(get('hour')) * 60 + Number(get('minute')) };
  };

  const getStatus = () => {
    const { day, minutes } = getLocalParts();
    const isOpenIn = (d, now) => (schedule[d] || []).some(([start, end]) => {
      const open = start, close = end < start ? end + 1440 : end;
      return now >= open && now < close;
    });
    if (isOpenIn(day, minutes)) return { open: true };
    const yesterday = (day + 6) % 7;
    if (isOpenIn(yesterday, minutes + 1440)) return { open: true };
    return { open: false };
  };

  const status = getStatus();
  $$('[data-open-status]').forEach((el) => {
    el.classList.toggle('is-open', status.open);
    const label = $('[data-open-text]', el);
    if (label) label.textContent = status.open ? 'Odprto zdaj' : 'Trenutno zaprto';
  });

  /* Reveal on scroll */
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealTargets = $$('.section__head, .reason, .menu-card, .gallery__item, .night__copy, .events__copy, .visit__copy, .visit__card');
    revealTargets.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${Math.min(i % 4, 3) * 45}ms`;
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.06 });
    revealTargets.forEach((el) => io.observe(el));
  }

  /* Gallery lightbox */
  const lightbox = $('.lightbox');
  const openers = $$('[data-lightbox]');
  if (lightbox && openers.length) {
    const img = $('img', lightbox);
    const caption = $('figcaption', lightbox);
    const close = $('.lightbox__close', lightbox);
    const prev = $('.lightbox__nav--prev', lightbox);
    const next = $('.lightbox__nav--next', lightbox);
    let index = 0;
    let trigger = null;

    const show = (i) => {
      index = (i + openers.length) % openers.length;
      const opener = openers[index];
      const src = opener.dataset.lightbox;
      img.src = src;
      img.alt = $('img', opener)?.alt || '';
      caption.textContent = `${opener.dataset.caption || ''} · ${index + 1} / ${openers.length}`;
    };

    const openLightbox = (opener, i) => {
      trigger = opener;
      show(i);
      lightbox.showModal();
      document.body.style.overflow = 'hidden';
      close.focus();
    };
    openers.forEach((opener, i) => opener.addEventListener('click', () => openLightbox(opener, i)));
    close.addEventListener('click', () => lightbox.close());
    prev.addEventListener('click', () => show(index - 1));
    next.addEventListener('click', () => show(index + 1));
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
    });
    lightbox.addEventListener('close', () => {
      document.body.style.overflow = '';
      if (trigger) trigger.focus();
    });
  }
})();
