// Preloader controller — fades out after content + animations are ready.
window.NAWI_Preloader = (function () {
  function start(onDone) {
    const pre = document.getElementById('preloader');
    const minDuration = 3400; // total preloader experience
    const startedAt = performance.now();

    const finish = () => {
      const elapsed = performance.now() - startedAt;
      const wait = Math.max(0, minDuration - elapsed);
      setTimeout(() => {
        pre.classList.add('is-leaving');
        pre.addEventListener('animationend', () => {
          document.body.classList.remove('is-loading');
          if (typeof onDone === 'function') onDone();
        }, { once: true });
      }, wait);
    };

    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });
  }

  return { start };
})();
