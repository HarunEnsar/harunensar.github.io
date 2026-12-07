/* Main JavaScript — Navigation, Scroll, i18n, Project Modal & Lightbox */
(function () {
  // Scroll-to-top visibility
  const scrollTop = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    if (scrollTop) scrollTop.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  if (scrollTop) {
    scrollTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Hamburger menu
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (hamburger && mobileNav) {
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
  }

  // Calm Intersection Observer for subtle rise entrances
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // Active nav link highlight (only on pages using in-page #section anchor links)
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar__link');
  const hasHashNav = Array.from(navLinks).some(l => (l.getAttribute('href') || '').startsWith('#'));
  if (hasHashNav && sections.length) {
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 160) current = s.getAttribute('id');
      });
      navLinks.forEach(l => {
        l.classList.toggle('active', l.getAttribute('href') === '#' + current);
      });
    }, { passive: true });
  }

  // Language toggle with localStorage persistence
  const langBtns = document.querySelectorAll('.lang-btn');
  const cvBtn = document.querySelector('a[download]:not([data-fixed-cv])');
  const cvFiles = {
    tr: 'Harun_Ensarioglu_CV_TR.pdf',
    en: 'Harun_Ensarioglu_CV_EN.pdf'
  };

  function applyLanguage(lang) {
    if (lang !== 'tr' && lang !== 'en') return;

    langBtns.forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-tr][data-en]').forEach(el => {
      el.innerHTML = el.dataset[lang];
    });

    document.querySelectorAll('[data-lang-block]').forEach(el => {
      el.hidden = el.dataset.langBlock !== lang;
    });

    if (cvBtn && cvFiles[lang]) {
      cvBtn.href = cvFiles[lang];
    }

    try {
      localStorage.setItem('site_lang', lang);
    } catch (e) {}

    window.dispatchEvent(new CustomEvent('site:langchange', { detail: { lang } }));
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

  // Project card modal (click card -> centered modal with Blog CTA first + stacked links or square gallery + lightbox)
  (function initProjectModal() {
    const modal = document.getElementById('projectModal');
    const closeBtn = document.getElementById('projectModalClose');
    const titleEl = document.getElementById('projectModalTitle');
    const descEl = document.getElementById('projectModalDesc');
    const badgesEl = document.getElementById('projectModalBadges');
    const linksEl = document.getElementById('projectModalLinks');
    if (!modal || !titleEl || !descEl || !badgesEl || !linksEl) return;

    let galleryTimer = null;

    const lightbox = document.createElement('div');
    lightbox.className = 'img-lightbox';
    lightbox.innerHTML = '<img src="" alt="">';
    document.body.appendChild(lightbox);
    const lightboxImg = lightbox.querySelector('img');

    function openLightbox(src, alt) {
      lightboxImg.src = src;
      lightboxImg.alt = alt || '';
      lightbox.classList.add('open');
    }

    function closeLightbox() {
      lightbox.classList.remove('open');
    }

    lightbox.addEventListener('click', closeLightbox);

    function stopGalleryTimer() {
      if (galleryTimer) {
        clearInterval(galleryTimer);
        galleryTimer = null;
      }
    }

    function closeModal() {
      stopGalleryTimer();
      modal.classList.remove('open');
      document.body.style.overflow = '';
      setTimeout(() => {
        if (!modal.classList.contains('open')) modal.hidden = true;
      }, 200);
    }

    function openModalFromCard(card) {
      stopGalleryTimer();
      const lang = document.documentElement.lang === 'en' ? 'en' : 'tr';
      const title = card.querySelector('.card__title');
      const desc = card.querySelector('.card__desc');
      const badges = card.querySelector('.card__badge-row');
      const rawLinks = Array.from(card.querySelectorAll('.card__link-row a'));
      const rawImgs = Array.from(card.querySelectorAll('.card__media img'));

      titleEl.textContent = title ? title.textContent.trim() : '';
      descEl.textContent = desc ? desc.textContent.trim() : '';
      badgesEl.innerHTML = badges ? badges.innerHTML : '';
      linksEl.innerHTML = '';

      if (rawLinks.length === 0) {
        if (rawImgs.length > 0) {
          let currentIdx = 0;
          const gallery = document.createElement('div');
          gallery.className = 'project-modal__gallery';

          const imgEl = document.createElement('img');
          imgEl.src = rawImgs[0].getAttribute('src');
          imgEl.alt = rawImgs[0].getAttribute('alt') || titleEl.textContent;
          imgEl.title = lang === 'en' ? 'Click to zoom' : 'Büyütmek için tıklayın';
          imgEl.addEventListener('click', () => openLightbox(imgEl.src, imgEl.alt));
          gallery.appendChild(imgEl);

          const dotsWrap = document.createElement('div');
          dotsWrap.className = 'project-modal__dots';
          const dots = [];

          function showSlide(idx) {
            currentIdx = (idx + rawImgs.length) % rawImgs.length;
            imgEl.src = rawImgs[currentIdx].getAttribute('src');
            imgEl.alt = rawImgs[currentIdx].getAttribute('alt') || titleEl.textContent;
            dots.forEach((d, i) => d.classList.toggle('active', i === currentIdx));
          }

          function resetAutoAdvance() {
            stopGalleryTimer();
            if (rawImgs.length > 1) {
              galleryTimer = setInterval(() => showSlide(currentIdx + 1), 3000);
            }
          }

          if (rawImgs.length > 1) {
            const prevBtn = document.createElement('button');
            prevBtn.type = 'button';
            prevBtn.className = 'project-modal__nav project-modal__nav--prev';
            prevBtn.setAttribute('aria-label', lang === 'en' ? 'Previous image' : 'Önceki görsel');
            prevBtn.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
            prevBtn.addEventListener('click', () => { showSlide(currentIdx - 1); resetAutoAdvance(); });

            const nextBtn = document.createElement('button');
            nextBtn.type = 'button';
            nextBtn.className = 'project-modal__nav project-modal__nav--next';
            nextBtn.setAttribute('aria-label', lang === 'en' ? 'Next image' : 'Sonraki görsel');
            nextBtn.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
            nextBtn.addEventListener('click', () => { showSlide(currentIdx + 1); resetAutoAdvance(); });

            gallery.appendChild(prevBtn);
            gallery.appendChild(nextBtn);

            rawImgs.forEach((_, i) => {
              const dot = document.createElement('button');
              dot.type = 'button';
              dot.className = 'project-modal__dot' + (i === 0 ? ' active' : '');
              dot.setAttribute('aria-label', (i + 1).toString());
              dot.addEventListener('click', () => { showSlide(i); resetAutoAdvance(); });
              dots.push(dot);
              dotsWrap.appendChild(dot);
            });
          }

          linksEl.appendChild(gallery);
          if (rawImgs.length > 1) {
            linksEl.appendChild(dotsWrap);
            resetAutoAdvance();
          }
        } else {
          const empty = document.createElement('div');
          empty.className = 'project-modal__empty';
          empty.textContent = lang === 'en'
            ? 'Detailed write-up and links coming soon'
            : 'Detaylı yazı ve bağlantılar yakında eklenecek';
          linksEl.appendChild(empty);
        }
      } else {
        const blogLinks = rawLinks.filter(a => (a.getAttribute('href') || '').includes('blog/'));
        const otherLinks = rawLinks.filter(a => !(a.getAttribute('href') || '').includes('blog/'));
        const ordered = [...blogLinks, ...otherLinks];

        ordered.forEach((orig, idx) => {
          const isBlog = (orig.getAttribute('href') || '').includes('blog/');
          const btn = document.createElement('a');
          btn.href = orig.getAttribute('href');
          if (orig.getAttribute('target')) {
            btn.target = orig.getAttribute('target');
            btn.rel = 'noopener noreferrer';
          }
          btn.className = (isBlog || idx === 0) ? 'btn btn--primary' : 'btn btn--outline';
          if (isBlog) {
            btn.textContent = lang === 'en' ? 'Read blog post →' : 'Blog yazısını oku →';
          } else {
            btn.textContent = orig.textContent.trim();
          }
          linksEl.appendChild(btn);
        });
      }

      modal.hidden = false;
      requestAnimationFrame(() => modal.classList.add('open'));
      document.body.style.overflow = 'hidden';
    }

    document.querySelectorAll('.card--project').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        openModalFromCard(card);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (lightbox.classList.contains('open')) {
          closeLightbox();
        } else if (modal.classList.contains('open')) {
          closeModal();
        }
      }
    });
  })();
})();
