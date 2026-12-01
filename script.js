const body = document.body;
const themeButton = document.querySelector('button[aria-label="toggle theme"]');
const themeIcon = document.getElementById('btn-theme');

function setTheme(theme) {
  const isDark = theme === 'dark';
  body.classList.toggle('dark', isDark);
  body.classList.toggle('light', !isDark);
  if (themeButton && themeIcon) {
    themeIcon.textContent = isDark ? '☀' : '☾';
    themeButton.setAttribute('aria-pressed', String(isDark));
  }
}

function readTheme() {
  try {
    return localStorage.getItem('portfolio-theme');
  } catch {
    return null;
  }
}

setTheme(readTheme());

themeButton?.addEventListener('click', () => {
  const theme = body.classList.contains('dark') ? 'light' : 'dark';
  setTheme(theme);
  try {
    localStorage.setItem('portfolio-theme', theme);
  } catch {
    // Theme changes still apply for this page.
  }
});

const navButton = document.querySelector('.nav__hamburger');
const navIcon = document.getElementById('btn-hamburger');
const navList = document.querySelector('.nav__list');

if (navButton && navIcon && navList) {
  navButton.setAttribute('aria-expanded', 'false');
  navButton.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('display-nav-list');
    navButton.setAttribute('aria-expanded', String(isOpen));
    navIcon.textContent = isOpen ? '✕' : '☰';
  });
}

const scrollButton = document.querySelector('.scroll-top');
if (scrollButton) {
  const updateScrollButton = () => {
    scrollButton.style.display = window.scrollY > 500 ? 'block' : 'none';
  };
  updateScrollButton();
  document.addEventListener('scroll', updateScrollButton, { passive: true });
}
