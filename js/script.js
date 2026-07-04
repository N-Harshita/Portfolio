/**
 * N Harshita Portfolio — Main JavaScript
 * Theme, animations, navigation, particles, EmailJS, and interactions
 */

(function () {
  'use strict';

  /* =========================================================================
     Configuration
     ========================================================================= */

  const TYPING_TITLES = [
    'Python Developer',
    'Full Stack Developer',
    'Data Analytics Enthusiast',
    'Aspiring Software Engineer'
  ];

  /** Replace with your EmailJS credentials from https://www.emailjs.com/ */
  const EMAILJS_CONFIG = {
    publicKey: 'YOUR_PUBLIC_KEY',
    serviceId: 'YOUR_SERVICE_ID',
    templateId: 'YOUR_TEMPLATE_ID'
  };

  const TYPING_SPEED = 80;
  const DELETING_SPEED = 45;
  const PAUSE_DURATION = 2000;

  /* =========================================================================
     DOM References
     ========================================================================= */

  const DOM = {
    html: document.documentElement,
    body: document.body,
    loader: document.getElementById('loader'),
    pageTransition: document.getElementById('page-transition'),
    scrollProgressBar: document.getElementById('scroll-progress-bar'),
    navbar: document.getElementById('navbar'),
    navLinks: document.querySelectorAll('.nav-link[data-section]'),
    themeToggle: document.getElementById('theme-toggle'),
    themeIcon: document.getElementById('theme-icon'),
    typingText: document.getElementById('typing-text'),
    backToTop: document.getElementById('back-to-top'),
    contactForm: document.getElementById('contact-form'),
    formSubmit: document.getElementById('form-submit'),
    formStatus: document.getElementById('form-status'),
    statNumbers: document.querySelectorAll('.stat-number[data-count]'),
    skillProgressBars: document.querySelectorAll('.skill-progress')
  };

  /* =========================================================================
     Utilities
     ========================================================================= */

  function debounce(fn, delay) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function getScrollPercent() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    return docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
  }

  /* =========================================================================
     Loading Screen & Page Transition
     ========================================================================= */

  function initLoader() {
    DOM.body.classList.add('loading');

    window.addEventListener('load', () => {
      setTimeout(() => {
        DOM.loader.classList.add('hidden');
        DOM.body.classList.remove('loading');
        triggerPageReveal();
      }, 800);
    });
  }

  function triggerPageReveal() {
    if (prefersReducedMotion()) return;
    DOM.pageTransition.classList.add('active');
    setTimeout(() => DOM.pageTransition.classList.remove('active'), 600);
  }

  /* =========================================================================
     Theme Toggle
     ========================================================================= */

  function initTheme() {
    const saved = localStorage.getItem('portfolio-theme');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(saved || (systemDark ? 'dark' : 'light'));

    DOM.themeToggle.addEventListener('click', () => {
      const current = DOM.html.getAttribute('data-theme');
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  function setTheme(theme) {
    DOM.html.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    if (DOM.themeIcon) {
      DOM.themeIcon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
    }
    updateParticlesTheme(theme);
  }

  /* =========================================================================
     Scroll Progress & Navigation
     ========================================================================= */

  function initScrollProgress() {
    const update = debounce(() => {
      const percent = getScrollPercent();
      DOM.scrollProgressBar.style.width = `${percent}%`;
      DOM.scrollProgressBar.parentElement.setAttribute('aria-valuenow', Math.round(percent));
    }, 10);

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function initNavigation() {
    const sections = document.querySelectorAll('section[id]');

    const handleScroll = debounce(() => {
      const scrollY = window.scrollY;
      DOM.navbar.classList.toggle('scrolled', scrollY > 50);
      DOM.backToTop.classList.toggle('visible', scrollY > 400);

      let current = 'home';
      sections.forEach((section) => {
        const top = section.offsetTop - 100;
        if (scrollY >= top && scrollY < top + section.offsetHeight) {
          current = section.getAttribute('id');
        }
      });

      DOM.navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('data-section') === current);
      });
    }, 10);

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  /* =========================================================================
     Smooth Scrolling
     ========================================================================= */

  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (!target) return;

        e.preventDefault();

        const navCollapse = document.getElementById('navMenu');
        if (navCollapse?.classList.contains('show')) {
          bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
        }

        target.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function initBackToTop() {
    DOM.backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* =========================================================================
     Typing Animation
     ========================================================================= */

  function initTypingEffect() {
    if (!DOM.typingText) return;

    if (prefersReducedMotion()) {
      DOM.typingText.textContent = TYPING_TITLES[0];
      return;
    }

    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const current = TYPING_TITLES[titleIndex];

      if (isDeleting) {
        DOM.typingText.textContent = current.substring(0, charIndex - 1);
        charIndex--;
      } else {
        DOM.typingText.textContent = current.substring(0, charIndex + 1);
        charIndex++;
      }

      let delay = isDeleting ? DELETING_SPEED : TYPING_SPEED;

      if (!isDeleting && charIndex === current.length) {
        delay = PAUSE_DURATION;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % TYPING_TITLES.length;
        delay = 400;
      }

      setTimeout(type, delay);
    }

    type();
  }

  /* =========================================================================
     Counter Animation
     ========================================================================= */

  function initCounters() {
    if (prefersReducedMotion()) {
      DOM.statNumbers.forEach((el) => { el.textContent = el.getAttribute('data-count'); });
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        const target = parseFloat(el.getAttribute('data-count'));
        const isDecimal = el.hasAttribute('data-decimal');
        const duration = 2000;
        const start = performance.now();

        function animate(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = target * eased;

          el.textContent = isDecimal ? value.toFixed(1) : Math.floor(value);

          if (progress < 1) requestAnimationFrame(animate);
          else el.textContent = isDecimal ? target.toFixed(1) : String(target);
        }

        requestAnimationFrame(animate);
        observer.unobserve(el);
      });
    }, { threshold: 0.5 });

    DOM.statNumbers.forEach((el) => observer.observe(el));
  }

  /* =========================================================================
     Skill Progress Bars
     ========================================================================= */

  function initSkillBars() {
    if (prefersReducedMotion()) {
      DOM.skillProgressBars.forEach((bar) => {
        bar.style.width = `${bar.getAttribute('data-progress')}%`;
      });
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const bar = entry.target;
        bar.style.width = `${bar.getAttribute('data-progress')}%`;
        observer.unobserve(bar);
      });
    }, { threshold: 0.3 });

    DOM.skillProgressBars.forEach((bar) => observer.observe(bar));
  }

  /* =========================================================================
     Particle.js
     ========================================================================= */

  let particlesInitialized = false;

  function initParticles() {
    if (typeof particlesJS === 'undefined' || prefersReducedMotion()) return;

    const theme = DOM.html.getAttribute('data-theme');
    const particleColor = theme === 'dark' ? '#6366F1' : '#4F46E5';
    const lineColor = theme === 'dark' ? '#8B5CF6' : '#06B6D4';

    particlesJS('particles-js', {
      particles: {
        number: { value: 60, density: { enable: true, value_area: 800 } },
        color: { value: particleColor },
        shape: { type: 'circle' },
        opacity: { value: 0.4, random: true },
        size: { value: 3, random: true },
        line_linked: { enable: true, distance: 150, color: lineColor, opacity: 0.25, width: 1 },
        move: { enable: true, speed: 1.5, direction: 'none', random: true, out_mode: 'out' }
      },
      interactivity: {
        detect_on: 'canvas',
        events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: true, mode: 'push' }, resize: true },
        modes: { grab: { distance: 140, line_linked: { opacity: 0.5 } }, push: { particles_nb: 3 } }
      },
      retina_detect: true
    });

    particlesInitialized = true;
  }

  function updateParticlesTheme(theme) {
    if (!particlesInitialized || typeof pJSDom === 'undefined') return;
    const p = pJSDom[0]?.pJS;
    if (!p) return;
    p.particles.color.value = theme === 'dark' ? '#6366F1' : '#4F46E5';
    p.particles.line_linked.color = theme === 'dark' ? '#8B5CF6' : '#06B6D4';
    p.fn.particlesRefresh();
  }

  /* =========================================================================
     AOS
     ========================================================================= */

  function initAOS() {
    if (typeof AOS === 'undefined') return;
    AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 80, disable: prefersReducedMotion() });
  }

  /* =========================================================================
     EmailJS Contact Form
     ========================================================================= */

  function initContactForm() {
    if (!DOM.contactForm) return;

    const isConfigured = EMAILJS_CONFIG.publicKey !== 'YOUR_PUBLIC_KEY';
    if (isConfigured && typeof emailjs !== 'undefined') emailjs.init(EMAILJS_CONFIG.publicKey);

    DOM.contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!DOM.contactForm.checkValidity()) return;

      const submitText = DOM.formSubmit.querySelector('.submit-text');
      const submitLoading = DOM.formSubmit.querySelector('.submit-loading');

      submitText.classList.add('d-none');
      submitLoading.classList.remove('d-none');
      DOM.formSubmit.disabled = true;
      DOM.formStatus.className = 'form-status';

      if (!isConfigured) {
        showFormStatus('EmailJS is not configured. Update EMAILJS_CONFIG in js/script.js.', 'error');
        resetSubmit(submitText, submitLoading);
        return;
      }

      try {
        await emailjs.sendForm(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, DOM.contactForm);
        showFormStatus('Message sent successfully! I\'ll get back to you soon.', 'success');
        DOM.contactForm.reset();
      } catch (err) {
        console.error('EmailJS Error:', err);
        showFormStatus('Failed to send. Please email me directly.', 'error');
      }

      resetSubmit(submitText, submitLoading);
    });
  }

  function showFormStatus(msg, type) {
    DOM.formStatus.textContent = msg;
    DOM.formStatus.className = `form-status show ${type}`;
  }

  function resetSubmit(submitText, submitLoading) {
    submitText.classList.remove('d-none');
    submitLoading.classList.add('d-none');
    DOM.formSubmit.disabled = false;
  }

  /* =========================================================================
     Init
     ========================================================================= */

  function init() {
    initLoader();
    initTheme();
    initScrollProgress();
    initNavigation();
    initSmoothScroll();
    initBackToTop();
    initTypingEffect();
    initCounters();
    initSkillBars();
    initParticles();
    initAOS();
    initContactForm();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
