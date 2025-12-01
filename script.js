// basic interactions: year injection and mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
  // set year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // mobile menu toggle
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', function(){
      const isOpen = mainNav.style.display === 'flex';
      mainNav.style.display = isOpen ? '' : 'flex';
    });

    // hide menu when a link clicked (mobile)
    mainNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        if (window.innerWidth < 700) mainNav.style.display = '';
      });
    });
  }
});