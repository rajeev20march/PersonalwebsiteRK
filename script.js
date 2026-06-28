/* ===== PARTICLE BACKGROUND ===== */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.color = Math.random() > 0.5 
        ? `rgba(212, 168, 83, ${this.opacity})` 
        : `rgba(99, 102, 241, ${this.opacity * 0.6})`;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
  }

  function initializeParticles() {
    const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000));
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 150) {
          const opacity = (1 - distance / 150) * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(212, 168, 83, ${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    drawConnections();
    animationId = requestAnimationFrame(animate);
  }

  resize();
  initializeParticles();
  animate();

  window.addEventListener('resize', () => {
    resize();
    initializeParticles();
  });
})();


/* ===== NAVBAR SCROLL EFFECT ===== */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // Active link highlighting
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = navLinks?.querySelector(`a[href="#${id}"]`);

      if (scrollY >= top && scrollY < top + height) {
        navLinks?.querySelectorAll('a').forEach(a => a.classList.remove('active'));
        if (link) link.classList.add('active');
      }
    });
  });
})();


/* ===== COUNTER ANIMATION ===== */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-count]');
  let triggered = false;

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'));
    const suffix = el.textContent.includes('+') ? '+' : '';
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !triggered) {
        triggered = true;
        counters.forEach(counter => animateCounter(counter));
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
})();


/* ===== SCROLL REVEAL ANIMATIONS ===== */
(function initReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => observer.observe(el));
})();


/* ===== SCROLL TO TOP ===== */
(function initScrollTop() {
  const btn = document.getElementById('scrollTopBtn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


/* ===== SMOOTH SCROLL FOR ANCHORS ===== */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();


/* ===== CONTACT FORM HANDLER ===== */
function handleFormSubmit(event) {
  event.preventDefault();

  const form = event.target;
  
  // Extract data
  const name = form.querySelector('#contact-name').value;
  const email = form.querySelector('#contact-email').value;
  const org = form.querySelector('#contact-org').value;
  const eventType = form.querySelector('#contact-type').value;
  const message = form.querySelector('#contact-message').value;
  
  // Construct Gmail web compose URL
  const recipient = 'rajeev20march@gmail.com';
  const subject = encodeURIComponent(`Invitation for ${eventType || 'Event'} from ${name}`);
  const body = encodeURIComponent(
    `Hello RK Rajeev,\n\n` +
    `I would like to invite you for a ${eventType || 'event'}.\n\n` +
    `Details:\n` +
    `- Name: ${name}\n` +
    `- Email: ${email}\n` +
    `- Organization: ${org || 'N/A'}\n\n` +
    `Message:\n${message}\n\n` +
    `Best regards,\n${name}`
  );
  
  // Create the base Gmail compose URL including authuser to force the specific account
  const composeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${body}&authuser=${encodeURIComponent(email)}`;
  
  // Force Google to prompt login or select the specific email address using AddSession
  const loginUrl = `https://accounts.google.com/AddSession?Email=${encodeURIComponent(email)}&continue=${encodeURIComponent(composeUrl)}`;
  
  // Open the login/compose flow in a new tab
  window.open(loginUrl, '_blank');

  // UI Feedback
  const submitBtn = form.querySelector('.form-submit');
  const originalContent = submitBtn.innerHTML;

  submitBtn.innerHTML = '<span class="btn-icon">✓</span> Redirecting to Gmail...';
  submitBtn.style.background = 'linear-gradient(135deg, #059669, #10b981)';
  submitBtn.disabled = true;

  setTimeout(() => {
    submitBtn.innerHTML = originalContent;
    submitBtn.style.background = '';
    submitBtn.disabled = false;
    // Don't reset the form automatically so they don't lose their data if popup is blocked
  }, 4000);
}


/* ===== PARALLAX EFFECT ON HERO ===== */
(function initParallax() {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;

  window.addEventListener('scroll', () => {
    const scroll = window.scrollY;
    if (scroll < window.innerHeight) {
      heroBg.style.transform = `translateY(${scroll * 0.3}px)`;
    }
  });
})();


/* ===== TYPING EFFECT ON HERO BADGE ===== */
(function initTypingEffect() {
  const badge = document.querySelector('.hero-badge');
  if (!badge) return;

  // Add a subtle glow pulse
  let glowIntensity = 0;
  let glowDirection = 1;

  function animateGlow() {
    glowIntensity += 0.01 * glowDirection;
    if (glowIntensity >= 1) glowDirection = -1;
    if (glowIntensity <= 0) glowDirection = 1;

    badge.style.boxShadow = `0 0 ${20 * glowIntensity}px rgba(212, 168, 83, ${0.1 * glowIntensity})`;
    requestAnimationFrame(animateGlow);
  }

  animateGlow();
})();


/* ===== TILT EFFECT ON CARDS ===== */
(function initTiltEffect() {
  const cards = document.querySelectorAll('.topic-card, .impact-card, .book-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / centerY * -3;
      const rotateY = (x - centerX) / centerX * 3;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();
