document.documentElement.classList.add('js');

const navToggle = document.querySelector('.nav-toggle');
const navigation = document.querySelector('.primary-navigation');
const navLinks = [...document.querySelectorAll('.nav-link')];

function closeNavigation() {
  if (!navToggle || !navigation) return;
  navToggle.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
  navToggle.querySelector('.sr-only').textContent = 'Open navigation menu';
}

if (navToggle && navigation) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('open', !isOpen);
    navToggle.querySelector('.sr-only').textContent = isOpen
      ? 'Open navigation menu'
      : 'Close navigation menu';
  });

  navLinks.forEach((link) => link.addEventListener('click', closeNavigation));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeNavigation();
      navToggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) closeNavigation();
  });
}

function setActiveLink(targetId) {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${targetId}`;
    link.classList.toggle('active', isActive);
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

const observedSections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window && observedSections.length) {
  const observer = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (visible) setActiveLink(visible.target.id);
  }, { rootMargin: '-20% 0px -70% 0px', threshold: [0.01, 0.25, 0.5] });

  observedSections.forEach((section) => observer.observe(section));
}

window.addEventListener('hashchange', () => {
  const targetId = window.location.hash.slice(1);
  if (targetId) setActiveLink(targetId);
});

const currentYear = document.querySelector('#current-year');
if (currentYear) currentYear.textContent = String(new Date().getFullYear());
