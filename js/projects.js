document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const projectCards = document.querySelectorAll('.project-card');
  const exploreButtons = document.querySelectorAll('.explore-btn');
  const statusBar = document.getElementById('categoryStatusBar');

  const projectModal = document.getElementById('projectModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const modalProjectList = document.getElementById('modalProjectList');

  // ========================================================
  // DITO KA MAG-I-INPUT NG MGA PROYEKTO MO
  // Kopyahin lang ang isang { ... } block para magdagdag.
  // ========================================================
  const projectsData = {
    uiux: {
      title: 'UI/UX Design',
      subtitle: 'Wireframes, Interface, and Visual Materials.',
      items: [
        {
          title: 'Portfolio Website Wireframe & UI',
          description: 'Interactive layout and dark-mode interface design crafted in Figma.',
          tags: ['Figma', 'Wireframe', 'UI Design'],
          link: '#' // Palitan ng Figma link o Google Drive link mo
        },
        {
          title: 'Publication Materials (Pubmats)',
          description: 'Graphic posters and social media materials designed for clarity.',
          tags: ['Canva', 'Visual Materials'],
          link: '#' // Palitan ng Drive/Portfolio link mo
        }
      ]
    },
    systems: {
      title: 'System Projects',
      subtitle: 'Capstone and Web Systems.',
      items: [
        {
          title: 'Capstone Budget & Requirements Monitoring System',
          description: 'Cross-platform monitoring system with public portal for SK Federation.',
          tags: ['Capstone', 'Web System', 'Database'],
          link: '#' // Palitan ng GitHub o live link mo
        },
        {
          title: 'San Vicente Integrated High School Info Portal',
          description: 'Web-based public information portal for school offerings, facilities, and contacts.',
          tags: ['Web System', 'HTML/CSS/JS'],
          link: '#'
        }
      ]
    },
    writing: {
      title: 'Technical Writing',
      subtitle: 'IMRAD, Manuals, Proposal, and Capstone Manuscript.',
      items: [
        {
          title: 'Capstone Manuscript (Chapters 1–5)',
          description: 'Complete academic research documentation following institutional format.',
          tags: ['Capstone Manuscript', 'IMRAD'],
          link: '#' // Palitan ng PDF o Google Drive link mo
        },
        {
          title: 'System User Manual & Proposal',
          description: 'Step-by-step user guides and project proposal documentation.',
          tags: ['Manuals', 'Proposal'],
          link: '#'
        }
      ]
    }
  };

  // Mobile Menu Toggle
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      navMenu.classList.toggle('open');
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => navMenu.classList.remove('open'));
    });

    document.addEventListener('click', (event) => {
      if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
        navMenu.classList.remove('open');
      }
    });
  }

  function openModal(categoryKey) {
    const data = projectsData[categoryKey];
    if (!data || !projectModal) return;

    modalTitle.textContent = data.title;
    modalSubtitle.textContent = data.subtitle;
    modalProjectList.innerHTML = '';

    data.items.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'modal-item';

      const tagsHtml = item.tags
        .map((tag) => `<span class="modal-tag">${tag}</span>`)
        .join('');

      const linkHtml =
        item.link && item.link !== '#'
          ? `<a href="${item.link}" target="_blank" rel="noopener noreferrer" class="modal-link">View Project <i class="fa-solid fa-arrow-up-right-from-square"></i></a>`
          : `<span class="modal-link" style="opacity:0.65;">Add link in projects.js</span>`;

      card.innerHTML = `
        <div>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </div>
        <div class="modal-tags">${tagsHtml}</div>
        ${linkHtml}
      `;

      modalProjectList.appendChild(card);
    });

    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    if (!projectModal) return;
    projectModal.classList.remove('open');
    projectModal.setAttribute('aria-hidden', 'true');
  }

  exploreButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const targetCategory = button.getAttribute('data-target');

      projectCards.forEach((card) => {
        card.classList.toggle('selected-card', card.getAttribute('data-category') === targetCategory);
      });

      if (statusBar && projectsData[targetCategory]) {
        statusBar.textContent = `${projectsData[targetCategory].title}: ${projectsData[targetCategory].subtitle}`;
      }

      openModal(targetCategory);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
  });
});