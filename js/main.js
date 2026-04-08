// Mobile nav toggle
document.addEventListener('click', function (e) {
  var toggle = e.target.closest('#nav-toggle');
  if (!toggle) return;

  toggle.classList.toggle('open');
  var links = document.getElementById('nav-links');
  if (links) links.classList.toggle('open');
});

// Close mobile nav when clicking a link
document.addEventListener('click', function (e) {
  if (e.target.closest('.nav-links a')) {
    var toggle = document.getElementById('nav-toggle');
    var links = document.getElementById('nav-links');
    if (toggle) toggle.classList.remove('open');
    if (links) links.classList.remove('open');
  }
});

// Header shadow on scroll
window.addEventListener('scroll', function () {
  var header = document.querySelector('.site-header');
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }
});

// Scroll to top button
(function () {
  var btn = document.createElement('button');
  btn.className = 'scroll-top';
  btn.innerHTML = '&#8593;';
  btn.setAttribute('aria-label', 'Scroll to top');
  document.body.appendChild(btn);

  window.addEventListener('scroll', function () {
    btn.classList.toggle('visible', window.scrollY > 300);
  });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
