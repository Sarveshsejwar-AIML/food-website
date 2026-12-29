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


// Day 20: simple order cart stored in localStorage
function initCart() {
  var countEl = document.getElementById('cart-count');
  var panel = document.getElementById('cart-panel');
  var listEl = document.getElementById('cart-items');
  var totalEl = document.getElementById('cart-total');
  var openButton = document.getElementById('cart-button');
  var clearButton = document.getElementById('cart-clear');
  var addButtons = document.querySelectorAll('.add-btn');
  if (!countEl || !panel) return;
  var items = [];
  try { items = JSON.parse(localStorage.getItem('tb-cart') || '[]'); } catch (e) { items = []; }
  function save() {
    try { localStorage.setItem('tb-cart', JSON.stringify(items)); } catch (e) { /* ignore */ }
  }
  function render() {
    countEl.textContent = String(items.length);
    listEl.innerHTML = '';
    var total = 0;
    items.forEach(function (item) {
      total += item.price;
      var li = document.createElement('li');
      var name = document.createElement('span');
      name.textContent = item.name;
      var price = document.createElement('span');
      price.textContent = '$' + item.price.toFixed(2);
      li.appendChild(name);
      li.appendChild(price);
      listEl.appendChild(li);
    });
    totalEl.textContent = total.toFixed(2);
  }
  addButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      items.push({
        name: button.getAttribute('data-name'),
        price: parseFloat(button.getAttribute('data-price')),
      });
      save();
      render();
      panel.hidden = false;
    });
  });
  if (openButton) {
    openButton.addEventListener('click', function () {
      panel.hidden = !panel.hidden;
      if (!panel.hidden) panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
  if (clearButton) {
    clearButton.addEventListener('click', function () {
      items = [];
      save();
      render();
    });
  }
  render();
}


// Day 21: testimonials slider with auto-play
function initSlider() {
  var slides = document.querySelectorAll('.slide');
  if (!slides.length) return;
  var index = 0;
  var timer = null;
  function show(n) {
    index = (n + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      slide.classList.toggle('active', i === index);
    });
  }
  function restart() {
    if (timer) clearInterval(timer);
    timer = setInterval(function () { show(index + 1); }, 6000);
  }
  var prev = document.getElementById('prev');
  var next = document.getElementById('next');
  if (prev) prev.addEventListener('click', function () { show(index - 1); restart(); });
  if (next) next.addEventListener('click', function () { show(index + 1); restart(); });
  show(0);
  restart();
}


document.addEventListener("DOMContentLoaded", function () {
  initNav();
  initMenuFilter();
  initScroll();
  initReservation();
  initTheme();
  initCart();
  initSlider();
});
