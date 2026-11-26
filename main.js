/* ============================================
   Demo Website - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ---------- Theme ----------
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  // ---------- Navbar scroll ----------
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  // ---------- Mobile menu ----------
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const overlay = document.querySelector('.overlay');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('open');
      overlay?.classList.toggle('show');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    overlay?.addEventListener('click', closeMobileMenu);
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  function closeMobileMenu() {
    hamburger?.classList.remove('active');
    mobileMenu?.classList.remove('open');
    overlay?.classList.remove('show');
    document.body.style.overflow = '';
  }

  // ---------- Theme toggle ----------
  document.querySelectorAll('.theme-toggle, #themeToggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      updateThemeIcon(next);
      showToast('تم با موفقیت تغییر کرد', 'success');
    });
  });

  function updateThemeIcon(theme) {
    document.querySelectorAll('.theme-toggle, #themeToggle').forEach(btn => {
      btn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
      btn.setAttribute('aria-label', theme === 'dark' ? 'حالت روشن' : 'حالت تاریک');
    });
  }

  // ---------- Live clock ----------
  const clockEl = document.querySelector('.live-clock');
  if (clockEl) {
    function updateClock() {
      const now = new Date();
      const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      clockEl.textContent = now.toLocaleDateString('fa-IR', options);
    }
    updateClock();
    setInterval(updateClock, 1000);
  }

  // ---------- Back to top ----------
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('show', window.scrollY > 400);
    });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---------- Scroll reveal ----------
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(el => observer.observe(el));
  }

  // ---------- Animated counters ----------
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-count'), 10);
          animateCounter(el, target);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));
  }

  function animateCounter(el, target) {
    const duration = 1800;
    const start = performance.now();
    const isPercent = el.textContent.includes('%');
    const suffix = el.getAttribute('data-suffix') || '';

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(ease * target);
      el.textContent = value.toLocaleString('fa-IR') + suffix;
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target.toLocaleString('fa-IR') + suffix;
    }
    requestAnimationFrame(update);
  }

  // ---------- Live search ----------
  const searchInput = document.querySelector('#liveSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      // Demo: filter feature cards or news
      document.querySelectorAll('[data-search]').forEach(item => {
        const text = item.getAttribute('data-search').toLowerCase();
        item.style.display = text.includes(q) || !q ? '' : 'none';
      });
    });
  }

  // ---------- Contact form validation ----------
  const contactForm = document.querySelector('#contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const name = contactForm.querySelector('#name');
      const email = contactForm.querySelector('#email');
      const message = contactForm.querySelector('#message');

      [name, email, message].forEach(field => {
        field.classList.remove('error');
        if (!field.value.trim()) {
          field.classList.add('error');
          valid = false;
        }
      });

      if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.classList.add('error');
        valid = false;
      }

      if (valid) {
        showToast('پیام شما با موفقیت ارسال شد! (نمایشی)', 'success');
        contactForm.reset();
      } else {
        showToast('لطفاً فیلدهای الزامی را تکمیل کنید', 'error');
      }
    });
  }

  // ---------- Login / Register forms ----------
  const loginForm = document.querySelector('#loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = loginForm.querySelector('#loginEmail').value;
      const pass = loginForm.querySelector('#loginPass').value;
      if (email && pass) {
        showToast('ورود موفقیت‌آمیز! در حال انتقال...', 'success');
        setTimeout(() => {
          window.location.href = 'dashboard.html';
        }, 1200);
      } else {
        showToast('ایمیل و رمز عبور را وارد کنید', 'error');
      }
    });
  }

  const registerForm = document.querySelector('#registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = registerForm.querySelector('#regName').value;
      const email = registerForm.querySelector('#regEmail').value;
      const pass = registerForm.querySelector('#regPass').value;
      if (name && email && pass) {
        showToast('ثبت‌نام با موفقیت انجام شد!', 'success');
        setTimeout(() => {
          window.location.href = 'login.html';
        }, 1200);
      } else {
        showToast('لطفاً تمام فیلدها را پر کنید', 'error');
      }
    });
  }

  // ---------- Settings toggles ----------
  document.querySelectorAll('.toggle-switch').forEach(toggle => {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      const key = toggle.getAttribute('data-setting');
      if (key) {
        localStorage.setItem(key, toggle.classList.contains('active') ? '1' : '0');
        showToast('تنظیمات ذخیره شد', 'info');
      }
    });

    // Restore state
    const key = toggle.getAttribute('data-setting');
    if (key && localStorage.getItem(key) === '1') {
      toggle.classList.add('active');
    }
  });

  // ---------- Toast helper ----------
  window.showToast = function (message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-30px)';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  };

  // ---------- Demo notifications on load ----------
  if (document.body.classList.contains('home-page')) {
    setTimeout(() => {
      showToast('به وب‌سایت آزمایشی خوش آمدید! 🎉', 'info');
    }, 1500);
  }

  // ---------- Interactive cards click ----------
  document.querySelectorAll('.interactive-card').forEach(card => {
    card.addEventListener('click', () => {
      const title = card.querySelector('h3')?.textContent || 'کارت';
      showToast(`شما روی «${title}» کلیک کردید`, 'info');
    });
  });

  // ---------- Gallery lightbox simple ----------
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const title = item.querySelector('h4')?.textContent || 'تصویر';
      showToast(`گالری: ${title}`, 'info');
    });
  });
});
