/* =========================================================
   GHIYATH ABDUL RAZZAQ — PORTFOLIO INTERACTIONS
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     0. PROJECT DATA
  --------------------------------------------------------- */
  const PROJECTS = [
    {
      id: 'robotic-arm',
      tag: 'Robotics',
      title: 'Robotic Arm Design',
      overview: 'A 5-axis articulated arm designed for light pick-and-place work, modeled fully in SolidWorks with motion studies to validate reach and joint clearance before any part was cut.',
      challenge: 'Keeping joint backlash within tolerance while using off-the-shelf bearings meant redesigning three bracket geometries after the first motion study revealed interference at full extension.',
      tech: ['SolidWorks', 'Motion Study', 'CNC Aluminum', 'GD&T'],
      metrics: [ { value: '5', label: 'Axes' }, { value: '±0.05mm', label: 'Joint Tol.' }, { value: '1.2kg', label: 'Payload' } ],
      icon: 'arm'
    },
    {
      id: 'injection-mold',
      tag: 'Mold Design',
      title: 'Injection Mold Design',
      overview: 'Two-plate injection mold tooling for a consumer enclosure part, including core/cavity design, ejector layout, and draft angle verification for clean part release.',
      challenge: 'The original part design had thin-wall sections prone to sink marks; reworking rib placement and gate location solved fill balance without changing the outer shape.',
      tech: ['SolidWorks Mold Tools', 'Draft Analysis', 'Gate Design', 'DFM Review'],
      metrics: [ { value: '2-plate', label: 'Mold Type' }, { value: '0.5°', label: 'Min. Draft' }, { value: '4', label: 'Cavities' } ],
      icon: 'mold'
    },
    {
      id: 'industrial-gearbox',
      tag: 'Power Transmission',
      title: 'Industrial Gearbox',
      overview: 'A two-stage spur gearbox assembly for a conveyor drive, sized for the target torque and speed reduction with bearing selection backed by load calculations.',
      challenge: 'Fitting the required gear ratio inside the customer\'s housing envelope meant iterating gear module and center-distance combinations until both fit and strength checks passed.',
      tech: ['Gear Design', 'SolidWorks', 'Bearing Selection', 'Load Analysis'],
      metrics: [ { value: '15:1', label: 'Ratio' }, { value: '2-stage', label: 'Layout' }, { value: '450Nm', label: 'Output Torque' } ],
      icon: 'gear'
    },
    {
      id: 'cnc-assembly',
      tag: 'Machine Design',
      title: 'CNC Machine Assembly',
      overview: 'Structural and motion-system design for a small-format CNC router: frame, linear rail layout, and spindle mount, modeled as a full top-level assembly.',
      challenge: 'Frame deflection under cutting load was higher than the spec allowed; adding a gusseted cross-brace cut deflection well under the limit without major weight gain.',
      tech: ['Structural Design', 'Linear Motion', 'Sheet Metal', 'FEA Basics'],
      metrics: [ { value: '<0.1mm', label: 'Deflection' }, { value: '600x600', label: 'Work Area (mm)' }, { value: '38kg', label: 'Frame Mass' } ],
      icon: 'cnc'
    },
    {
      id: 'conveyor-system',
      tag: 'Automation',
      title: 'Automated Conveyor System',
      overview: 'Modular belt conveyor sections with integrated sensor mounts and guarding, designed for quick reconfiguration across different production line layouts.',
      challenge: 'Standardizing bracket geometry across three different belt widths required a parametric model where a single driving dimension updates the full assembly.',
      tech: ['Parametric Modeling', 'Sheet Metal', 'Sensor Integration', 'Safety Guarding'],
      metrics: [ { value: '3', label: 'Belt Widths' }, { value: '1', label: 'Master Sketch' }, { value: '0.8m/s', label: 'Belt Speed' } ],
      icon: 'conveyor'
    },
    {
      id: 'product-prototype',
      tag: 'Product Design',
      title: 'Mechanical Product Prototype',
      overview: 'A consumer hardware enclosure taken from concept sketch through 3D-printed prototype to a manufacturing-ready injection-molded design.',
      challenge: 'Internal component clearances kept shifting as the PCB layout changed; building the enclosure around a parametric component envelope absorbed late changes without a full rebuild.',
      tech: ['Concept Sketching', '3D Printing', 'SolidWorks', 'DFM Review'],
      metrics: [ { value: '6', label: 'Iterations' }, { value: '12mm', label: 'Wall Thickness' }, { value: '92%', label: 'Part Reduction' } ],
      icon: 'product'
    }
  ];

  const ICONS = {
    arm: '<path d="M20 64L20 40L40 40L40 20L60 20" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="64" r="6" stroke="currentColor" stroke-width="3" fill="none"/><circle cx="40" cy="40" r="5" stroke="currentColor" stroke-width="3" fill="none"/><circle cx="60" cy="20" r="6" stroke="currentColor" stroke-width="3" fill="none"/>',
    mold: '<rect x="14" y="18" width="36" height="28" rx="2" stroke="currentColor" stroke-width="3" fill="none"/><rect x="22" y="46" width="20" height="18" rx="2" stroke="currentColor" stroke-width="3" fill="none"/><path d="M20 18V10M44 18V10" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
    gear: '<circle cx="32" cy="32" r="13" stroke="currentColor" stroke-width="3" fill="none"/><circle cx="32" cy="32" r="4" stroke="currentColor" stroke-width="3" fill="none"/><path d="M32 12V19M32 45V52M12 32H19M45 32H52M17.5 17.5L22.5 22.5M41.5 41.5L46.5 46.5M17.5 46.5L22.5 41.5M41.5 22.5L46.5 17.5" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
    cnc: '<rect x="10" y="14" width="44" height="36" rx="2" stroke="currentColor" stroke-width="3" fill="none"/><path d="M32 14V8M20 50V58M44 50V58" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="32" r="6" stroke="currentColor" stroke-width="3" fill="none"/>',
    conveyor: '<rect x="8" y="26" width="48" height="12" rx="6" stroke="currentColor" stroke-width="3" fill="none"/><circle cx="16" cy="32" r="3" fill="currentColor"/><circle cx="32" cy="32" r="3" fill="currentColor"/><circle cx="48" cy="32" r="3" fill="currentColor"/><path d="M14 46L50 46" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
    product: '<rect x="14" y="12" width="36" height="40" rx="6" stroke="currentColor" stroke-width="3" fill="none"/><path d="M22 24H42M22 32H42M22 40H34" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'
  };

  /* ---------------------------------------------------------
     1. LOADING SCREEN
  --------------------------------------------------------- */
  (function loadingScreen() {
    const screen = document.getElementById('loading-screen');
    const fill = document.querySelector('.loader-bar-fill');
    const percentLabel = document.getElementById('loader-percent');
    let progress = 0;

    const tick = () => {
      progress += Math.random() * 18 + 6;
      if (progress >= 100) progress = 100;
      fill.style.width = progress + '%';
      percentLabel.textContent = Math.floor(progress) + '%';
      if (progress < 100) {
        setTimeout(tick, 120);
      } else {
        setTimeout(() => {
          screen.classList.add('is-hidden');
          document.body.style.overflow = '';
        }, 250);
      }
    };
    document.body.style.overflow = 'hidden';
    setTimeout(tick, 200);

    // Safety net in case something stalls
    window.addEventListener('load', () => {
      setTimeout(() => {
        screen.classList.add('is-hidden');
        document.body.style.overflow = '';
      }, 2200);
    });
  })();

  /* ---------------------------------------------------------
     2. CUSTOM CURSOR
  --------------------------------------------------------- */
  (function customCursor() {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring || window.matchMedia('(pointer: coarse)').matches) return;

    let ringX = 0, ringY = 0, mouseX = 0, mouseY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top = mouseY + 'px';
    });

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    };
    animateRing();

    const interactiveSelectors = 'a, button, input, textarea, .project-card, .skill-category, .pillar-card, .service-card';
    document.querySelectorAll(interactiveSelectors).forEach((el) => {
      el.addEventListener('mouseenter', () => ring.classList.add('is-active'));
      el.addEventListener('mouseleave', () => ring.classList.remove('is-active'));
    });

    document.addEventListener('mouseleave', () => { dot.classList.add('is-hidden'); ring.classList.add('is-hidden'); });
    document.addEventListener('mouseenter', () => { dot.classList.remove('is-hidden'); ring.classList.remove('is-hidden'); });
  })();

  /* ---------------------------------------------------------
     3. SCROLL PROGRESS + NAVBAR STATE + BACK TO TOP
  --------------------------------------------------------- */
  (function scrollChrome() {
    const progressBar = document.getElementById('scroll-progress');
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('back-to-top');

    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = pct + '%';

      navbar.classList.toggle('is-scrolled', scrollTop > 40);
      backToTop.classList.toggle('is-visible', scrollTop > 480);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  })();

  /* ---------------------------------------------------------
     4. MOBILE NAV TOGGLE
  --------------------------------------------------------- */
  (function mobileNav() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('nav-toggle');
    const links = document.querySelectorAll('.nav-link, .nav-cta');

    toggle.addEventListener('click', () => {
      const isOpen = navbar.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen);
    });

    links.forEach((link) => link.addEventListener('click', () => {
      navbar.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  })();

  /* ---------------------------------------------------------
     5. BACKGROUND PARTICLES (engineering line-art drifting)
  --------------------------------------------------------- */
  (function particles() {
    const container = document.getElementById('bg-particles');
    const count = window.innerWidth < 760 ? 10 : 22;

    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'bg-particle';
      const size = Math.random() * 50 + 14;
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.setProperty('--drift-x', (Math.random() * 120 - 60) + 'px');
      p.style.animationDuration = (Math.random() * 22 + 18) + 's';
      p.style.animationDelay = (Math.random() * -30) + 's';
      container.appendChild(p);
    }
  })();

  /* ---------------------------------------------------------
     6. HERO TYPING EFFECT
  --------------------------------------------------------- */
  (function typingEffect() {
    const el = document.getElementById('typing-text');
    if (!el) return;
    const phrases = [
      'Mechanical Design Engineer',
      'SolidWorks & AutoCAD Specialist',
      'CAD-to-Manufacturing Workflow',
      'Product Design & Optimization'
    ];
    let phraseIndex = 0, charIndex = 0, deleting = false;

    const type = () => {
      const current = phrases[phraseIndex];
      if (!deleting) {
        charIndex++;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(type, 1800);
          return;
        }
      } else {
        charIndex--;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
      }
      setTimeout(type, deleting ? 35 : 55);
    };
    type();
  })();

  /* ---------------------------------------------------------
     7. SCROLL REVEAL (Intersection Observer)
  --------------------------------------------------------- */
  (function scrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach((el, i) => {
      el.style.transitionDelay = (i % 4) * 0.07 + 's';
      observer.observe(el);
    });
  })();

  /* ---------------------------------------------------------
     8. ANIMATED COUNTERS
  --------------------------------------------------------- */
  (function counters() {
    const counterEls = document.querySelectorAll('[data-count]');

    const animateCounter = (el) => {
      const target = parseFloat(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1400;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        el.textContent = (target % 1 === 0 ? Math.floor(value) : value.toFixed(1)) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    counterEls.forEach((el) => observer.observe(el));
  })();

  /* ---------------------------------------------------------
     9. SKILL BARS
  --------------------------------------------------------- */
  (function skillBars() {
    const bars = document.querySelectorAll('.skill-bar-fill');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const fill = entry.target.getAttribute('data-fill');
          entry.target.style.width = fill + '%';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    bars.forEach((bar) => observer.observe(bar));
  })();

  /* ---------------------------------------------------------
     10. RENDER PROJECT CARDS + MODAL
  --------------------------------------------------------- */
  (function projectsAndModal() {
    const grid = document.getElementById('projects-grid');
    const overlay = document.getElementById('modal-overlay');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');

    grid.innerHTML = PROJECTS.map((p, i) => `
      <article class="project-card reveal" data-id="${p.id}" tabindex="0" role="button" aria-label="View details for ${p.title}">
        <div class="project-media">
          <span class="project-tag">${p.tag}</span>
          <svg viewBox="0 0 64 64" fill="none">${ICONS[p.icon]}</svg>
        </div>
        <div class="project-body">
          <h3 class="project-title">${p.title}</h3>
          <p class="project-overview">${p.overview}</p>
          <div class="project-metrics">
            ${p.metrics.slice(0, 2).map(m => `
              <div class="project-metric">
                <span class="project-metric-value">${m.value}</span>
                <span class="project-metric-label">${m.label}</span>
              </div>`).join('')}
          </div>
          <span class="project-link">View case study
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </div>
      </article>
    `).join('');

    // Re-run reveal + cursor binding for newly injected cards
    const newCards = grid.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    newCards.forEach((el, i) => {
      el.style.transitionDelay = (i % 3) * 0.08 + 's';
      revealObserver.observe(el);
    });

    const openModal = (id) => {
      const p = PROJECTS.find((proj) => proj.id === id);
      if (!p) return;
      modalBody.innerHTML = `
        <span class="modal-tag">${p.tag}</span>
        <h3 class="modal-title">${p.title}</h3>
        <div class="modal-metrics">
          ${p.metrics.map(m => `
            <div>
              <div class="modal-metric-value">${m.value}</div>
              <div class="modal-metric-label">${m.label}</div>
            </div>`).join('')}
        </div>
        <p class="modal-section-label">Overview</p>
        <p class="modal-text">${p.overview}</p>
        <p class="modal-section-label">Engineering Challenge</p>
        <p class="modal-text">${p.challenge}</p>
        <p class="modal-section-label">Tools &amp; Processes</p>
        <div class="modal-chips">${p.tech.map(t => `<span class="modal-chip">${t}</span>`).join('')}</div>
      `;
      overlay.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
      overlay.classList.remove('is-open');
      document.body.style.overflow = '';
    };

    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.project-card');
      if (card) openModal(card.getAttribute('data-id'));
    });
    grid.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('project-card')) {
        e.preventDefault();
        openModal(e.target.getAttribute('data-id'));
      }
    });

    modalClose.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
  })();

  /* ---------------------------------------------------------
     11. MAGNETIC BUTTONS
  --------------------------------------------------------- */
  (function magneticButtons() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    document.querySelectorAll('.btn-primary, .btn-outline').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  })();

  /* ---------------------------------------------------------
     12. CONTACT FORM VALIDATION
  --------------------------------------------------------- */
  (function contactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const fields = {
      name: document.getElementById('field-name'),
      email: document.getElementById('field-email'),
      subject: document.getElementById('field-subject'),
      message: document.getElementById('field-message')
    };
    const errors = {
      name: document.getElementById('error-name'),
      email: document.getElementById('error-email'),
      subject: document.getElementById('error-subject'),
      message: document.getElementById('error-message')
    };
    const submitBtn = document.getElementById('form-submit');
    const successMsg = document.getElementById('form-success');

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const setError = (key, message) => {
      const field = fields[key];
      errors[key].textContent = message;
      field.closest('.form-field').classList.toggle('has-error', Boolean(message));
    };

    const validateField = (key) => {
      const value = fields[key].value.trim();
      if (key === 'name') {
        if (!value) return setError('name', 'Please enter your name.'), false;
        if (value.length < 2) return setError('name', 'Name looks too short.'), false;
      }
      if (key === 'email') {
        if (!value) return setError('email', 'Please enter your email.'), false;
        if (!emailPattern.test(value)) return setError('email', 'Enter a valid email address.'), false;
      }
      if (key === 'subject') {
        if (!value) return setError('subject', 'Please add a short subject.'), false;
      }
      if (key === 'message') {
        if (!value) return setError('message', 'Please write a message.'), false;
        if (value.length < 10) return setError('message', 'Add a little more detail (10+ characters).'), false;
      }
      setError(key, '');
      return true;
    };

    Object.keys(fields).forEach((key) => {
      fields[key].addEventListener('blur', () => validateField(key));
      fields[key].addEventListener('input', () => {
        if (fields[key].closest('.form-field').classList.contains('has-error')) validateField(key);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const results = Object.keys(fields).map(validateField);
      const isValid = results.every(Boolean);
      if (!isValid) return;

      submitBtn.classList.add('is-loading');
      submitBtn.disabled = true;

      // Simulated send — replace with a real endpoint (e.g. fetch to your backend or a form service).
      setTimeout(() => {
        submitBtn.classList.remove('is-loading');
        submitBtn.disabled = false;
        successMsg.classList.add('is-visible');
        form.reset();
        setTimeout(() => successMsg.classList.remove('is-visible'), 5000);
      }, 1100);
    });
  })();

  /* ---------------------------------------------------------
     13. FOOTER YEAR
  --------------------------------------------------------- */
  document.getElementById('footer-year').textContent = new Date().getFullYear();

});