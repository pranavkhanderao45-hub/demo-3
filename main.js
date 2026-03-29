/* =============================================
   KISANSETU – GLOBAL JAVASCRIPT
   ============================================= */

// ===== LANGUAGE SYSTEM =====
let currentLang = localStorage.getItem('kisansetu_lang') || 'en';

function switchLang(lang) {
  currentLang = lang;
  localStorage.setItem('kisansetu_lang', lang);
  applyLang();
}

function applyLang() {
  document.querySelectorAll('[data-lang]').forEach(el => {
    el.hidden = el.getAttribute('data-lang') !== currentLang;
  });
  // Sync select
  const sel = document.getElementById('langSelect');
  if (sel) sel.value = currentLang;
}

// ===== NAVBAR SCROLL =====
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ===== MOBILE MENU =====
function toggleMobileMenu() {
  const links = document.getElementById('navLinks');
  if (links) links.classList.toggle('open');
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.feature-card, .testimonial-card, .kpi-card, .crop-card, .product-card, .equip-card, .learn-card, .post-card').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

// ===== TOAST NOTIFICATIONS =====
function showToast(icon, title, msg, duration = 4000) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="toast-icon">${icon}</span>
    <div class="toast-body">
      <div class="toast-title">${title}</div>
      <div class="toast-msg">${msg}</div>
    </div>
    <span class="toast-close" onclick="this.closest('.toast').remove()">✕</span>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ===== MODAL =====
function openModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.add('open');
}

function closeModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.remove('open');
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('open');
  }
});

// Close modal on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
  }
});

// ===== ACTIVE NAV =====
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === path || (path === '' && href === 'index.html'));
  });
}

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current).toLocaleString();
  }, 16);
}

function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-target]').forEach(el => observer.observe(el));
}

// ===== FILTER CHIPS =====
function initFilterChips() {
  document.querySelectorAll('.filter-chips-group').forEach(group => {
    group.querySelectorAll('.filter-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        group.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        // Custom event for filtering
        group.dispatchEvent(new CustomEvent('filterChange', { detail: chip.dataset.filter }));
      });
    });
  });
}

// ===== FLOATING NOTIFICATION (demo) =====
function demoNotifications() {
  const msgs = [
    { icon: '🌧️', title: 'Rain Alert', msg: 'Heavy rain expected in next 6 hours. Cover your crops!' },
    { icon: '📈', title: 'Price Alert', msg: 'Wheat prices rose 2.1% in Pune mandi today.' },
    { icon: '🛒', title: 'New Order', msg: 'Buyer from Delhi placed an order for 50kg tomatoes.' },
  ];
  let i = 0;
  setTimeout(() => {
    const m = msgs[i % msgs.length];
    showToast(m.icon, m.title, m.msg);
    i++;
  }, 3000);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  applyLang();
  initNavbar();
  initScrollReveal();
  initCounters();
  initFilterChips();

  // Only show demo notifications on a few pages
  const page = window.location.pathname.split('/').pop();
  if (!page || page === 'index.html' || page === 'dashboard.html') {
    demoNotifications();
  }

  setActiveNav();
});
