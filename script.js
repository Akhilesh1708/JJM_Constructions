// =============================================
// JJM CONSTRUCTIONS — script.js
// =============================================

document.addEventListener('DOMContentLoaded', function () {

  // ─── MOBILE MENU ───────────────────────────
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen);
      menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
      menuToggle.textContent = isOpen ? '✕' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', false);
        menuToggle.setAttribute('aria-label', 'Open menu');
        menuToggle.textContent = '☰';
      });
    });
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
        nav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', false);
        menuToggle.setAttribute('aria-label', 'Open menu');
        menuToggle.textContent = '☰';
      }
    });
  }

  // ─── FADE IN ON SCROLL ─────────────────────
  const fadeEls = document.querySelectorAll('.fade-in');
  if (fadeEls.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const siblings = entry.target.parentElement.querySelectorAll('.fade-in');
          let delay = 0;
          siblings.forEach((el, idx) => { if (el === entry.target) delay = idx * 80; });
          setTimeout(() => entry.target.classList.add('visible'), Math.min(delay, 300));
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    fadeEls.forEach(el => observer.observe(el));
  }

  // ─── ANIMATED COUNTERS ─────────────────────
  const counters = document.querySelectorAll('.counter');
  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target, 10);
          const suffix = el.dataset.suffix || '';
          const duration = 1600;
          const step = Math.ceil(duration / target);
          let current = 0;
          el.textContent = '0' + suffix;
          const timer = setInterval(() => {
            current += Math.max(1, Math.floor(target / 60));
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            el.textContent = current + suffix;
          }, step);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => counterObserver.observe(el));
  }

  // ─── LIGHTBOX ──────────────────────────────
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  if (lightbox) {
    let triggers = [];
    let currentIndex = 0;

    function openLightbox(index) {
      currentIndex = index;
      const trigger = triggers[currentIndex];
      lightboxImg.src = trigger.dataset.src || trigger.src;
      lightboxImg.alt = trigger.alt || '';
      lightboxCaption.textContent = trigger.dataset.caption || '';
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
      lightboxPrev.style.display = triggers.length > 1 ? '' : 'none';
      lightboxNext.style.display = triggers.length > 1 ? '' : 'none';
    }

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
      lightboxImg.src = '';
    }

    function showPrev() {
      currentIndex = (currentIndex - 1 + triggers.length) % triggers.length;
      openLightbox(currentIndex);
    }

    function showNext() {
      currentIndex = (currentIndex + 1) % triggers.length;
      openLightbox(currentIndex);
    }

    // Collect all triggers on the page
    function initLightbox() {
      triggers = Array.from(document.querySelectorAll('.lightbox-trigger'));
      triggers.forEach((img, i) => {
        img.style.cursor = 'zoom-in';
        img.addEventListener('click', () => openLightbox(i));
      });
    }
    initLightbox();

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', showPrev);
    lightboxNext.addEventListener('click', showNext);

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    });
  }

  // ─── PROJECT FILTER ────────────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card-full');
  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        projectCards.forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = '';
            card.style.opacity = '0';
            card.style.transform = 'translateY(16px)';
            setTimeout(() => {
              card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 50);
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // ─── FAQ ACCORDION ─────────────────────────
  const faqItems = document.querySelectorAll('.faq-acc-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-acc-trigger');
    const body = item.querySelector('.faq-acc-body');
    if (!trigger || !body) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close all
      faqItems.forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-acc-trigger').setAttribute('aria-expanded', 'false');
        const b = i.querySelector('.faq-acc-body');
        if (b) b.style.maxHeight = null;
        const icon = i.querySelector('.faq-acc-icon');
        if (icon) icon.textContent = '+';
      });
      // Open clicked if it was closed
      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
        body.style.maxHeight = body.scrollHeight + 'px';
        const icon = trigger.querySelector('.faq-acc-icon');
        if (icon) icon.textContent = '−';
      }
    });
  });

  // ─── FORM VALIDATION (inline) ──────────────
  const form = document.getElementById('quoteForm');
  if (form) {
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const nameError = document.getElementById('nameError');
    const phoneError = document.getElementById('phoneError');
    const formSuccess = document.getElementById('formSuccess');

    function showError(input, errorEl, msg) {
      if (!errorEl) return;
      errorEl.textContent = msg;
      input.classList.add('input-error');
    }
    function clearError(input, errorEl) {
      if (!errorEl) return;
      errorEl.textContent = '';
      input.classList.remove('input-error');
    }

    if (nameInput) nameInput.addEventListener('input', () => clearError(nameInput, nameError));
    if (phoneInput) phoneInput.addEventListener('input', () => clearError(phoneInput, phoneError));

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;

      const name = (nameInput?.value || '').trim();
      const phone = (phoneInput?.value || '').trim();

      if (!name) {
        showError(nameInput, nameError, 'Please enter your name.');
        valid = false;
      }
      if (!phone) {
        showError(phoneInput, phoneError, 'Please enter your phone number.');
        valid = false;
      } else if (!/^[\d\s\+\-\(\)]{7,15}$/.test(phone)) {
        showError(phoneInput, phoneError, 'Please enter a valid phone number.');
        valid = false;
      }

      if (!valid) return;

      const location = (document.getElementById('location')?.value || '').trim();
      const type = (document.getElementById('type')?.value || '').trim();
      const budget = (document.getElementById('budget')?.value || '').trim();
      const msg = (document.getElementById('msg')?.value || '').trim();

      let message = `*JJM Constructions – Quote Request*\n\n`;
      message += `*Name:* ${name}\n`;
      message += `*Phone:* ${phone}\n`;
      if (location) message += `*Project Location:* ${location}\n`;
      if (type && type !== 'Select a service...') message += `*Type of Work:* ${type}\n`;
      if (budget && budget !== 'Select range...') message += `*Budget Range:* ${budget}\n`;
      if (msg) message += `\n*Project Details:*\n${msg}`;
      message += `\n\n_Sent from JJM Constructions website_`;

      const url = `https://wa.me/918894620555?text=${encodeURIComponent(message)}`;
      const whatsappWindow = window.open(url, '_blank', 'noopener');

      if (formSuccess) {
        formSuccess.style.display = 'block';
        const fallbackLink = formSuccess.querySelector('a');
        if (fallbackLink) fallbackLink.href = url;
        setTimeout(() => { formSuccess.style.display = 'none'; }, 8000);
      }

      if (!whatsappWindow) {
        window.location.href = url;
      }
    });
  }

  // ─── STICKY HEADER SHADOW ──────────────────
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.style.boxShadow = window.scrollY > 60
        ? '0 4px 28px rgba(9,30,66,0.12)'
        : '0 2px 20px rgba(9,30,66,0.06)';
    }, { passive: true });
  }

  // ─── BACK TO TOP ───────────────────────────
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});
