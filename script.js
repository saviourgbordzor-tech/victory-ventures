/* ============================================================
   Victory Ventures — interactions
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  document.body.classList.add('js-ready');

  var WHATSAPP_BASE = 'https://wa.me/233245332226';

  /* ---------- Mobile navigation ---------- */
  var header = document.getElementById('siteHeader');
  var navToggle = document.getElementById('navToggle');
  var navMenu = document.getElementById('navMenu');

  function setMenu(open) {
    if (!navMenu || !navToggle) return;
    navMenu.classList.toggle('is-open', open);
    navToggle.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      setMenu(!navMenu.classList.contains('is-open'));
    });

    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setMenu(false);
    });

    document.addEventListener('click', function (event) {
      if (!event.target.closest('.nav')) setMenu(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) setMenu(false);
    });
  }

  /* ---------- Sticky header shadow ---------- */
  function updateHeader() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 10);
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* ---------- Instant repair quote builder ---------- */
  var quoteForm = document.getElementById('quoteForm');
  var brand = document.getElementById('brand');
  var model = document.getElementById('model');
  var issue = document.getElementById('issue');
  var preview = document.getElementById('messagePreview');
  var whatsappQuote = document.getElementById('whatsappQuote');

  function valueOf(element) {
    return element && element.value ? element.value.trim() : '';
  }

  function buildMessage() {
    var selectedBrand = valueOf(brand) || 'Not specified';
    var selectedModel = valueOf(model) || 'Not specified';
    var selectedIssue = valueOf(issue) || 'Not specified';

    return [
      "Hello Victory Ventures, I'd like a repair quote.",
      '',
      'Device brand: ' + selectedBrand,
      'Model: ' + selectedModel,
      'Issue: ' + selectedIssue,
      '',
      'Please let me know the estimated cost, whether genuine parts are available, and the earliest booking slot. Thank you.'
    ].join('\n');
  }

  function updateQuote() {
    if (!preview || !whatsappQuote) return;
    var message = buildMessage();
    preview.textContent = message;
    whatsappQuote.href = WHATSAPP_BASE + '?text=' + encodeURIComponent(message);
  }

  if (quoteForm) {
    quoteForm.addEventListener('submit', function (event) { event.preventDefault(); });
  }
  if (brand) brand.addEventListener('change', updateQuote);
  if (issue) issue.addEventListener('change', updateQuote);
  if (model) model.addEventListener('input', updateQuote);
  updateQuote();

  /* ---------- Accessory stock buttons ---------- */
  document.querySelectorAll('[data-wa-message]').forEach(function (link) {
    link.href = WHATSAPP_BASE + '?text=' + encodeURIComponent(link.dataset.waMessage);
  });

  /* ---------- Scroll reveal ---------- */
  var revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(function (element) { observer.observe(element); });
  } else {
    revealElements.forEach(function (element) { element.classList.add('is-visible'); });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Hero image fallback ---------- */
  document.querySelectorAll('.hero-image-wrap img').forEach(function (image) {
    image.addEventListener('error', function () {
      var fallback = image.getAttribute('data-fallback');
      if (fallback && image.src !== fallback) image.src = fallback;
    });
  });
});
