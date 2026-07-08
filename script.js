document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Dropdown toggle on mobile (tap parent link to expand submenu)
const dropdownParents = document.querySelectorAll('.has-dropdown > a');

dropdownParents.forEach(link => {
  link.addEventListener('click', (e) => {
    if (window.innerWidth <= 860) {
      const parentLi = link.parentElement;
      const alreadyOpen = parentLi.classList.contains('open');

      // close other open dropdowns
      document.querySelectorAll('.has-dropdown.open').forEach(li => {
        if (li !== parentLi) li.classList.remove('open');
      });

      if (!alreadyOpen) {
        e.preventDefault();
        parentLi.classList.add('open');
      } else {
        parentLi.classList.remove('open');
      }
    }
  });
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.main-nav a:not(.has-dropdown > a)').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
  });
});