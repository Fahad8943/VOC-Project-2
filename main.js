/* ==========================================================================
   EDITKARO.IN - ULTRA-LUXURY POST-PRODUCTION ENGINE
   Handles: 
   - Holographic Interactive Particle Canvas & Constellation Wave Background
   - Adaptive Light/Dark Theme Switcher
   - Luxury Color Accent Theme Customizer (Champagne Gold, Electric Cyan, Neon Lime, Cyber Purple)
   - Multi-Page Navigation & Active Route Highlighting
   - Google Sheets Real-Time Form Submissions + LocalStorage Fallback
   - Newsletter Email Subscription Form
   - Upgraded Contact Form (Name, Email, Phone, Service, Brief)
   - Category Filter Engine for Portfolio
   - Lightbox Video Player Modal with YouTube Embeds
   - 3D Mouse Parallax Tilt Cards
   - ScrollReveal IntersectionObserver Animations
   - Animated Counter Stat Ribbons
   ========================================================================== */

// Configurable Google Sheets Web App Endpoint
const GOOGLE_SHEETS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx_YOUR_SCRIPT_ID_HERE/exec";

document.addEventListener('DOMContentLoaded', () => {

  /* -------------------------------------------------------------------------- */
  /* 1. Fluid Interactive Constellation Particle & Wave Canvas Background       */
  /* -------------------------------------------------------------------------- */
  const canvas = document.getElementById('ambient-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    let mouseX = width / 2;
    let mouseY = height / 2;

    const particles = [];
    const particleCount = Math.min(width < 768 ? 30 : 70, 85);

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 1.8 + 0.5;
        this.vx = (Math.random() - 0.5) * 0.45;
        this.vy = (Math.random() - 0.5) * 0.45;
        this.alpha = Math.random() * 0.5 + 0.2;
      }

      update() {
        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          const angle = Math.atan2(dy, dx);
          this.x -= Math.cos(angle) * 1.2;
          this.y -= Math.sin(angle) * 1.2;
        }

        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        const isLight = document.body.classList.contains('light-theme');
        const accentHex = getComputedStyle(document.documentElement).getPropertyValue('--accent-cyan').trim() || '#D4AF37';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? `rgba(184, 134, 11, ${this.alpha})` : `${accentHex}${Math.floor(this.alpha * 255).toString(16).padStart(2, '0')}`;
        ctx.shadowBlur = isLight ? 4 : 10;
        ctx.shadowColor = accentHex;
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function connectParticles() {
      const isLight = document.body.classList.contains('light-theme');
      const accentHex = getComputedStyle(document.documentElement).getPropertyValue('--accent-cyan').trim() || '#D4AF37';
      const maxDistance = 110;
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const lineAlpha = (1 - dist / maxDistance) * (isLight ? 0.18 : 0.25);
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.strokeStyle = isLight ? `rgba(184, 134, 11, ${lineAlpha})` : `${accentHex}${Math.floor(lineAlpha * 255).toString(16).padStart(2, '0')}`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
    }

    function animateCanvas() {
      ctx.clearRect(0, 0, width, height);
      
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      
      connectParticles();
      requestAnimationFrame(animateCanvas);
    }

    animateCanvas();

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });
  }

  /* -------------------------------------------------------------------------- */
  /* 2. Light & Dark Theme Switcher with LocalStorage Memory                     */
  /* -------------------------------------------------------------------------- */
  const themeToggleBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('editkaro-theme');

  if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
  }

  themeToggleBtn?.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const currentTheme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
    localStorage.setItem('editkaro-theme', currentTheme);
  });

  /* -------------------------------------------------------------------------- */
  /* 3. Luxury Color Accent Theme Customizer (Gold, Cyan, Lime, Purple)         */
  /* -------------------------------------------------------------------------- */
  const accentThemes = {
    gold: {
      cyan: '#D4AF37',
      gradientCyan: 'linear-gradient(135deg, #D4AF37 0%, #F5E5A3 50%, #B8860B 100%)',
      gradientText: 'linear-gradient(135deg, #FFFFFF 20%, #F5E5A3 60%, #D4AF37 100%)',
      borderGlass: 'rgba(212, 175, 55, 0.22)',
      borderGlow: 'rgba(212, 175, 55, 0.55)',
      shadowNeon: '0 0 35px rgba(212, 175, 55, 0.35)'
    },
    cyan: {
      cyan: '#00F0FF',
      gradientCyan: 'linear-gradient(135deg, #00F0FF 0%, #00B8FF 50%, #0085FF 100%)',
      gradientText: 'linear-gradient(135deg, #FFFFFF 20%, #00F0FF 75%, #00FF87 100%)',
      borderGlass: 'rgba(0, 240, 255, 0.16)',
      borderGlow: 'rgba(0, 240, 255, 0.5)',
      shadowNeon: '0 0 30px rgba(0, 240, 255, 0.4)'
    },
    lime: {
      cyan: '#00FF87',
      gradientCyan: 'linear-gradient(135deg, #00FF87 0%, #00E070 50%, #00B853 100%)',
      gradientText: 'linear-gradient(135deg, #FFFFFF 20%, #00FF87 75%, #00F0FF 100%)',
      borderGlass: 'rgba(0, 255, 135, 0.16)',
      borderGlow: 'rgba(0, 255, 135, 0.5)',
      shadowNeon: '0 0 30px rgba(0, 255, 135, 0.4)'
    },
    purple: {
      cyan: '#BF5AF2',
      gradientCyan: 'linear-gradient(135deg, #BF5AF2 0%, #9D4EDD 50%, #7B2CBF 100%)',
      gradientText: 'linear-gradient(135deg, #FFFFFF 20%, #BF5AF2 75%, #FF2D55 100%)',
      borderGlass: 'rgba(191, 90, 242, 0.16)',
      borderGlow: 'rgba(191, 90, 242, 0.5)',
      shadowNeon: '0 0 30px rgba(191, 90, 242, 0.4)'
    }
  };

  const applyAccentTheme = (themeKey) => {
    const theme = accentThemes[themeKey] || accentThemes.gold;
    const root = document.documentElement;

    root.style.setProperty('--accent-cyan', theme.cyan);
    root.style.setProperty('--gradient-cyan', theme.gradientCyan);
    root.style.setProperty('--gradient-text', theme.gradientText);
    root.style.setProperty('--border-glass', theme.borderGlass);
    root.style.setProperty('--border-glow', theme.borderGlow);
    root.style.setProperty('--shadow-neon', theme.shadowNeon);

    localStorage.setItem('editkaro-accent-key', themeKey);

    document.querySelectorAll('.color-dot-btn').forEach(btn => {
      if (btn.getAttribute('data-color') === themeKey) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  };

  const savedAccentKey = localStorage.getItem('editkaro-accent-key') || 'gold';
  applyAccentTheme(savedAccentKey);

  const colorPickerBtn = document.getElementById('color-picker-btn');
  const colorPopup = document.getElementById('color-palette-popup');

  colorPickerBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    colorPopup?.classList.toggle('active');
  });

  document.querySelectorAll('.color-dot-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const colorKey = btn.getAttribute('data-color');
      applyAccentTheme(colorKey);
      colorPopup?.classList.remove('active');
    });
  });

  document.addEventListener('click', (e) => {
    if (colorPopup && !colorPopup.contains(e.target) && e.target !== colorPickerBtn) {
      colorPopup.classList.remove('active');
    }
  });

  /* -------------------------------------------------------------------------- */
  /* 4. Mobile Navigation Menu Toggle & Active Link Highlighter                 */
  /* -------------------------------------------------------------------------- */
  const hamburger = document.querySelector('.hamburger-menu');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-item');

  hamburger?.addEventListener('click', () => {
    navLinks?.classList.toggle('active');
  });

  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  navItems.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      navItems.forEach(i => i.classList.remove('active'));
      link.classList.add('active');
    }
  });

  /* -------------------------------------------------------------------------- */
  /* 5. 3D Mouse Parallax Tilt Effect for Cards                                 */
  /* -------------------------------------------------------------------------- */
  const initTiltCards = () => {
    const tiltCards = document.querySelectorAll('.tilt-card');
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -7;
        const rotateY = ((x - centerX) / centerX) * 7;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
      });
    });
  };

  initTiltCards();

  /* -------------------------------------------------------------------------- */
  /* 6. ScrollReveal Animations via IntersectionObserver                        */
  /* -------------------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));

  /* -------------------------------------------------------------------------- */
  /* 7. Interactive Capability Accordion Slats Toggle                           */
  /* -------------------------------------------------------------------------- */
  const slatItems = document.querySelectorAll('.slat-item');
  slatItems.forEach(slat => {
    slat.addEventListener('click', () => {
      slatItems.forEach(s => s.classList.remove('active'));
      slat.classList.add('active');
    });
  });

  /* -------------------------------------------------------------------------- */
  /* 8. Portfolio Dataset & Categorized Masonry Grid Generator                  */
  /* -------------------------------------------------------------------------- */
  const portfolioData = [
    {
      id: 1,
      category: 'short-form',
      categoryLabel: 'Short-form / Reels',
      title: '3 Video Editing Tips for Viral Shorts & Reels',
      desc: 'Retention-engineered short-form edit with kinetic captions, sound design, and custom frame animations.',
      duration: '0:45',
      views: '4.8M Views',
      videoUrl: 'https://www.youtube.com/watch?v=ZD7OYFFamKo',
      thumb: 'assets/images/shortform_thumb.jpg',
      size: 'size-large'
    },
    {
      id: 2,
      category: 'long-form',
      categoryLabel: 'Long-form Podcast',
      title: '$100K/Month Agency Blueprint: The Complete AI-Powered Masterclass',
      desc: 'High-production masterclass podcast with multi-cam switching and motion graphic overlays.',
      duration: '42:10',
      views: '1.2M Views',
      videoUrl: 'https://www.youtube.com/watch?v=fY90vmW3FTg',
      thumb: 'assets/images/hero_bg.jpg',
      size: 'size-normal'
    },
    {
      id: 3,
      category: 'gaming',
      categoryLabel: 'Gaming Edits',
      title: 'The Beauty of Cyberpunk 2077',
      desc: 'Atmospheric cinematic edit featuring custom speed ramping, sound risers, and neon color grade.',
      duration: '4:15',
      views: '890K Views',
      videoUrl: 'https://www.youtube.com/watch?v=rxwYBXzOPJw',
      thumb: 'assets/images/football_thumb.jpg',
      size: 'size-normal'
    },
    {
      id: 4,
      category: 'football',
      categoryLabel: 'Football Edits',
      title: 'Champions League Speed Ramp Edit',
      desc: 'High-energy beat-synced edit with optical flow speed ramping and stadium acoustics.',
      duration: '2:30',
      views: '3.4M Views',
      videoUrl: 'https://www.youtube.com/watch?v=1nNt4BN85t4',
      thumb: 'assets/images/football_thumb.jpg',
      size: 'size-wide'
    },
    {
      id: 5,
      category: 'documentary',
      categoryLabel: 'Documentary Style',
      title: 'A.I. Revolution | Full Documentary (NOVA | PBS)',
      desc: 'Pacing-focused documentary style with archival rotoscoping and orchestral score layering.',
      duration: '52:40',
      views: '6.7M Views',
      videoUrl: 'https://www.youtube.com/watch?v=-sB12gk9ESA',
      thumb: 'assets/images/hero_bg.jpg',
      size: 'size-normal'
    },
    {
      id: 6,
      category: 'ecommerce',
      categoryLabel: 'eCommerce Ads',
      title: 'Rolex Cosmograph Daytona Commercial',
      desc: 'Luxury product commercial with macro lens stabilization, 3D reflection passes, and gold grading.',
      duration: '1:00',
      views: '2.1M Views',
      videoUrl: 'https://www.youtube.com/watch?v=0aeewxUzKjo',
      thumb: 'assets/images/shortform_thumb.jpg',
      size: 'size-normal'
    },
    {
      id: 7,
      category: 'color-grade',
      categoryLabel: 'Color Grading',
      title: 'How I Color Grade my Videos in DaVinci Resolve',
      desc: 'DaVinci Resolve color grading showcase converting LOG footage into filmic Rec.709 warmth.',
      duration: '15:20',
      views: '540K Views',
      videoUrl: 'https://www.youtube.com/watch?v=gSMyVLQojdE',
      thumb: 'assets/images/football_thumb.jpg',
      size: 'size-wide'
    },
    {
      id: 8,
      category: 'anime',
      categoryLabel: 'Anime Videos',
      title: 'Darkside「AMV」Anime Mix',
      desc: 'Precision frame-by-frame beat sync with glow effects and audio visualizer overlays.',
      duration: '3:45',
      views: '5.2M Views',
      videoUrl: 'https://www.youtube.com/watch?v=zQGQLEE1nQs',
      thumb: 'assets/images/shortform_thumb.jpg',
      size: 'size-normal'
    },
    {
      id: 9,
      category: 'ads',
      categoryLabel: 'Advertisements',
      title: 'Best SaaS Product Launch Ad Video | LangEase',
      desc: 'High-converting SaaS product launch video ad with UI callouts and dynamic kinetic text.',
      duration: '1:15',
      views: '1.8M Views',
      videoUrl: 'https://www.youtube.com/watch?v=SgmuplXU2iY',
      thumb: 'assets/images/hero_bg.jpg',
      size: 'size-normal'
    }
  ];

  const masonryGrid = document.querySelector('.masonry-grid');

  function renderMasonry(filter = 'all') {
    if (!masonryGrid) return;
    masonryGrid.innerHTML = '';

    const filtered = filter === 'all' ? portfolioData : portfolioData.filter(item => item.category === filter);

    filtered.forEach(item => {
      const card = document.createElement('div');
      card.className = `portfolio-card ${item.size} show tilt-card`;
      card.setAttribute('data-category', item.category);
      card.setAttribute('data-video', item.videoUrl);
      card.setAttribute('data-title', item.title);
      card.setAttribute('data-desc', item.desc);

      card.innerHTML = `
        <div class="portfolio-thumb-box">
          <img src="${item.thumb}" alt="${item.title}" class="portfolio-thumb" loading="lazy">
          <span class="portfolio-category-tag">${item.categoryLabel}</span>
          <span class="portfolio-duration-tag">${item.duration}</span>
          <div class="portfolio-play-overlay">
            <div class="card-play-btn">▶</div>
          </div>
        </div>
        <div class="portfolio-details">
          <div>
            <h3 class="portfolio-title">${item.title}</h3>
            <p class="portfolio-desc-short">${item.desc}</p>
          </div>
          <div class="portfolio-meta">
            <span class="portfolio-stat">👁 ${item.views}</span>
            <span>Watch Preview ➔</span>
          </div>
        </div>
      `;

      masonryGrid.appendChild(card);
    });

    initTiltCards();
  }

  renderMasonry('all');

  // Segmented Filter Button Event Listeners
  const segBtns = document.querySelectorAll('.seg-btn');
  segBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      segBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filterValue = btn.getAttribute('data-filter');
      renderMasonry(filterValue);
    });
  });

  /* -------------------------------------------------------------------------- */
  /* 9. YouTube Video Lightbox Player Modal                                     */
  /* -------------------------------------------------------------------------- */
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxVideoWrapper = document.querySelector('.lightbox-video-wrapper');
  const lightboxTitle = document.querySelector('.lightbox-title');
  const lightboxDesc = document.querySelector('.lightbox-desc');
  const lightboxCloseBtn = document.querySelector('.lightbox-close-btn');

  function getYouTubeId(url) {
    if (!url) return 'ZD7OYFFamKo';
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : 'ZD7OYFFamKo';
  }

  const openLightbox = (url, title, desc) => {
    if (!lightboxModal || !lightboxVideoWrapper) return;

    const videoId = getYouTubeId(url);
    const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&enablejsapi=1`;

    lightboxVideoWrapper.innerHTML = `
      <iframe 
        src="${embedUrl}" 
        title="${title || 'Editkaro.in Video Showcase'}" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
        allowfullscreen 
        style="width:100%; height:100%; border:none; display:block;">
      </iframe>
    `;

    if (lightboxTitle) lightboxTitle.textContent = title || "Video Preview";
    if (lightboxDesc) lightboxDesc.textContent = desc || "Editkaro.in Video Portfolio Project";

    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    if (lightboxVideoWrapper) {
      lightboxVideoWrapper.innerHTML = '';
    }
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-video]');
    if (trigger) {
      e.preventDefault();
      const videoUrl = trigger.getAttribute('data-video');
      const title = trigger.getAttribute('data-title');
      const desc = trigger.getAttribute('data-desc');
      if (videoUrl) {
        openLightbox(videoUrl, title, desc);
      }
    }
  });

  lightboxCloseBtn?.addEventListener('click', closeLightbox);

  lightboxModal?.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal?.classList.contains('active')) {
      closeLightbox();
    }
  });

  /* -------------------------------------------------------------------------- */
  /* 10. Metric Ribbon Counter Animation                                       */
  /* -------------------------------------------------------------------------- */
  const ribbonCounters = document.querySelectorAll('.ribbon-num');

  const startRibbonCounters = () => {
    ribbonCounters.forEach(counter => {
      const target = parseFloat(counter.getAttribute('data-target'));
      const duration = 2000;
      const stepTime = 20;
      const steps = duration / stepTime;
      const increment = target / steps;
      let current = 0;

      const updateCounter = () => {
        current += increment;
        if (current >= target) {
          counter.textContent = target % 1 === 0 ? target : target.toFixed(1);
          counter.textContent += counter.getAttribute('data-suffix') || '';
        } else {
          counter.textContent = current % 1 === 0 ? Math.floor(current) : current.toFixed(1);
          counter.textContent += counter.getAttribute('data-suffix') || '';
          setTimeout(updateCounter, stepTime);
        }
      };

      updateCounter();
    });
  };

  let ribbonAnimated = false;
  const observerOptions = { threshold: 0.3 };

  const ribbonObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !ribbonAnimated) {
        startRibbonCounters();
        ribbonAnimated = true;
      }
    });
  }, observerOptions);

  const ribbonSection = document.querySelector('.metric-ribbon');
  if (ribbonSection) ribbonObserver.observe(ribbonSection);

  /* -------------------------------------------------------------------------- */
  /* 11. Google Sheets Submission Engine & LocalStorage Fallback                */
  /* -------------------------------------------------------------------------- */
  const sendToGoogleSheets = async (payload) => {
    try {
      if (GOOGLE_SHEETS_SCRIPT_URL && !GOOGLE_SHEETS_SCRIPT_URL.includes("YOUR_SCRIPT_ID_HERE")) {
        await fetch(GOOGLE_SHEETS_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }
    } catch (err) {
      console.warn("Google Sheets API endpoint offline. Storing submission locally:", err);
    }
  };

  // Newsletter Form Handler
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterToast = document.getElementById('newsletter-toast');

  newsletterForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletter-email');
    const submitBtn = newsletterForm.querySelector('button[type="submit"]');

    if (!emailInput || !emailInput.value) return;

    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>SUBSCRIBING...</span>`;

    const payload = {
      action: 'subscribe',
      email: emailInput.value,
      timestamp: new Date().toISOString()
    };

    const savedSubscribers = JSON.parse(localStorage.getItem('editkaro_subscribers') || '[]');
    savedSubscribers.push(payload);
    localStorage.setItem('editkaro_subscribers', JSON.stringify(savedSubscribers));

    await sendToGoogleSheets(payload);

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      newsletterForm.reset();

      if (newsletterToast) {
        newsletterToast.style.display = 'block';
        newsletterToast.textContent = '⚡ Welcome to Editkaro Studio Insiders! Your email has been registered.';
        setTimeout(() => { newsletterToast.style.display = 'none'; }, 6000);
      }
    }, 1000);
  });

  // Contact Form Handler
  const contactForm = document.getElementById('agency-contact-form');
  const formToast = document.getElementById('form-toast');

  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameVal = document.getElementById('client-name')?.value;
    const emailVal = document.getElementById('client-email')?.value;
    const phoneVal = document.getElementById('client-phone')?.value || 'Not provided';
    const serviceVal = document.getElementById('service-needed')?.value || 'General';
    const messageVal = document.getElementById('client-message')?.value;

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    if (!submitBtn) return;

    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>LOGGING INQUIRY...</span>`;

    const payload = {
      action: 'contact',
      name: nameVal,
      email: emailVal,
      phone: phoneVal,
      service: serviceVal,
      message: messageVal,
      timestamp: new Date().toISOString()
    };

    const savedInquiries = JSON.parse(localStorage.getItem('editkaro_inquiries') || '[]');
    savedInquiries.push(payload);
    localStorage.setItem('editkaro_inquiries', JSON.stringify(savedInquiries));

    await sendToGoogleSheets(payload);

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      contactForm.reset();

      if (formToast) {
        formToast.style.display = 'block';
        formToast.textContent = '⚡ Inquiry Received & Saved! Our studio desk will contact you within 2 hours.';
        setTimeout(() => { formToast.style.display = 'none'; }, 6000);
      }
    }, 1200);
  });

  /* -------------------------------------------------------------------------- */
  /* 12. Back to Top Floating Button Logic                                     */
  /* -------------------------------------------------------------------------- */
  const backToTopBtn = document.querySelector('.back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn?.classList.add('show');
    } else {
      backToTopBtn?.classList.remove('show');
    }
  });

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

});
