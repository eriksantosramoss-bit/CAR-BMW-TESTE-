/**
 * APEX AUTO - MODERN AUTOMOTIVE DETAILING INTERACTIONS
 * Autoplay handling, Before/After Slider, Sound HUD, Cinema Focus, and WhatsApp Generator
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Hero Video Element & Autoplay Assurance
  const heroVideo = document.getElementById('heroVideo');
  const btnSoundToggle = document.getElementById('btnSoundToggle');
  const soundStatusText = document.getElementById('soundStatusText');
  const btnFocusMode = document.getElementById('btnFocusMode');

  if (heroVideo) {
    // Explicitly guarantee muted autoplay compliance
    heroVideo.muted = true;
    heroVideo.play().catch((err) => {
      console.warn('Autoplay bloqueado pelo navegador, aguardando interação do usuário:', err);
    });

    // Sound toggle control
    if (btnSoundToggle) {
      btnSoundToggle.addEventListener('click', () => {
        heroVideo.muted = !heroVideo.muted;
        if (heroVideo.muted) {
          btnSoundToggle.classList.remove('sound-active');
          soundStatusText.textContent = 'Áudio Mudo';
        } else {
          btnSoundToggle.classList.add('sound-active');
          soundStatusText.textContent = 'Som Ativo';
          heroVideo.play();
        }
      });
    }

    // Cinema Mode: Full Focus on the BMW Car
    if (btnFocusMode) {
      btnFocusMode.addEventListener('click', () => {
        document.body.classList.toggle('cinema-mode');
        const isCinema = document.body.classList.contains('cinema-mode');
        btnFocusMode.querySelector('.hud-text').textContent = isCinema ? 'Sair do Foco' : 'Foco no Carro';
      });
    }
  }

  // 2. Sticky Navbar Glassmorphism & Floating WhatsApp on Scroll
  const navbar = document.getElementById('navbar');
  const floatingWa = document.querySelector('.floating-whatsapp-container');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    if (scrollPos > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    // Reveal floating WhatsApp button after scrolling past hero
    if (scrollPos > 240) {
      floatingWa?.classList.add('visible');
    } else {
      floatingWa?.classList.remove('visible');
    }
  }, { passive: true });

  // 3. Mobile Navigation Menu Toggle with Hamburger Animation & Body Lock
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  if (mobileToggle && navMenu) {
    const toggleMenu = (open) => {
      const shouldOpen = open !== undefined ? open : !navMenu.classList.contains('mobile-open');
      navMenu.classList.toggle('mobile-open', shouldOpen);
      mobileToggle.classList.toggle('active', shouldOpen);
      document.body.classList.toggle('menu-open', shouldOpen);
      mobileToggle.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
    };

    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    // Close mobile menu when a link is clicked
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        toggleMenu(false);
      });
    });

    // Close when clicking outside on mobile
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('mobile-open') && !navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
        toggleMenu(false);
      }
    });
  }

  // 4. Interactive Before & After Paint Correction Slider
  const comparisonSlider = document.getElementById('comparisonSlider');
  const afterLayer = document.getElementById('afterLayer');
  const sliderHandle = document.getElementById('sliderHandle');

  if (comparisonSlider && afterLayer && sliderHandle) {
    let isDragging = false;

    const setSliderPosition = (clientX) => {
      const rect = comparisonSlider.getBoundingClientRect();
      const offsetX = clientX - rect.left;
      let percentage = (offsetX / rect.width) * 100;
      percentage = Math.max(0, Math.min(100, percentage));

      comparisonSlider.style.setProperty('--slider-pct', `${percentage}%`);
    };

    // Mouse events
    comparisonSlider.addEventListener('mousedown', (e) => {
      isDragging = true;
      setSliderPosition(e.clientX);
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      setSliderPosition(e.clientX);
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
    });

    // Touch events for mobile responsiveness
    comparisonSlider.addEventListener('touchstart', (e) => {
      isDragging = true;
      if (e.touches.length > 0) {
        setSliderPosition(e.touches[0].clientX);
      }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!isDragging || e.touches.length === 0) return;
      setSliderPosition(e.touches[0].clientX);
    }, { passive: true });

    window.addEventListener('touchend', () => {
      isDragging = false;
    });
  }

  // 5. Scroll Reveal Animations with Intersection Observer
  const revealElements = document.querySelectorAll('.reveal-item, .reveal-card, .stat-card, .protocol-step');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '40px 0px 40px 0px',
      threshold: 0.05
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    // Fallback if browser doesn't support IntersectionObserver
    revealElements.forEach(el => el.classList.add('revealed'));
  }

  // Initial trigger for hero items
  setTimeout(() => {
    document.querySelectorAll('.hero-section .reveal-item').forEach(el => {
      el.classList.add('revealed');
    });
  }, 150);

  // 6. Interactive WhatsApp Quote Calculator
  const vehicleBtns = document.querySelectorAll('#vehicleSelector .pill-btn');
  const treatmentBtns = document.querySelectorAll('#treatmentSelector .pill-btn');
  const btnSendQuoteWhatsapp = document.getElementById('btnSendQuoteWhatsapp');

  let selectedVehicle = 'Sedan / Coupe Esportivo (Ex: BMW M3)';
  let selectedTreatment = 'Vitrificação Cerâmica 9H + Correção de Pintura';

  vehicleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      vehicleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedVehicle = btn.getAttribute('data-vehicle');
    });
  });

  treatmentBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      treatmentBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedTreatment = btn.getAttribute('data-treatment');
    });
  });

  if (btnSendQuoteWhatsapp) {
    btnSendQuoteWhatsapp.addEventListener('click', () => {
      const message = `Olá! Gostaria de um orçamento técnico na Apex Auto.\n\n🚗 Veículo: ${selectedVehicle}\n✨ Tratamento: ${selectedTreatment}\n\nPoderiam me passar detalhes sobre disponibilidade e valores?`;
      const encodedMsg = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/5511999999999?text=${encodedMsg}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }
});
