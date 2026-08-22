/**
 * Main Application Logic for Hashmi Patan's Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Typewriter Animation ---
  const typewriterElement = document.getElementById('typewriter');
  const roles = [
    'Aspiring Software Engineer',
    'M.Tech Scholar in CSE @ VFSTR',
    'Full Stack Web Developer (MERN & Angular)',
    'Deep Learning & AI Researcher',
    'B.Tech CSE Graduate (82.5%)'
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    if (!typewriterElement) return;
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at full word
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 400;
    }

    setTimeout(typeEffect, typingSpeed);
  }
  typeEffect();

  // --- 2. Sticky Navbar & Scrollspy ---
  const header = document.querySelector('.site-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const sections = document.querySelectorAll('section[id]');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Header background change
    if (scrollY > 50) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }

    // Back to top button
    if (scrollY > 400) {
      backToTopBtn?.classList.add('visible');
    } else {
      backToTopBtn?.classList.remove('visible');
    }

    // Scrollspy active state
    sections.forEach((section) => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
        mobileNavLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // --- 3. Mobile Navigation Drawer ---
  const navToggle = document.getElementById('nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
      const icon = navToggle.querySelector('i');
      if (icon) {
        icon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
      }
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        const icon = navToggle.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }

  // --- 4. Mouse Spotlight Effect ---
  const spotlight = document.querySelector('.cursor-spotlight');
  if (spotlight && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      spotlight.style.left = `${e.clientX}px`;
      spotlight.style.top = `${e.clientY}px`;
    });
  }

  // --- 5. Interactive Code Window Tabs in Hero ---
  const codeTabs = document.querySelectorAll('.code-tab-btn');
  const codeBlocks = {
    profile: `<span class="code-keyword">const</span> <span class="code-var">candidate</span> = {
  <span class="code-key">name</span>: <span class="code-string">"Hashmi Patan"</span>,
  <span class="code-key">currentDegree</span>: <span class="code-string">"M.Tech CSE @ Vignan's Univ (Pursuing)"</span>,
  <span class="code-key">bachelors</span>: <span class="code-string">"B.Tech CSE @ NEC (82.5%)"</span>,
  <span class="code-key">specialization</span>: <span class="code-string">"Full Stack Web & Deep Learning"</span>,
  <span class="code-key">status</span>: <span class="code-string">"Open to Opportunities"</span>
};`,
    tech: `<span class="code-keyword">const</span> <span class="code-var">techStack</span> = {
  <span class="code-key">languages</span>: [<span class="code-string">"Python"</span>, <span class="code-string">"JavaScript"</span>, <span class="code-string">"SQL"</span>],
  <span class="code-key">webFrameworks</span>: [<span class="code-string">"React.js"</span>, <span class="code-string">"Angular"</span>, <span class="code-string">"Node.js"</span>],
  <span class="code-key">deepLearning</span>: [<span class="code-string">"CNN"</span>, <span class="code-string">"LSTM"</span>, <span class="code-string">"GRU"</span>, <span class="code-string">"BiLSTM"</span>],
  <span class="code-key">database</span>: [<span class="code-string">"MongoDB"</span>, <span class="code-string">"SQL"</span>]
};`,
    research: `<span class="code-keyword">const</span> <span class="code-var">researchPublication</span> = {
  <span class="code-key">conference</span>: <span class="code-string">"IEEE ICIH 2025"</span>,
  <span class="code-key">paper</span>: <span class="code-string">"Automated Malaria Identification"</span>,
  <span class="code-key">model</span>: <span class="code-string">"Hybrid CNN-LSTM/GRU/BiLSTM"</span>,
  <span class="code-key">domain</span>: <span class="code-string">"Microscopic Blood Smear AI"</span>
};`
  };

  const heroCodeContent = document.getElementById('hero-code-block');
  codeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      codeTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const tabKey = tab.getAttribute('data-tab');
      if (heroCodeContent && codeBlocks[tabKey]) {
        heroCodeContent.innerHTML = codeBlocks[tabKey];
      }
    });
  });

  // --- 6. Skills Category Filter ---
  const skillFilters = document.querySelectorAll('.skill-filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  skillFilters.forEach((btn) => {
    btn.addEventListener('click', () => {
      skillFilters.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      skillCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter || category.includes(filter)) {
          card.style.display = 'flex';
          setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 20);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => { card.style.display = 'none'; }, 200);
        }
      });
    });
  });

  // --- 7. Projects Category Filter ---
  const projectFilters = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-filter-item');

  projectFilters.forEach((btn) => {
    btn.addEventListener('click', () => {
      projectFilters.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter || category.includes(filter)) {
          card.style.display = '';
          setTimeout(() => { card.style.opacity = '1'; }, 20);
        } else {
          card.style.opacity = '0';
          setTimeout(() => { card.style.display = 'none'; }, 200);
        }
      });
    });
  });

  // --- 8. Project Detail Modal Data & Interactions ---
  const projectDetails = {
    malaria: {
      title: 'Automated Malaria Identification Using a Hybrid CNN–RNN Model',
      tag: '🏆 IEEE ICIH 2025 International Conference Paper',
      img: 'assets/images/projects/malaria_research.svg',
      overview: 'An advanced deep learning framework designed to automate the rapid and accurate detection of malaria parasites from microscopic blood smear image samples.',
      features: [
        'Designed and implemented a hybrid deep learning architecture combining deep Convolutional Neural Networks (CNN) for spatial feature extraction with recurrent networks (LSTM, GRU, BiLSTM) for sequence modeling.',
        'Applied image preprocessing pipelines including normalization, microscopic cell extraction, and comprehensive data augmentation.',
        'Conducted hyperparameter tuning and optimization to achieve high classification accuracy on benchmark medical datasets.',
        'Selected and presented at the prestigious IEEE ICIH 2025 International Conference.'
      ],
      stack: ['Python', 'Deep Learning', 'CNN', 'LSTM / GRU / BiLSTM', 'Computer Vision', 'Data Augmentation'],
      github: 'https://github.com/22471A05B6'
    },
    noteit: {
      title: 'NoteIt – Full-Stack MERN Notes Management Application',
      tag: 'Full Stack Web Engineering',
      img: 'assets/images/projects/noteit_mern.svg',
      overview: 'A robust and secure full-stack notes management platform built using the MERN stack (MongoDB, Express.js, React.js, Node.js).',
      features: [
        'Implemented secure user authentication and authorization using JSON Web Tokens (JWT) and Bcrypt encryption.',
        'Full CRUD operations for organizing, pinning, and updating personal notes with rich categorization.',
        'Instant real-time search and filter system for high-speed keyword retrieval across large note collections.',
        'Responsive, modern UI engineered with modular React component architecture.'
      ],
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT Auth'],
      github: 'https://github.com/22471A05B6'
    },
    grandescape: {
      title: 'GrandEscape – Tourism Information and Booking Web Portal',
      tag: 'Infosys Springboard Virtual Internship 6.0 Project',
      img: 'assets/images/projects/grandescape_tourism.svg',
      overview: 'A responsive tourism web application engineered during an intensive 8-week virtual internship at Infosys Springboard.',
      features: [
        'Designed and developed a multi-page responsive web portal using Angular component-based architecture.',
        'Implemented dynamic destination exploration with interactive category browsing, search, and filtering.',
        'Engineered an interactive booking engine with rigorous client-side form validation and error handling.',
        'Utilized Angular routing and browser local storage for seamless client state management and persistence.'
      ],
      stack: ['Angular', 'TypeScript', 'HTML5 / CSS3', 'Component Routing', 'LocalStorage', 'Form Validation'],
      github: 'https://github.com/22471A05B6'
    }
  };

  const projectModal = document.getElementById('project-modal');
  const projectModalBody = document.getElementById('project-modal-body');
  const openProjectButtons = document.querySelectorAll('.open-project-modal');

  openProjectButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projId = btn.getAttribute('data-project');
      const data = projectDetails[projId];
      if (!data || !projectModalBody) return;

      projectModalBody.innerHTML = `
        <div style="margin-bottom:20px; border-radius:12px; overflow:hidden; border:1px solid rgba(255,255,255,0.1);">
          <img src="${data.img}" alt="${data.title}" style="width:100%; height:auto; display:block;" />
        </div>
        <div style="margin-bottom:14px;">
          <span style="font-size:0.8rem; font-weight:700; color:#38bdf8; background:rgba(6,182,212,0.12); padding:4px 12px; border-radius:999px; border:1px solid rgba(6,182,212,0.3);">
            ${data.tag}
          </span>
        </div>
        <h2 style="font-size:1.5rem; margin-bottom:12px; color:#ffffff;">${data.title}</h2>
        <p style="font-size:0.95rem; color:#94a3b8; line-height:1.7; margin-bottom:20px;">${data.overview}</p>
        
        <h3 style="font-size:1.1rem; color:#f8fafc; margin-bottom:12px;">Key Engineering Highlights:</h3>
        <ul style="display:flex; flex-direction:column; gap:10px; margin-bottom:24px;">
          ${data.features.map(f => `
            <li style="font-size:0.9rem; color:#cbd5e1; display:flex; align-items:flex-start; gap:10px;">
              <i class="fa-solid fa-circle-check" style="color:#10b981; margin-top:4px;"></i>
              <span>${f}</span>
            </li>
          `).join('')}
        </ul>

        <h3 style="font-size:1.1rem; color:#f8fafc; margin-bottom:12px;">Technologies Used:</h3>
        <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:28px;">
          ${data.stack.map(s => `
            <span style="font-family:'JetBrains Mono', monospace; font-size:0.8rem; padding:4px 10px; background:rgba(99,102,241,0.15); border:1px solid rgba(99,102,241,0.3); border-radius:6px; color:#c7d2fe;">
              ${s}
            </span>
          `).join('')}
        </div>

        <div style="display:flex; gap:14px; flex-wrap:wrap; border-top:1px solid rgba(255,255,255,0.08); padding-top:20px;">
          <a href="${data.github}" target="_blank" class="btn btn-primary btn-sm">
            <i class="fa-brands fa-github"></i> View GitHub Repository
          </a>
          <button class="btn btn-secondary btn-sm close-modal-action">Close Details</button>
        </div>
      `;

      projectModal?.classList.add('active');
    });
  });

  // --- 9. Modal Closing Logic ---
  const allModals = document.querySelectorAll('.modal-overlay');
  allModals.forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('.modal-close-btn') || e.target.closest('.close-modal-action')) {
        modal.classList.remove('active');
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      allModals.forEach((modal) => modal.classList.remove('active'));
    }
  });

  // Resume Modal Openers
  const openResumeButtons = document.querySelectorAll('.open-resume-modal');
  const resumeModal = document.getElementById('resume-modal');
  openResumeButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      resumeModal?.classList.add('active');
    });
  });

  // --- 10. Copy-to-Clipboard Buttons ---
  const copyButtons = document.querySelectorAll('.copy-btn');
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Copied "${textToCopy}" to clipboard!`, 'success');
          const originalText = btn.innerHTML;
          btn.innerHTML = '<i class="fa-solid fa-check" style="color:#10b981"></i> Copied!';
          setTimeout(() => {
            btn.innerHTML = originalText;
          }, 2000);
        });
      }
    });
  });

  // --- 11. Toast Notification System ---
  function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const iconClass = type === 'success' ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-info';
    toast.innerHTML = `<i class="${iconClass}"></i> <span>${message}</span>`;

    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  // --- 12. Contact Form Client-side Handling ---
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const subjectInput = document.getElementById('contact-subject');
      const messageInput = document.getElementById('contact-message');

      // Validate Name
      if (!nameInput.value.trim()) {
        setError(nameInput, 'Please enter your name');
        isValid = false;
      } else {
        clearError(nameInput);
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
        setError(emailInput, 'Please enter a valid email address');
        isValid = false;
      } else {
        clearError(emailInput);
      }

      // Validate Subject
      if (!subjectInput.value.trim()) {
        setError(subjectInput, 'Please enter a subject');
        isValid = false;
      } else {
        clearError(subjectInput);
      }

      // Validate Message
      if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
        setError(messageInput, 'Message should be at least 10 characters long');
        isValid = false;
      } else {
        clearError(messageInput);
      }

      if (!isValid) return;

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalContent = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Preparing Email...';

      // Launch Mailto
      const mailtoSubject = encodeURIComponent(`[Portfolio Contact] ${subjectInput.value.trim()}`);
      const mailtoBody = encodeURIComponent(`Hello Hashmi,\n\nName: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}\n\nMessage:\n${messageInput.value.trim()}`);
      const mailtoUrl = `mailto:patanhashmi20@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

      setTimeout(() => {
        window.location.href = mailtoUrl;
        showToast('Opened your default email app with pre-filled message!', 'success');
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalContent;
        contactForm.reset();
      }, 800);
    });

    function setError(input, message) {
      const group = input.closest('.form-group');
      if (group) {
        group.classList.add('has-error');
        const errSpan = group.querySelector('.form-error-msg');
        if (errSpan) errSpan.textContent = message;
      }
    }

    function clearError(input) {
      const group = input.closest('.form-group');
      if (group) {
        group.classList.remove('has-error');
      }
    }
  }

  // --- 13. Scroll Reveal Animation ---
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('active'));
  }
});
