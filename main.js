// ===================== NAVBAR =====================
(function(){
  const nav = document.getElementById('navbar');
  function checkScroll(){
    nav.classList.toggle('solid', window.scrollY > 60);
  }
  window.addEventListener('scroll', checkScroll);
  checkScroll();

  // Active link
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if(a.getAttribute('href') === path) a.classList.add('active');
  });

  // Hamburger
  const ham = document.getElementById('hamburger');
  const mob = document.getElementById('mobileNav');
  if(ham && mob){
    ham.addEventListener('click', () => mob.classList.add('open'));
    document.querySelector('.mob-close')?.addEventListener('click', () => mob.classList.remove('open'));
    mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mob.classList.remove('open')));
  }

  // Theme
  const themeBtn = document.getElementById('themeBtn');
  let dark = localStorage.getItem('ct-theme') === 'dark';
  function applyTheme(){
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    if(themeBtn) themeBtn.textContent = dark ? '☀️' : '🌙';
  }
  applyTheme();
  themeBtn?.addEventListener('click', () => { dark = !dark; localStorage.setItem('ct-theme', dark?'dark':'light'); applyTheme(); });
})();

// ===================== REVEAL ON SCROLL =====================
(function(){
  const els = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
})();

// ===================== COUNT-UP =====================
(function(){
  const els = document.querySelectorAll('[data-count]');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(!e.isIntersecting || e.target._done) return;
      e.target._done = true;
      const target = +e.target.dataset.count;
      const suffix = e.target.dataset.suffix || '+';
      let cur = 0;
      const step = target / (1600/16);
      const iv = setInterval(() => {
        cur = Math.min(cur + step, target);
        e.target.textContent = (target >= 1000 ? Math.round(cur/1000)+'K' : Math.round(cur)) + suffix;
        if(cur >= target) clearInterval(iv);
      }, 16);
    });
  }, { threshold: 0.5 });
  els.forEach(el => obs.observe(el));
})();

// ===================== SHARED FOOTER SUBMIT =====================
function newsletterSubmit(btn){
  btn.textContent = '✓ Subscribed!';
  btn.style.background = 'var(--green)';
  setTimeout(() => { btn.textContent = 'Go'; btn.style.background = ''; }, 3000);
}
