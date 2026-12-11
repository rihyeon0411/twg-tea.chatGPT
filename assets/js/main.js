(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    nav.classList.toggle('open', open);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open'); toggle?.setAttribute('aria-expanded', 'false');
  }));

  // Category controls filter the displayed signature products.
  document.querySelectorAll('.filter').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelector('.filter.active')?.classList.remove('active');
      button.classList.add('active');
      const category = button.dataset.filter;
      document.querySelectorAll('.signature-grid .product-card').forEach(card => {
        const show = category === 'all' || card.dataset.category.split(' ').includes(category);
        card.hidden = !show;
      });
    });
  });

  // Soft reveal animation; content remains visible when reduced motion is preferred.
  const targets = document.querySelectorAll('.section-heading, .product-card, .moment-copy, .story-copy, .footer-top');
  targets.forEach(el => el.classList.add('reveal'));
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    targets.forEach(el => observer.observe(el));
  } else targets.forEach(el => el.classList.add('is-visible'));
})();
