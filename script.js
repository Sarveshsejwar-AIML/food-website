// Tasty Bites - site behaviour
"use strict";


// Day 15: mobile navigation toggle
function initNav() {
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (event) {
    if (event.target.tagName === 'A') {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}


// Day 16: filter the menu by category
function initMenuFilter() {
  var buttons = document.querySelectorAll('.filter-btn');
  var cards = document.querySelectorAll('.menu-grid .card');
  if (!buttons.length) return;
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var filter = button.getAttribute('data-filter');
      buttons.forEach(function (b) {
        b.classList.toggle('active', b === button);
      });
      cards.forEach(function (card) {
        var show = filter === 'all' || card.getAttribute('data-category') === filter;
        card.hidden = !show;
      });
    });
  });
}


// Day 17: highlight the active section link and back-to-top button
function initScroll() {
  var links = document.querySelectorAll('.site-nav a[href^="#"]');
  var topButton = document.getElementById('back-to-top');
  var sections = [];
  links.forEach(function (link) {
    var target = document.querySelector(link.getAttribute('href'));
    if (target) sections.push({ link: link, el: target });
  });
  function onScroll() {
    var y = window.scrollY + 120;
    var current = null;
    sections.forEach(function (s) {
      if (s.el.offsetTop <= y) current = s;
    });
    sections.forEach(function (s) {
      s.link.classList.toggle('active', s === current);
    });
    if (topButton) topButton.classList.toggle('visible', window.scrollY > 400);
  }
  window.addEventListener('scroll', onScroll);
  onScroll();
  if (topButton) {
    topButton.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}


// Day 18: reservation form validation
function initReservation() {
  var form = document.getElementById('reservation-form');
  if (!form) return;
  var message = document.getElementById('form-message');
  var dateInput = form.elements['date'];
  if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = form.elements['name'].value.trim();
    var email = form.elements['email'].value.trim();
    var date = form.elements['date'].value;
    var guests = parseInt(form.elements['guests'].value, 10);
    var errors = [];
    if (name.length < 2) errors.push('Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email.');
    if (!date) errors.push('Please choose a date.');
    if (isNaN(guests) || guests < 1 || guests > 12) errors.push('Guests must be between 1 and 12.');
    if (errors.length) {
      message.className = 'form-message error';
      message.textContent = errors.join(' ');
      return;
    }
    message.className = 'form-message success';
    message.textContent = 'Thank you, ' + name + '! We received your request for ' + guests + ' guest(s) on ' + date + '.';
    form.reset();
  });
}


// Day 19: dark mode toggle remembered in localStorage
function initTheme() {
  var button = document.getElementById('theme-toggle');
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('tb-theme'); } catch (e) { saved = null; }
  if (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    saved = 'dark';
  }
  function apply(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    if (button) button.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  }
  apply(saved === 'dark' ? 'dark' : 'light');
  if (!button) return;
  button.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem('tb-theme', next); } catch (e) { /* storage unavailable */ }
  });
}


document.addEventListener("DOMContentLoaded", function () {
  initNav();
  initMenuFilter();
  initScroll();
  initReservation();
  initTheme();
});
