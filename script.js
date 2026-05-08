(() => {
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  const floatingCta = document.querySelector('.floating-cta');

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('is-open');
    nav.classList.toggle('is-open');
  });

  nav?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      hamburger?.classList.remove('is-open');
      nav.classList.remove('is-open');
    });
  });

  const onScroll = () => {
    if (window.scrollY > 600) {
      floatingCta?.classList.add('is-visible');
    } else {
      floatingCta?.classList.remove('is-visible');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const sections = document.querySelectorAll(
    '.strengths, .stories, .flow, .pricing, .message, .salon, .contact, .news'
  );
  sections.forEach((s) => s.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-shown');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-shown'));
  }

  const form = document.getElementById('contactForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    if (!data.name || !data.email) {
      alert('お名前とメールアドレスをご入力ください。');
      return;
    }
    alert('お問い合わせありがとうございます。\n担当者より2営業日以内にご連絡いたします。');
    form.reset();
  });
})();
