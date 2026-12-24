
// OPEN PORTFOLIO

function openPortfolio() {
  document.getElementById('welcome').style.display = 'none';

  document.getElementById('portfolio').classList.add('visible');

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// DARK MODE TOGGLE

const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', function () {

  document.body.classList.toggle('dark');

  const isDark = document.body.classList.contains('dark');

  themeToggle.textContent = isDark
    ? '☀ Light mode'
    : '☾ Dark mode';

  themeToggle.setAttribute(
    'aria-label',
    isDark ? 'Switch to light mode' : 'Switch to dark mode'
  );

});
