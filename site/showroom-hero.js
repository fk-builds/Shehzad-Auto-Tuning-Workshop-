(() => {
  const root = document.querySelector('[data-showroom-hero]');
  if (!root) return;
  const stage = root.querySelector('[data-showroom-stage]');
  const slots = [...root.querySelectorAll('[data-slot]')];
  const title = root.querySelector('[data-showroom-title]');
  const live = root.querySelector('[data-showroom-live]');
  const slides = [
    ['Computerized Diagnostics', '#b32639'],
    ['Engine Tuning', '#b38332'],
    ['EFI Service', '#354d78'],
    ['Injector Cleaning', '#315a53']
  ];
  const duration = 1400, hold = 2000;
  let pos = 0, from = 0, to = 0, started = 0, frame = 0, timer = 0, drag = null;
  const mod = n => ((n % slides.length) + slides.length) % slides.length;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function ease(x) {
    let lo = 0, hi = 1;
    for (let i = 0; i < 24; i++) {
      const t = (lo + hi) / 2;
      const y = 3 * (1 - t) * t * t * .98 + t * t * t;
      if (y < x) lo = t; else hi = t;
    }
    const t = (lo + hi) / 2;
    return 3 * (1 - t) * t * t * .98 + t * t * t;
  }
  function render() {
    const center = Math.round(pos);
    slots.forEach(el => {
      const index = center + Number(el.dataset.slot);
      const [name, color] = slides[mod(index)];
      const distance = index - pos;
      const scale = 1 - .403226 * Math.min(1, Math.abs(distance));
      const shift = distance * 72;
      el.style.transform = `translate(calc(-50% + ${shift}vw), -50%) scale(${scale})`;
      el.style.opacity = String(1 - .25 * Math.min(1, Math.abs(distance)));
      el.style.filter = `blur(${4.5 * Math.min(1, Math.abs(distance))}px)`;
      el.querySelector('.showroom-placeholder').style.background = `linear-gradient(135deg, ${color}bb, rgba(15,18,22,.22) 72%), linear-gradient(0deg, rgba(0,0,0,.45), transparent)`;
      el.querySelector('b').textContent = `${name.toUpperCase()} IMAGE SLOT`;
      el.querySelector('small').textContent = `Replace with your ${name.toLowerCase()} photo`;
    });
    const whole = Math.floor(pos), fraction = pos - whole;
    const a = slides[mod(whole)][1], b = slides[mod(whole + 1)][1];
    const rgb = h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16));
    const ca = rgb(a), cb = rgb(b);
    const mixed = ca.map((v, k) => Math.round(v + (cb[k] - v) * fraction));
    root.style.background = `linear-gradient(180deg, rgb(${mixed.map(v => Math.round(v * .3)).join(',')}) 0%, rgb(${mixed.join(',')}) 34%, #c6c7c8 100%)`;
    title.textContent = slides[mod(Math.round(pos))][0];
  }
  function schedule() {
    clearTimeout(timer);
    if (!document.hidden && !drag) timer = setTimeout(() => move(Math.round(pos) + 1), hold);
  }
  function move(target, now = performance.now()) {
    clearTimeout(timer);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { pos = Math.round(target); render(); schedule(); return; }
    from = pos; to = target; started = now; cancelAnimationFrame(frame);
    function tick(time) {
      const x = clamp((time - started) / duration, 0, 1);
      pos = from + (to - from) * ease(x); render();
      if (x < 1) frame = requestAnimationFrame(tick);
      else { pos = to; render(); schedule(); }
    }
    frame = requestAnimationFrame(tick);
  }
  function step(delta) {
    if (drag) return;
    move(Math.round(pos) + delta);
    live.textContent = slides[mod(Math.round(pos) + delta)][0];
  }
  root.querySelector('[data-showroom-prev]').addEventListener('click', () => step(-1));
  root.querySelector('[data-showroom-next]').addEventListener('click', () => step(1));
  stage.addEventListener('pointerdown', e => {
    if (e.button !== undefined && e.button !== 0) return;
    clearTimeout(timer); cancelAnimationFrame(frame);
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, base: pos, active: false };
    try { stage.setPointerCapture(e.pointerId); } catch (_) {}
  });
  stage.addEventListener('pointermove', e => {
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x;
    if (!drag.active && Math.abs(dx) > 5 && Math.abs(dx) > Math.abs(e.clientY - drag.y)) {
      drag.active = true; stage.classList.add('is-dragging');
    }
    if (drag.active) { pos = drag.base - dx / Math.max(220, stage.clientWidth * .54); render(); }
  });
  function release(e) {
    if (!drag || drag.id !== e.pointerId) return;
    const active = drag.active; drag = null; stage.classList.remove('is-dragging');
    if (active) move(Math.round(pos)); else schedule();
  }
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(type => stage.addEventListener(type, release));
  document.addEventListener('visibilitychange', () => { clearTimeout(timer); if (!document.hidden) schedule(); });
  render(); schedule();
})();