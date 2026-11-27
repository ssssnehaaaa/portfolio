/**
 * Farzana Easmin Sneha — Portfolio Interactive Engine
 * Pure Vanilla JavaScript — High Performance, Zero External Dependencies
 */

function initAll() {
  initThemeToggle();
  initMobileMenu();
  initCopyEmail();
  initTerminalSimulator();
  initProjectFilters();
  initCertModal();
  initContactForm();
  initScrollSpy();
  initScrollReveal();
  initSpotlightCards();
  initDynamicYear();
  initSmoothAnchors();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAll);
} else {
  initAll();
}

/* ==========================================================================
   1. THEME TOGGLE (Dark / Light Mode)
   ========================================================================== */
function initThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;

  const savedTheme = localStorage.getItem('sneha-theme') || 
    (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

  setTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = html.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
      showToast(`Switched to ${newTheme === 'dark' ? 'Dark' : 'Light'} theme`);
    });
  }

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('sneha-theme', theme);
  }
}

/* ==========================================================================
   2. MOBILE DRAWER NAVIGATION
   ========================================================================== */
function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!mobileMenuBtn || !mobileDrawer) return;

  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    mobileMenuBtn.classList.toggle('active', isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', isOpen);
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      mobileMenuBtn.classList.remove('active');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (e) => {
    if (!mobileDrawer.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      mobileDrawer.classList.remove('open');
      mobileMenuBtn.classList.remove('active');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ==========================================================================
   3. ONE-CLICK EMAIL COPY & TOAST
   ========================================================================== */
function initCopyEmail() {
  const copyButtons = document.querySelectorAll('.copy-email-btn');

  copyButtons.forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const email = btn.getAttribute('data-email') || 'farzanasneha161@gmail.com';

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const tempInput = document.createElement('textarea');
          tempInput.value = email;
          tempInput.style.position = 'fixed';
          tempInput.style.opacity = '0';
          document.body.appendChild(tempInput);
          tempInput.focus();
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }
        showToast(`Copied to clipboard: ${email}`);
      } catch (err) {
        showToast(`Email: ${email}`);
      }
    });
  });
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');
  if (!toast || !toastMessage) return;

  toastMessage.textContent = message;
  toast.classList.add('show');

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

/* ==========================================================================
   4. INTERACTIVE C COMPILER TERMINAL SIMULATOR
   ========================================================================== */
function initTerminalSimulator() {
  const runBtn = document.getElementById('runCodeBtn');
  const consoleOutput = document.getElementById('consoleOutput');
  const consoleStatus = document.getElementById('consoleStatus');

  if (!runBtn || !consoleOutput) return;

  let isRunning = false;

  runBtn.addEventListener('click', () => {
    if (isRunning) return;
    isRunning = true;

    runBtn.style.opacity = '0.7';
    runBtn.querySelector('span').textContent = 'Compiling...';
    consoleStatus.textContent = 'Compiling...';
    consoleStatus.style.color = 'var(--accent-gold)';

    consoleOutput.innerHTML = `
      <div class="console-line prompt"><span class="cmd-symbol">$</span> gcc -O2 -Wall portfolio.c -o portfolio &amp;&amp; ./portfolio</div>
      <div class="console-line highlight" id="buildProgress">[1/2] Linking objects &amp; compiling target...</div>
    `;

    setTimeout(() => {
      const buildProgress = document.getElementById('buildProgress');
      if (buildProgress) {
        buildProgress.textContent = '[✓] Built binary `portfolio` with 0 warnings (0.016s)';
        buildProgress.style.color = '#38bdf8';
      }

      const lines = [
        { text: 'Engineer: Farzana Easmin Sneha', class: '' },
        { text: 'Campus: Daffodil International University (DIU)', class: '' },
        { text: 'Major: BSc in Computer Science &amp; Engineering', class: '' },
        { text: 'Expected Graduation: April 2027', class: '' },
        { text: 'Focus: AI Engineering, C/C++, Systems, Web', class: '' },
        { text: '<span class="cmd-symbol">$</span> <span class="cursor">_</span>', class: 'prompt' }
      ];

      let delay = 140;
      lines.forEach((item, index) => {
        setTimeout(() => {
          const div = document.createElement('div');
          div.className = `console-line console-pop ${item.class}`;
          div.innerHTML = item.text;
          consoleOutput.appendChild(div);

          if (index === lines.length - 1) {
            consoleStatus.textContent = 'Exit code: 0';
            consoleStatus.style.color = 'var(--accent-primary)';
            runBtn.style.opacity = '1';
            runBtn.querySelector('span').textContent = 'Re-Run';
            isRunning = false;
          }
        }, delay);
        delay += 160;
      });
    }, 400);
  });
}

/* ==========================================================================
   5. PROJECT CATEGORY FILTERS
   ========================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (!filterBtns.length || !projectCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ==========================================================================
   6. CERTIFICATE PREVIEW MODAL
   ========================================================================== */
function initCertModal() {
  const certModal = document.getElementById('certModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const certCards = document.querySelectorAll('.cert-card');

  const modalTitle = document.getElementById('modalCertTitle');
  const modalDesc = document.getElementById('modalCertDesc');
  const modalIssuer = document.getElementById('modalCertIssuer');
  const modalDate = document.getElementById('modalCertDate');
  const modalImg = document.getElementById('modalCertImg');

  if (!certModal) return;

  certCards.forEach(card => {
    const trigger = card.querySelector('.btn-cert-view');
    const thumb = card.querySelector('.cert-thumb-box');

    const handleOpen = () => {
      const title = card.getAttribute('data-title') || 'Certificate of Achievement';
      const desc = card.getAttribute('data-desc') || 'Verified participation.';
      const issuer = card.getAttribute('data-issuer') || 'Accrediting Organization';
      const date = card.getAttribute('data-date') || '2025';
      const img = card.getAttribute('data-img') || '';

      if (modalTitle) modalTitle.textContent = title;
      if (modalDesc) modalDesc.textContent = desc;
      if (modalIssuer) modalIssuer.textContent = issuer;
      if (modalDate) modalDate.textContent = `Issued: ${date}`;
      if (modalImg && img) modalImg.src = img;

      openModal();
    };

    if (trigger) trigger.addEventListener('click', handleOpen);
    if (thumb) thumb.addEventListener('click', handleOpen);
  });

  function openModal() {
    certModal.classList.add('open');
    certModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    certModal.classList.remove('open');
    certModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);

  certModal.addEventListener('click', (e) => {
    if (e.target === certModal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && certModal.classList.contains('open')) {
      closeModal();
    }
  });
}

/* ==========================================================================
   7. SCROLL REVEAL & PROGRESS BAR ANIMATIONS
   ========================================================================== */
function initScrollReveal() {
  // Animate progress bars
  const fills = document.querySelectorAll('.progress-fill');
  fills.forEach(fill => {
    const targetWidth = fill.getAttribute('data-width') || '85%';
    fill.style.width = targetWidth;
  });

  // Enable smooth progressive reveal without ever hiding content
  document.body.classList.add('js-reveal-active');
  const scrollElements = document.querySelectorAll('.reveal-on-scroll');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '40px 0px 0px 0px' });

    scrollElements.forEach(el => observer.observe(el));
  } else {
    scrollElements.forEach(el => el.classList.add('is-visible'));
  }
}

/* ==========================================================================
   8. CARD SPOTLIGHT MOUSE-FOLLOW (Bespoke Interactive Micro-Interaction)
   ========================================================================== */
function initSpotlightCards() {
  const cards = document.querySelectorAll('.spotlight-card');
  if (!cards.length) return;

  // Only run mouse spotlight on non-touch devices
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    });
  }
}

/* ==========================================================================
   9. CONTACT FORM
   ========================================================================== */
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('userName')?.value || '';
    const email = document.getElementById('userEmail')?.value || '';
    const subject = document.getElementById('userSubject')?.value || 'AI Engineer Internship / Collaboration';
    const message = document.getElementById('userMessage')?.value || '';

    const bodyContent = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    const mailtoUrl = `mailto:farzanasneha161@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyContent)}`;

    window.location.href = mailtoUrl;
    showToast('Opening your email client to send message...');
    contactForm.reset();
  });
}

/* ==========================================================================
   10. SCROLL SPY
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');

  if (!sections.length || !navLinks.length) return;

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   11. DYNAMIC YEAR
   ========================================================================== */
function initDynamicYear() {
  const yearElement = document.getElementById('currentYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

/* ==========================================================================
   12. SILKY SMOOTH ANCHOR SCROLLING
   ========================================================================== */
function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      if (targetId === '#top') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerHeight = 74;
        const targetTop = targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        window.scrollTo({ top: targetTop, behavior: 'smooth' });

        // Close mobile drawer if open
        const mobileDrawer = document.getElementById('mobileDrawer');
        const mobileBtn = document.getElementById('mobileMenuBtn');
        if (mobileDrawer && mobileDrawer.classList.contains('active')) {
          mobileDrawer.classList.remove('active');
          if (mobileBtn) {
            mobileBtn.classList.remove('active');
            mobileBtn.setAttribute('aria-expanded', 'false');
          }
        }
      }
    });
  });
}
