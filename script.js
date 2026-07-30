/**
 * ==========================================================================
 * VLAC CONSTRUCCIONES - INTERACTIVE MODULE
 * Architecture, Mobile Responsive & Image Lightbox Controller
 * ==========================================================================
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initScrollRevealObserver();
  initActiveNavHighlight();
  initSmoothScroll();
  initMobileNavigation();
  initImageLightbox();
});

/**
 * 1. Sticky Header Controller
 */
function initStickyHeader() {
  const header = document.getElementById('siteHeader');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
}

/**
 * 2. Scroll Reveal Observer
 */
function initScrollRevealObserver() {
  const revealElements = document.querySelectorAll('[data-reveal]');
  if (!revealElements.length) return;

  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.getAttribute('data-delay') || '0', 10);
        
        setTimeout(() => {
          entry.target.classList.add('is-visible');
        }, delay);

        observer.unobserve(entry.target);
      }
    });
  };

  const observer = new IntersectionObserver(revealCallback, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/**
 * 3. Active Navigation Controller
 */
function initActiveNavHighlight() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  if (!sections.length || !navLinks.length) return;

  const updateActiveNav = () => {
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 140;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });
}

/**
 * 4. Smooth Scroll Controller
 */
function initSmoothScroll() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 75;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/**
 * 5. Mobile Navigation Controller
 */
function initMobileNavigation() {
  const mobileToggle = document.getElementById('mobileToggle');
  const mainNav = document.querySelector('.main-nav');
  if (!mobileToggle || !mainNav) return;

  const toggleMenu = () => {
    const isOpen = mainNav.classList.toggle('mobile-active');
    mobileToggle.classList.toggle('is-open', isOpen);
    mobileToggle.setAttribute('aria-expanded', isOpen);
  };

  mobileToggle.addEventListener('click', toggleMenu);

  const navLinks = mainNav.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mainNav.classList.contains('mobile-active')) {
        mainNav.classList.remove('mobile-active');
        mobileToggle.classList.remove('is-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

/**
 * 6. Image Lightbox Controller (Zoom Modal)
 * Opens full-screen overlay with detail caption on image click
 */
function initImageLightbox() {
  const modal = document.getElementById('lightboxModal');
  const backdrop = document.getElementById('lightboxBackdrop');
  const closeBtn = document.getElementById('lightboxClose');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCat = document.getElementById('lightboxCat');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const zoomableCards = document.querySelectorAll('.zoomable');

  if (!modal || !lightboxImg) return;

  const openLightbox = (card) => {
    const imgSrc = card.getAttribute('data-img') || card.querySelector('img')?.src;
    const cat = card.getAttribute('data-cat') || 'VLAC CONSTRUCCIONES';
    const title = card.getAttribute('data-title') || 'Proyecto de Construcción';
    const desc = card.getAttribute('data-desc') || 'Hermosillo, Sonora';

    lightboxImg.src = imgSrc;
    lightboxImg.alt = title;
    lightboxCat.textContent = cat;
    lightboxTitle.textContent = title;
    lightboxDesc.textContent = desc;

    modal.classList.add('is-active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    modal.classList.remove('is-active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  zoomableCards.forEach(card => {
    card.addEventListener('click', () => openLightbox(card));
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (backdrop) backdrop.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-active')) {
      closeLightbox();
    }
  });
}
