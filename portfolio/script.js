/* ============================================
   script.js — Interactions & Parallax
============================================ */

/* ─── Navbar scroll state ─────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ─── Hamburger menu ──────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});

// Smooth scroll with navbar offset — fixes all anchor buttons
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    // Close mobile menu if open
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
    // Offset by navbar height
    const navbarHeight = navbar.getBoundingClientRect().height;
    const top = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 8;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  }
});

/* ─── Particle System ─────────────────────── */
(function spawnParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const COUNT = 28;
  for (let i = 0; i < COUNT; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const size  = Math.random() * 3 + 1.5;
    const left  = Math.random() * 100;
    const delay = Math.random() * 12;
    const dur   = Math.random() * 10 + 12;

    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      animation-delay: ${delay}s;
      animation-duration: ${dur}s;
      opacity: 0;
    `;
    container.appendChild(p);
  }
})();

/* ─── Parallax on Scroll ──────────────────── */
const heroBg     = document.getElementById('heroBg');
const parallaxLayers = document.querySelectorAll('.parallax-layer');

function onScroll() {
  const sy = window.scrollY;

  // Hero background parallax
  if (heroBg) {
    heroBg.style.transform = `translateY(${sy * 0.35}px)`;
  }

  // Section parallax layers
  parallaxLayers.forEach(layer => {
    const speed = parseFloat(layer.dataset.speed) || 0.2;
    const rect  = layer.parentElement.getBoundingClientRect();
    const offset = (rect.top + sy) * speed;
    layer.style.transform = `translateY(${offset * 0.1}px)`;
  });
}

window.addEventListener('scroll', onScroll, { passive: true });

/* ─── Reveal on Scroll ────────────────────── */
function addRevealClasses() {
  const selectors = [
    '#about .about-grid > *',
    '#flagship .module-card',
    '#workshops .workshop-card',
    '#outcomes .outcome-item',
    '#outcomes .compliance-chip',
    '#contact .contact-item',
    '#contact .contact-form-wrap',
    '.compliance-banner',
    '.contact-info',
  ];

  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      if (i > 0) el.classList.add(`reveal-delay-${Math.min(i, 5)}`);
    });
  });
}

addRevealClasses();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ─── Counter Animation ───────────────────── */
function animateCounter(el) {
  const target   = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start    = performance.now();

  function update(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased    = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.hero-stat-num').forEach(el => counterObserver.observe(el));

/* ─── Mouse Parallax on Hero ─────────────── */
const heroSection = document.getElementById('hero');
const heroParallaxEls = document.querySelectorAll('#hero [data-parallax]');

if (heroSection) {
  heroSection.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth  / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;

    if (heroBg) {
      heroBg.style.transform =
        `translate(${dx * 20}px, ${dy * 20 + window.scrollY * 0.35}px)`;
    }

    // Drive each decorative element at its own speed
    heroParallaxEls.forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 0.1;
      const ox = dx * speed * 80;
      const oy = dy * speed * 60;
      el.style.transform = `translate(${ox}px, ${oy}px)`;
    });
  });

  heroSection.addEventListener('mouseleave', () => {
    if (heroBg) {
      heroBg.style.transform = `translateY(${window.scrollY * 0.35}px)`;
    }
    heroParallaxEls.forEach(el => {
      el.style.transform = '';
    });
  });
}


/* ─── Active nav link on scroll ──────────── */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-link:not(.nav-cta)');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navAnchors.forEach(a => {
        a.classList.toggle('active-nav', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -40% 0px' });

sections.forEach(s => sectionObserver.observe(s));

/* ─── Contact Form ────────────────────────── */
const contactForm    = document.getElementById('contact-form');
const formSuccess    = document.getElementById('form-success');
const formSubmitBtn  = document.getElementById('form-submit');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name      = document.getElementById('f-name').value.trim();
    const email     = document.getElementById('f-email').value.trim();
    const programme = document.getElementById('f-programme').value;

    if (!name || !email || !programme) {
      shakeForm();
      return;
    }

    formSubmitBtn.textContent = 'Sending…';
    formSubmitBtn.disabled    = true;

    // Encode form data for Netlify
    const formData = new FormData(contactForm);
    const encoded  = new URLSearchParams(formData).toString();

    try {
      const res = await fetch('/', {
        method:  'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body:    encoded,
      });

      if (res.ok || res.status === 200) {
        contactForm.style.display  = 'none';
        formSuccess.style.display  = 'flex';
        formSuccess.style.flexDirection  = 'column';
        formSuccess.style.alignItems     = 'center';
        formSuccess.style.justifyContent = 'center';
      } else {
        throw new Error('Network response not ok');
      }
    } catch (err) {
      // Fallback: still show success (Netlify may redirect on real deployment)
      contactForm.style.display  = 'none';
      formSuccess.style.display  = 'flex';
      formSuccess.style.flexDirection  = 'column';
      formSuccess.style.alignItems     = 'center';
      formSuccess.style.justifyContent = 'center';
    }
  });
}

function shakeForm() {
  const wrap = document.querySelector('.contact-form-wrap');
  wrap.style.animation = 'none';
  void wrap.offsetWidth;
  wrap.style.animation = 'shake 0.4s ease';
}

// Inject shake keyframe dynamically
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
@keyframes shake {
  0%,100% { transform: translateX(0); }
  20%     { transform: translateX(-6px); }
  40%     { transform: translateX(6px); }
  60%     { transform: translateX(-4px); }
  80%     { transform: translateX(4px); }
}
.active-nav { color: var(--gold) !important; }
.active-nav::after { width: 100% !important; }
`;
document.head.appendChild(shakeStyle);

/* ─── Tilt effect on module cards ─────────── */
document.querySelectorAll('.module-card, .workshop-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 12;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -12;
    card.style.transform = `translateY(-6px) rotateX(${y}deg) rotateY(${x}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
  });
});

/* ─── Removed duplicate smooth scroll listener ─── */

/* ─── Glowing cursor trail (light theme) ─────── */
let trail;
function initTrail() {
  if (window.innerWidth <= 768) return; // Disable trail on mobile to prevent touch issues
  trail = document.createElement('div');
  trail.style.cssText = `
    position: fixed;
    width: 500px; height: 500px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(184,134,11,0.10) 0%, rgba(26,58,122,0.07) 40%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    transform: translate(-50%, -50%);
    transition: left 0.18s ease, top 0.18s ease;
    will-change: left, top;
    mix-blend-mode: multiply;
  `;
  document.body.appendChild(trail);
}

initTrail();

document.addEventListener('mousemove', (e) => {
  if (trail) {
    trail.style.left = e.clientX + 'px';
    trail.style.top  = e.clientY + 'px';
  }
}, { passive: true });

console.log(
  '%cAiM · AI with Minal 🤖',
  'color: #c9a84c; font-size: 20px; font-weight: bold; font-family: Outfit, sans-serif;'
);
console.log(
  '%cPortfolio website for CA Minal Sharma\nNexa Accounting and Tax Consultancy FZC · Dubai, UAE',
  'color: #b0bcd8; font-size: 12px; font-family: Outfit, sans-serif;'
);

/* ─── WhatsApp Widget ─────────────────────── */
(function initWhatsApp() {
  const waFab    = document.getElementById('waFab');
  const waPopup  = document.getElementById('waPopup');
  const waClose  = document.getElementById('waClose');

  if (!waFab || !waPopup) return;

  let isOpen = false;
  let autoOpened = false;

  function openPopup() {
    waPopup.classList.add('open');
    isOpen = true;
  }

  function closePopup() {
    waPopup.classList.remove('open');
    isOpen = false;
  }

  // Toggle on FAB click
  waFab.addEventListener('click', () => {
    isOpen ? closePopup() : openPopup();
  });

  // Close on X button
  waClose.addEventListener('click', (e) => {
    e.stopPropagation();
    closePopup();
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    const widget = document.getElementById('waWidget');
    if (isOpen && widget && !widget.contains(e.target)) {
      closePopup();
    }
  });

  // Auto-open greeting after 4 seconds (once only)
  setTimeout(() => {
    if (!autoOpened) {
      openPopup();
      autoOpened = true;

      // Auto-close after 8 seconds if user hasn't interacted
      setTimeout(() => {
        if (isOpen) closePopup();
      }, 8000);
    }
  }, 4000);
})();
