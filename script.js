/* ============================================
   AMTEC MOTORS — LANDING PAGE SCRIPT
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Toast helper ---------- */
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message, duration = 2800) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  }

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      mainNav.classList.toggle('open');
    });

    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
      });
    });

    document.addEventListener('click', (e) => {
      if (mainNav.classList.contains('open') &&
          !mainNav.contains(e.target) &&
          !navToggle.contains(e.target)) {
        mainNav.classList.remove('open');
      }
    });
  }

  /* ---------- "Coming soon" links ---------- */
  document.querySelectorAll('[data-soon]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const label = el.getAttribute('data-soon');
      showToast(`${label} page is coming soon — thanks for your patience!`);
    });
  });

  const getNotifiedBtn = document.getElementById('getNotifiedBtn');
  if (getNotifiedBtn) {
    getNotifiedBtn.addEventListener('click', () => {
      const notifySection = document.getElementById('notify');
      if (notifySection) {
        notifySection.scrollIntoView({ behavior: 'smooth' });
        const emailInput = document.getElementById('newsletterEmail');
        if (emailInput) setTimeout(() => emailInput.focus(), 400);
      }
    });
  }

  /* ---------- Active nav link on scroll ---------- */
  const sections = ['home', 'vehicles', 'why-amtec', 'contact']
    .map(id => document.getElementById(id))
    .filter(Boolean);
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  function setActiveLink() {
    let currentId = sections[0] ? sections[0].id : '';
    const scrollPos = window.scrollY + 150;

    sections.forEach(section => {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', href === currentId);
    });
  }

  window.addEventListener('scroll', setActiveLink);
  setActiveLink();

  /* ---------- Hero slideshow ---------- */
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  let currentSlide = 0;
  let slideTimer = null;
  const SLIDE_INTERVAL = 5500;

  function goToSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('active', i === currentSlide));
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
  }

  function nextSlide() { goToSlide(currentSlide + 1); }
  function prevSlide() { goToSlide(currentSlide - 1); }

  function startAutoplay() {
    stopAutoplay();
    slideTimer = setInterval(nextSlide, SLIDE_INTERVAL);
  }

  function stopAutoplay() {
    if (slideTimer) clearInterval(slideTimer);
  }

  if (slides.length) {
    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAutoplay(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startAutoplay(); });

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => { goToSlide(i); startAutoplay(); });
    });

    const heroSection = document.querySelector('.hero');
    if (heroSection) {
      heroSection.addEventListener('mouseenter', stopAutoplay);
      heroSection.addEventListener('mouseleave', startAutoplay);
    }

    startAutoplay();
  }

  /* ---------- Vehicle brand filters ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const vehicleCards = document.querySelectorAll('.vehicle-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      vehicleCards.forEach(card => {
        const matches = filter === 'all' || card.getAttribute('data-brand') === filter;
        card.classList.toggle('hidden-card', !matches);
      });
    });
  });

  /* ---------- Newsletter form ---------- */
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      const email = emailInput ? emailInput.value.trim() : '';

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Please enter a valid email address.');
        return;
      }

      showToast("Thanks! We'll notify you as soon as we launch.");
      newsletterForm.reset();
    });
  }

  /* ---------- Header shadow on scroll ---------- */
  const siteHeader = document.getElementById('siteHeader');
  function handleHeaderShadow() {
    if (!siteHeader) return;
    siteHeader.style.boxShadow = window.scrollY > 10
      ? '0 4px 16px rgba(16,24,40,0.08)'
      : 'none';
  }
  window.addEventListener('scroll', handleHeaderShadow);
  handleHeaderShadow();

  /* ---------- Animate "Our Journey" progress bar when in view ---------- */
  const progressFill = document.getElementById('progressFill');
  const progressPct = document.getElementById('progressPct');
  const TARGET_PROGRESS = 62;

  if (progressFill && progressPct && 'IntersectionObserver' in window) {
    let animated = false;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          progressFill.style.width = TARGET_PROGRESS + '%';
          animateCount(0, TARGET_PROGRESS, 1400);
          observer.disconnect();
        }
      });
    }, { threshold: 0.4 });

    const journeyCol = progressFill.closest('.journey-col');
    if (journeyCol) observer.observe(journeyCol);
  } else if (progressFill && progressPct) {
    progressFill.style.width = TARGET_PROGRESS + '%';
    progressPct.textContent = TARGET_PROGRESS + '%';
  }

  function animateCount(start, end, duration) {
    const startTime = performance.now();
    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const value = Math.round(start + (end - start) * progress);
      progressPct.textContent = value + '%';
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

});
  let toastTimer = null;
 
  function showToast(message, duration = 2800) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  }
 
  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
 
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      mainNav.classList.toggle('open');
    });
 
    // Close mobile nav when a link is clicked
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
      });
    });
 
    // Close mobile nav on outside click
    document.addEventListener('click', (e) => {
      if (mainNav.classList.contains('open') &&
          !mainNav.contains(e.target) &&
          !navToggle.contains(e.target)) {
        mainNav.classList.remove('open');
      }
    });
  }
 
  /* ---------- "Coming soon" links (About Us, Careers, Parts, Servicing) ---------- */
  document.querySelectorAll('[data-soon]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const label = el.getAttribute('data-soon');
      showToast(`${label} page is coming soon — thanks for your patience!`);
    });
  });
 
  const getNotifiedBtn = document.getElementById('getNotifiedBtn');
  if (getNotifiedBtn) {
    getNotifiedBtn.addEventListener('click', () => {
      document.getElementById('notify').scrollIntoView({ behavior: 'smooth' });
      const emailInput = document.getElementById('newsletterEmail');
      if (emailInput) setTimeout(() => emailInput.focus(), 400);
    });
  }
 
  /* ---------- Active nav link on scroll ---------- */
  const sections = ['home', 'vehicles', 'why-amtec', 'contact']
    .map(id => document.getElementById(id))
    .filter(Boolean);
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
 
  function setActiveLink() {
    let currentId = sections[0] ? sections[0].id : '';
    const scrollPos = window.scrollY + 150;
 
    sections.forEach(section => {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    });
 
    navLinks.forEach(link => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', href === currentId);
    });
  }
 
  window.addEventListener('scroll', setActiveLink);
  setActiveLink();
 
  /* ---------- Hero slideshow ---------- */
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  let currentSlide = 0;
  let slideTimer = null;
  const SLIDE_INTERVAL = 5500;
 
  function goToSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
 
    slides.forEach((slide, i) => slide.classList.toggle('active', i === currentSlide));
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
  }
 
  function nextSlide() { goToSlide(currentSlide + 1); }
  function prevSlide() { goToSlide(currentSlide - 1); }
 
  function startAutoplay() {
    stopAutoplay();
    slideTimer = setInterval(nextSlide, SLIDE_INTERVAL);
  }
  function stopAutoplay() {
    if (slideTimer) clearInterval(slideTimer);
  }
 
  if (slides.length) {
    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAutoplay(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startAutoplay(); });
 
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => { goToSlide(i); startAutoplay(); });
    });
 
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
      heroSection.addEventListener('mouseenter', stopAutoplay);
      heroSection.addEventListener('mouseleave', startAutoplay);
    }
 
    startAutoplay();
  }
 
  /* ---------- Vehicle brand filters ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const vehicleCards = document.querySelectorAll('.vehicle-card');
 
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
 
      const filter = btn.getAttribute('data-filter');
 
      vehicleCards.forEach(card => {
        const matches = filter === 'all' || card.getAttribute('data-brand') === filter;
        card.classList.toggle('hidden-card', !matches);
      });
    });
  });
 
  /* ---------- Newsletter form ---------- */
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      const email = emailInput ? emailInput.value.trim() : '';
 
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Please enter a valid email address.');
        return;
      }
 
      showToast("Thanks! We'll notify you as soon as we launch.");
      newsletterForm.reset();
    });
  }
 
  /* ---------- Header shadow on scroll ---------- */
  const siteHeader = document.getElementById('siteHeader');
  function handleHeaderShadow() {
    if (!siteHeader) return;
    siteHeader.style.boxShadow = window.scrollY > 10
      ? '0 4px 16px rgba(16,24,40,0.08)'
      : 'none';
  }
  window.addEventListener('scroll', handleHeaderShadow);
  handleHeaderShadow();
 
  /* ---------- Animate "Our Journey" progress bar when in view ---------- */
  const progressFill = document.getElementById('progressFill');
  const progressPct = document.getElementById('progressPct');
  const TARGET_PROGRESS = 62; // reflects site build progress
 
  if (progressFill && progressPct && 'IntersectionObserver' in window) {
    let animated = false;
 
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          progressFill.style.width = TARGET_PROGRESS + '%';
          animateCount(0, TARGET_PROGRESS, 1400);
          observer.disconnect();
        }
      });
    }, { threshold: 0.4 });
 
    observer.observe(progressFill.closest('.journey-col'));
  } else if (progressFill && progressPct) {
    // Fallback if IntersectionObserver isn't supported
    progressFill.style.width = TARGET_PROGRESS + '%';
    progressPct.textContent = TARGET_PROGRESS + '%';
  }
 
  function animateCount(start, end, duration) {
    const startTime = performance.now();
    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const value = Math.round(start + (end - start) * progress);
      progressPct.textContent = value + '%';
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
 
;
 


