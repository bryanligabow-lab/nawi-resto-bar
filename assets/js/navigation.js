// Section navigation. Scroll is locked at body level — each section scrolls within itself.
window.NAWI_Nav = (function () {
  let current = 'home';
  let onChange = null;

  function setOnChange(cb) { onChange = cb; }

  function go(target, payload) {
    if (!target || target === current) return;
    const sections = document.querySelectorAll('.section');
    let activated = false;
    sections.forEach((s) => {
      if (s.dataset.section === target) {
        s.classList.add('is-active');
        s.scrollTop = 0;
        activated = true;
      } else {
        s.classList.remove('is-active');
      }
    });
    if (!activated) return;

    // Update nav highlight (for top-level sections only)
    const topSection = ['home', 'menu', 'rewards', 'reservas', 'feedback', 'location'].includes(target) ? target : 'menu';
    document.querySelectorAll('.nav-btn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.goto === topSection);
    });

    current = target;
    if (typeof onChange === 'function') onChange(target, payload);
  }

  function init() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-goto]');
      if (!btn) return;
      const target = btn.dataset.goto;
      ripple(btn, e);
      go(target);
    });

    // Lock body scroll
    document.body.classList.add('is-locked');
    document.addEventListener('touchmove', (e) => {
      // allow scroll inside a section, block elsewhere
      if (!e.target.closest('.section.is-active')) e.preventDefault();
    }, { passive: false });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && current !== 'home') {
        if (current === 'detail') go('menu');
      }
    });
  }

  function ripple(el, ev) {
    const rect = el.getBoundingClientRect();
    const span = document.createElement('span');
    span.className = 'ripple';
    const size = Math.max(rect.width, rect.height);
    span.style.width = span.style.height = size + 'px';
    span.style.left = (ev.clientX - rect.left - size / 2) + 'px';
    span.style.top = (ev.clientY - rect.top - size / 2) + 'px';
    el.appendChild(span);
    setTimeout(() => span.remove(), 700);
  }

  return { init, go, setOnChange, getCurrent: () => current };
})();
