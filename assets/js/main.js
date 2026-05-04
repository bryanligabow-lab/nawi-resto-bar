// Bootstrap & glue.
window.NAWI_Toast = (function () {
  let timeoutId = null;
  function show(msg, ms = 3000) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-visible');
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => t.classList.remove('is-visible'), ms);
  }
  return { show };
})();

(function bootstrap() {
  // Render dynamic content first
  window.NAWI_Menu.renderCategories();

  // Initialize controllers
  window.NAWI_Nav.init();
  window.NAWI_Rewards.init();
  window.NAWI_Feedback.init();
  window.NAWI_Reservas.init();

  // Start preloader
  window.NAWI_Preloader.start(() => {
    document.getElementById('app').setAttribute('aria-hidden', 'false');
  });
})();
