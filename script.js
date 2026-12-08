(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  document.getElementById('yr').textContent = new Date().getFullYear();

  // Placeholder instead of broken images
  document.querySelectorAll('img[data-ph]').forEach(img => {
    const swap = () => {
      const d = document.createElement('div');
      d.className = 'ph'; d.textContent = img.dataset.ph; d.setAttribute('role', 'img');
      d.setAttribute('aria-label', img.alt || img.dataset.ph);
      img.replaceWith(d);
    };
    if (img.complete && img.naturalWidth === 0) swap(); else img.addEventListener('error', swap);
  });

  // Split headlines into words for 3D reveal
  document.querySelectorAll('.split').forEach(h => {
    h.innerHTML = h.innerHTML.split(/(<br>)/).map(part => part === '<br>' ? part :
      part.trim().split(/\s+/).map((w, i) => `<span class="w"><span style="transition-delay:${i * 70}ms">${w}</span></span>`).join(' ')
    ).join('');
  });

  // Scroll reveals
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .18 });
  document.querySelectorAll('.reveal,.split').forEach((el, i) => {
    if (el.parentElement.classList.contains('statements')) el.style.transitionDelay = (i % 4) * 120 + 'ms';
    io.observe(el);
  });

  // Nav: solid on scroll, active section, mobile menu
  const nav = document.getElementById('nav'), links = document.getElementById('links'), burger = document.getElementById('burger');
  const navLinks = [...links.querySelectorAll('a')];
  const setMenu = open => { links.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); document.body.style.overflow = open ? 'hidden' : ''; };
  burger.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  navLinks.forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

  const secIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section').forEach(s => secIO.observe(s));

  // Parallax + nav state on scroll
  const scene = document.getElementById('scene'), stage = document.getElementById('stage');
  let mx = 0, my = 0, sy = 0, ticking = false;
  const render = () => {
    ticking = false;
    nav.classList.toggle('solid', scrollY > 40);
    if (!reduce) scene.style.transform = `translateY(${sy * .25}px) rotateX(${-my * 14}deg) rotateY(${mx * 18}deg)`;
  };
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(render); } };
  addEventListener('scroll', () => { sy = scrollY; queue(); }, { passive: true });
  render();

  if (reduce || !fine) return;

  // Hero mouse depth
  document.querySelector('.hero').addEventListener('mousemove', e => {
    const r = stage.getBoundingClientRect();
    mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; queue();
  });

  // Card tilt
  document.querySelectorAll('.tilt').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 10}deg)`;
    });
    el.addEventListener('mouseleave', () => el.style.transform = '');
  });
})();
