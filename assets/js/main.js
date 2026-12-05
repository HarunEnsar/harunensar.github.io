/* Main JavaScript — Navigation, Scroll, Typing, i18n */
(function() {
  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  const scrollTop = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    scrollTop.classList.toggle('visible', window.scrollY > 400);
  });

  // Scroll to top
  scrollTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Hamburger menu
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });
  document.querySelectorAll('.mobile-nav__link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
    });
  });

  // Intersection Observer for scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right').forEach(el => observer.observe(el));

  // Active nav link highlight
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar__link');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 200) current = s.getAttribute('id');
    });
    navLinks.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + current);
    });
  });

  // Typing effect
  const titles = ['Robotic Software Developer', 'AI & Computer Vision', 'Humanoid & Quadruped Robotics', 'ROS / Isaac Sim / Gazebo'];
  const el = document.getElementById('typingText');
  if (el) {
    let ti = 0, ci = 0, deleting = false;
    function type() {
      const word = titles[ti];
      if (!deleting) {
        el.textContent = word.substring(0, ci + 1);
        ci++;
        if (ci === word.length) { deleting = true; setTimeout(type, 2000); return; }
        setTimeout(type, 80);
      } else {
        el.textContent = word.substring(0, ci - 1);
        ci--;
        if (ci === 0) { deleting = false; ti = (ti + 1) % titles.length; setTimeout(type, 400); return; }
        setTimeout(type, 40);
      }
    }
    setTimeout(type, 1000);
  }

  // Language toggle with localStorage persistence
  const langBtns = document.querySelectorAll('.lang-btn');
  const cvBtn = document.querySelector('a[download]');
  const cvFiles = {
    tr: 'Harun_Ensarioglu_CV_TR.pdf',
    en: 'Harun_Ensarioglu_CV_EN.pdf'
  };

  function applyLanguage(lang) {
    if (lang !== 'tr' && lang !== 'en') return;

    langBtns.forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    document.documentElement.lang = lang;

    // Update all translatable text
    document.querySelectorAll('[data-tr][data-en]').forEach(el => {
      el.innerHTML = el.dataset[lang];
    });

    // Update CV download link to match selected language
    if (cvBtn && cvFiles[lang]) {
      cvBtn.href = cvFiles[lang];
    }

    try {
      localStorage.setItem('site_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  try {
    const savedLang = localStorage.getItem('site_lang');
    if (savedLang === 'en' || savedLang === 'tr') {
      applyLanguage(savedLang);
    }
  } catch (e) {}

  // Gentle auto-scroll from Hero to Projects after intro (cancelled on any user interaction)
  (function initHeroAutoScroll() {
    const target = document.getElementById('projects');
    if (!target || window.location.hash || window.scrollY > 10) return;

    let cancelled = false;
    let rafId = null;

    const cancel = () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      cleanup();
    };

    const cleanup = () => {
      window.removeEventListener('wheel', cancel);
      window.removeEventListener('touchstart', cancel);
      window.removeEventListener('keydown', cancel);
      window.removeEventListener('pointerdown', cancel);
    };

    window.addEventListener('wheel', cancel, { passive: true });
    window.addEventListener('touchstart', cancel, { passive: true });
    window.addEventListener('keydown', cancel);
    window.addEventListener('pointerdown', cancel);

    setTimeout(() => {
      if (cancelled || window.scrollY > 10) { cleanup(); return; }

      const startY = window.scrollY;
      const targetY = Math.max(0, target.getBoundingClientRect().top + startY - 72);
      const distance = targetY - startY;
      const duration = 950;
      const startTime = performance.now();

      function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      }

      function step(now) {
        if (cancelled) return;
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        window.scrollTo(0, startY + distance * easeInOutCubic(progress));
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          cleanup();
        }
      }

      rafId = requestAnimationFrame(step);
    }, 1800);
  })();
})();
