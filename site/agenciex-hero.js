(() => {
  const hero = document.querySelector('[data-workshop-orbit-hero]');
  if (!hero) return;
  const stage = hero.querySelector('[data-orbit-stage]');
  const track = hero.querySelector('[data-orbit-track]');
  if (!stage || !track) return;

  const cards = Array.from(track.querySelectorAll('.orbit-card'));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const slots = 360 / Math.max(cards.length, 1);
  const speed = 0.055; // slow rotation in degrees per millisecond
  let angle = 0;
  let velocity = 0;
  let lastTime = 0;
  let pointerX = 0;
  let previousPointerX = 0;
  let dragging = false;
  let inView = true;
  let frame = 0;
  let entryStarted = false;

  const render = () => {
    track.style.transform = `rotateY(${angle.toFixed(3)}deg)`;
    const activeIndex = ((Math.round(-angle / slots) % cards.length) + cards.length) % cards.length;
    cards.forEach((card, index) => {
      const active = index === activeIndex;
      card.style.filter = active ? 'brightness(1)' : 'brightness(.76)';
      card.setAttribute('aria-current', active ? 'true' : 'false');
    });
  };

  const tick = (time) => {
    if (!inView) { frame = 0; return; }
    const dt = lastTime ? Math.min(time - lastTime, 34) : 16;
    lastTime = time;
    if (!dragging) {
      if (Math.abs(velocity) > .002) {
        angle += velocity * dt;
        velocity *= Math.pow(.94, dt / 16.67);
      } else if (!reduceMotion) {
        angle -= speed * dt;
      }
      render();
    }
    frame = window.requestAnimationFrame(tick);
  };

  const startLoop = () => {
    if (!frame && inView) { lastTime = 0; frame = window.requestAnimationFrame(tick); }
  };
  const startEntry = () => {
    if (entryStarted) return;
    entryStarted = true;
    hero.classList.add('is-ready');
    const percent = hero.querySelector('[data-load-percent]');
    const begin = performance.now();
    const duration = reduceMotion ? 0 : 1050;
    const count = (now) => {
      const progress = duration ? Math.min((now - begin) / duration, 1) : 1;
      if (percent) percent.innerHTML = `${String(Math.round(progress * 100)).padStart(2, '0')}<span>%</span>`;
      if (progress < 1) requestAnimationFrame(count);
    };
    requestAnimationFrame(count);
    startLoop();
  };

  const onPointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragging = true;
    pointerX = previousPointerX = event.clientX;
    velocity = 0;
    stage.classList.add('is-dragging');
    stage.setPointerCapture?.(event.pointerId);
  };
  const onPointerMove = (event) => {
    if (!dragging) return;
    const dx = event.clientX - pointerX;
    pointerX = event.clientX;
    angle += dx * .34;
    velocity = (event.clientX - previousPointerX) * .34 / 16;
    previousPointerX = event.clientX;
    render();
  };
  const onPointerUp = () => {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove('is-dragging');
    startLoop();
  };
  const onKeyDown = (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    angle += event.key === 'ArrowLeft' ? 28 : -28;
    velocity = event.key === 'ArrowLeft' ? 0.22 : -0.22;
    render();
    startLoop();
  };

  stage.addEventListener('pointerdown', onPointerDown);
  stage.addEventListener('pointermove', onPointerMove);
  stage.addEventListener('pointerup', onPointerUp);
  stage.addEventListener('pointercancel', onPointerUp);
  stage.addEventListener('lostpointercapture', onPointerUp);
  stage.addEventListener('keydown', onKeyDown);
  stage.addEventListener('dragstart', event => event.preventDefault());
  render();

  if ('IntersectionObserver' in window) {
    const heroObserver = new IntersectionObserver(entries => {
      inView = entries[0]?.isIntersecting ?? true;
      if (inView) { startEntry(); startLoop(); }
      else if (frame) { cancelAnimationFrame(frame); frame = 0; }
    }, { threshold: .12 });
    heroObserver.observe(hero);
  } else {
    startEntry();
  }

  const stats = document.querySelector('[data-agency-stats]');
  if (stats) {
    const statObserver = new IntersectionObserver(entries => {
      if (!entries[0]?.isIntersecting) return;
      statObserver.disconnect();
      stats.classList.add('is-visible');
      stats.querySelectorAll('[data-count]').forEach(el => {
        const target = Number(el.dataset.count || 0);
        const suffix = el.dataset.suffix || '';
        const pad = Number(el.dataset.pad || 0);
        const start = performance.now();
        const duration = reduceMotion ? 0 : 1000;
        const step = now => {
          const t = duration ? Math.min((now - start) / duration, 1) : 1;
          const eased = 1 - Math.pow(1 - t, 3);
          const n = Math.round(target * eased);
          el.textContent = `${String(n).padStart(pad, '0')}${suffix}`;
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: .25 });
    statObserver.observe(stats);
  }
})();
