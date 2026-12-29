(() => {
  const bar = document.getElementById('progress');
  const onScroll = () => {
    if (!bar) return;
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%';
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // share links point at the current page
  const url = encodeURIComponent(location.href), title = encodeURIComponent(document.title);
  document.querySelectorAll('[data-share="linkedin"]').forEach(a => a.href = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`);
  document.querySelectorAll('[data-share="mail"]').forEach(a => a.href = `mailto:?subject=${title}&body=${url}`);
  document.querySelectorAll('[data-share="copy"]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    navigator.clipboard?.writeText(location.href).then(() => { a.textContent = 'Ligação copiada ✓'; setTimeout(() => a.textContent = 'Copiar ligação', 2000); });
  }));
})();
