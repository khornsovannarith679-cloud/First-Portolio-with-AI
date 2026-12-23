/* ==========================================
   NEON 2030 — JavaScript Engine
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* 1. Dynamic Year */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* 2. Mobile Menu Toggle */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');

  if (menuToggle && mobileMenu && menuIcon) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen);
      menuIcon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuIcon.className = 'fa-solid fa-bars';
      });
    });
  }

  /* 3. Scroll Reveal Animation */
  const reveals = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');

        // Trigger skill bar animations inside revealed element
        const meters = entry.target.querySelectorAll('.ability-meter-fill');
        meters.forEach(meter => {
          const level = meter.getAttribute('data-level');
          if (level) meter.style.width = level;
        });

        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach(el => revealObserver.observe(el));

  /* 4. Header Scroll Effect */
  const header = document.getElementById('header');
  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('bg-[#08070d]/95', 'shadow-[0_0_20px_rgba(255,0,127,0.1)]');
    } else {
      header.classList.remove('bg-[#08070d]/95', 'shadow-[0_0_20px_rgba(255,0,127,0.1)]');
    }
    lastScrollY = window.scrollY;
  });

  /* 5. Contact Form Feedback */
  const contactForm = document.getElementById('contact-form');
  const statusMsg = document.getElementById('form-status-msg');

  if (contactForm && statusMsg) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalHtml = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = `TRANSMITTING... <i class="fa-solid fa-spinner animate-spin"></i>`;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHtml;
        statusMsg.classList.remove('hidden');
        contactForm.reset();

        setTimeout(() => {
          statusMsg.classList.add('hidden');
        }, 5000);
      }, 1500);
    });
  }

  /* 6. Smooth scroll for anchor links */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
