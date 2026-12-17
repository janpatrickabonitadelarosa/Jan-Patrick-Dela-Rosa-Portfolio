document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const skillChips = document.querySelectorAll('.skill-chip');
  const skillCards = document.querySelectorAll('.skill-card');

  // Toggle mobile navigation drawer cleanly without shifting desktop layout
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      navMenu.classList.toggle('open');
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });

    document.addEventListener('click', (event) => {
      if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
        navMenu.classList.remove('open');
      }
    });
  }

  // Highlight selected skill chip within its card without layout shift
  skillChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const parentCard = chip.closest('.skill-card');
      const alreadySelected = chip.classList.contains('selected');

      chip.classList.toggle('selected', !alreadySelected);

      if (parentCard) {
        const hasSelectedChip = parentCard.querySelectorAll('.skill-chip.selected').length > 0;
        parentCard.classList.toggle('active-card', hasSelectedChip);
      }
    });
  });

  // Keep active card highlight subtle when focusing inside a card
  skillCards.forEach((card) => {
    card.addEventListener('focusin', () => {
      card.classList.add('active-card');
    });

    card.addEventListener('focusout', (event) => {
      if (!card.contains(event.relatedTarget) && card.querySelectorAll('.skill-chip.selected').length === 0) {
        card.classList.remove('active-card');
      }
    });
  });
});