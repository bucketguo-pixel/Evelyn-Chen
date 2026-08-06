document.documentElement.classList.add('js');

document.querySelectorAll('.site-header nav a').forEach(function (link) {
  link.addEventListener('click', function () { document.body.classList.remove('nav-open'); });
});

var revealTargets = document.querySelectorAll(
  '.section-head, .path-grid a, .career-list article, .company-grid article, .investment-grid article, .giving-grid article, .topic-grid article, .manifesto blockquote, .manifesto-grid, .education-feature, .editorial-image, .contact-details, .timeline li, .page-next a'
);
revealTargets.forEach(function (element) { element.classList.add('reveal'); });

if ('IntersectionObserver' in window) {
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.reveal').forEach(function (element, index) {
    element.style.setProperty('--delay', Math.min(index % 5, 4) * 75 + 'ms');
    observer.observe(element);
  });
} else {
  document.querySelectorAll('.reveal').forEach(function (element) { element.classList.add('is-visible'); });
}

var pointerFine = window.matchMedia('(pointer:fine)').matches;
if (pointerFine) {
  var glow = document.querySelector('.cursor-glow');
  window.addEventListener('pointermove', function (event) {
    document.documentElement.style.setProperty('--cursor-x', event.clientX + 'px');
    document.documentElement.style.setProperty('--cursor-y', event.clientY + 'px');
    if (glow) glow.classList.add('active');
  }, { passive: true });

  document.querySelectorAll('.tilt-card').forEach(function (card) {
    card.addEventListener('pointermove', function (event) {
      var box = card.getBoundingClientRect();
      var x = (event.clientX - box.left) / box.width - .5;
      var y = (event.clientY - box.top) / box.height - .5;
      card.style.setProperty('--rx', (-y * 5) + 'deg');
      card.style.setProperty('--ry', (x * 7) + 'deg');
      card.style.setProperty('--mx', ((x + .5) * 100) + '%');
      card.style.setProperty('--my', ((y + .5) * 100) + '%');
    });
    card.addEventListener('pointerleave', function () {
      card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg');
    });
  });

  document.querySelectorAll('.magnetic').forEach(function (button) {
    button.addEventListener('pointermove', function (event) {
      var box = button.getBoundingClientRect();
      button.style.transform = 'translate(' + ((event.clientX - box.left - box.width / 2) * .09) + 'px,' + ((event.clientY - box.top - box.height / 2) * .12) + 'px)';
    });
    button.addEventListener('pointerleave', function () { button.style.transform = ''; });
  });

  var hero = document.querySelector('.hero');
  if (hero) {
    hero.addEventListener('pointermove', function (event) {
      hero.style.setProperty('--px', ((event.clientX / innerWidth) - .5).toFixed(3));
      hero.style.setProperty('--py', ((event.clientY / innerHeight) - .5).toFixed(3));
    });
  }
}

window.addEventListener('scroll', function () {
  document.body.classList.toggle('scrolled', window.scrollY > 28);
}, { passive: true });
