/* ═══════════════════════════════════════════
   ARYAN MALIK PORTFOLIO — JAVASCRIPT
   ═══════════════════════════════════════════ */

(() => {
  'use strict';

  /* ── Loader ── */
  const loader = document.getElementById('loader');
  const loaderBar = document.getElementById('loaderBar');
  const loaderPercent = document.getElementById('loaderPercent');
  let progress = 0;

  const loaderInterval = setInterval(() => {
    progress += Math.random() * 12;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loaderInterval);
      loaderBar.style.width = '100%';
      loaderPercent.textContent = '100%';
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.cursor = 'none';
        initAnimations();
      }, 400);
    }
    loaderBar.style.width = progress + '%';
    loaderPercent.textContent = Math.floor(progress) + '%';
  }, 60);

  /* ── Custom Cursor ── */
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  const animateRing = () => {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  };
  animateRing();

  document.querySelectorAll('a, button, .project-card, .skill-tag, .about-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.width = '60px';
      ring.style.height = '60px';
      ring.style.borderColor = 'rgba(167,139,250,0.7)';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.width = '40px';
      ring.style.height = '40px';
      ring.style.borderColor = 'rgba(167,139,250,0.5)';
    });
  });

  /* ── Navbar Scroll ── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  /* ── Mobile Menu ── */
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  let menuOpen = false;

  menuBtn.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);
    const spans = menuBtn.querySelectorAll('span');
    if (menuOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      menuOpen = false;
      mobileMenu.classList.remove('open');
      const spans = menuBtn.querySelectorAll('span');
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });

  /* ── Typewriter ── */
  const roles = [
    'Full Stack Developer',
    'UI / UX Enthusiast',
    'Problem Solver',
    'TypeScript Developer',
    'React Engineer',
    'Open Source Contributor',
  ];
  let roleIdx = 0, charIdx = 0, typing = true;
  const typeEl = document.getElementById('typewriter');

  const typeLoop = () => {
    const current = roles[roleIdx];
    if (typing) {
      typeEl.textContent = current.slice(0, charIdx++);
      if (charIdx > current.length) {
        typing = false;
        setTimeout(typeLoop, 2000);
        return;
      }
      setTimeout(typeLoop, 55);
    } else {
      typeEl.textContent = current.slice(0, charIdx--);
      if (charIdx < 0) {
        typing = true;
        charIdx = 0;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(typeLoop, 300);
        return;
      }
      setTimeout(typeLoop, 30);
    }
  };

  /* ── Age Counter ── */
  const DOB = new Date('2006-01-23T00:00:00+05:30');
  const ageYears = document.getElementById('ageYears');
  const ageMonths = document.getElementById('ageMonths');
  const ageDays = document.getElementById('ageDays');
  const ageHours = document.getElementById('ageHours');
  const ageSeconds = document.getElementById('ageSeconds');

  const pad = (n) => String(Math.floor(n)).padStart(2, '0');

  const updateAge = () => {
    const now = new Date();
    let years = now.getFullYear() - DOB.getFullYear();
    let months = now.getMonth() - DOB.getMonth();
    let days = now.getDate() - DOB.getDate();
    let hours = now.getHours() - DOB.getHours();
    let minutes = now.getMinutes() - DOB.getMinutes();
    let secs = now.getSeconds() - DOB.getSeconds();

    if (secs < 0) { secs += 60; minutes--; }
    if (minutes < 0) { minutes += 60; hours--; }
    if (hours < 0) { hours += 24; days--; }
    if (days < 0) {
      const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      days += prevMonth.getDate();
      months--;
    }
    if (months < 0) { months += 12; years--; }

    ageYears.textContent = pad(years);
    ageMonths.textContent = pad(months);
    ageDays.textContent = pad(days);
    ageHours.textContent = pad(hours);
    ageSeconds.textContent = pad(secs);
  };

  /* ── Scroll Reveal ── */
  const initAnimations = () => {
    typeLoop();
    updateAge();
    setInterval(updateAge, 1000);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Animate bars if they exist inside
          const bars = entry.target.querySelectorAll('.bar-fill[data-width]');
          bars.forEach(bar => {
            bar.style.width = bar.getAttribute('data-width') + '%';
          });
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
      observer.observe(el);
    });

    // Also observe bar fills that might be in already-visible sections
    const barObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.getAttribute('data-width') + '%';
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('.bar-fill[data-width]').forEach(bar => {
      barObserver.observe(bar);
    });
  };

  /* ── Contact Form ── */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  contactForm && contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.getElementById('sendBtn');
    const original = btn.innerHTML;
    btn.innerHTML = '<span>Sending...</span>';
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = original;
      btn.disabled = false;
      contactForm.reset();
      formSuccess.classList.add('show');
      setTimeout(() => formSuccess.classList.remove('show'), 5000);
    }, 1200);
  });

  /* ── Smooth Active Nav ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}`
            ? 'var(--text-primary)'
            : '';
        });
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(section => activeObserver.observe(section));

  /* ── Parallax Orbs ── */
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        document.querySelector('.hero-orb-1').style.transform =
          `translateY(${scrollY * 0.15}px)`;
        document.querySelector('.hero-orb-2').style.transform =
          `translateY(${scrollY * -0.1}px)`;
        ticking = false;
      });
      ticking = true;
    }
  });

  /* ── Project Card Tilt Effect ── */
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-6px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

})();
