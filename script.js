document.addEventListener('DOMContentLoaded', () => {
  // Loading screen
  const loader = document.querySelector('.loading-screen');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 350);
  });

  // Theme mode
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle?.querySelector('.theme-icon');
  const savedTheme = localStorage.getItem('theme') || 'light';

  const applyTheme = (theme) => {
    document.body.setAttribute('data-theme', theme);
    themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
    localStorage.setItem('theme', theme);
  };

  applyTheme(savedTheme);

  themeToggle?.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(currentTheme);
  });

  // Navbar scroll state
  const header = document.querySelector('.site-header');
  const handleHeaderState = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  };
  handleHeaderState();
  window.addEventListener('scroll', handleHeaderState);

  // Mobile menu
  const menuToggle = document.querySelector('.menu-toggle');
  const navGroup = document.querySelector('.nav-group');
  const navLinks = document.querySelectorAll('.nav-links a');

  menuToggle?.addEventListener('click', () => {
    const isOpen = navGroup.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navGroup.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // Back to top button
  const backToTop = document.querySelector('.back-to-top');
  const toggleBackToTop = () => {
    backToTop.classList.toggle('visible', window.scrollY > 420);
  };
  toggleBackToTop();
  window.addEventListener('scroll', toggleBackToTop);

  // Reveal on scroll
  const revealItems = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));

  // FAQ accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const button = item.querySelector('.faq-question');
    button?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach((faq) => faq.classList.remove('active'));
      faqItems.forEach((faq) => {
        const q = faq.querySelector('.faq-question');
        q?.setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        item.classList.add('active');
        button.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Contact form demo
  const contactForm = document.querySelector('.contact-form');
  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('name')?.value.trim();
    if (!name) return;
    alert(`Cảm ơn ${name}! Yêu cầu của bạn đã được gửi thành công.`);
    contactForm.reset();
  });
});
