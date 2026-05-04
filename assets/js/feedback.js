window.NAWI_Feedback = (function () {
  const ratings = { atencion: 0, ambiente: 0, comida: 0 };

  function init() {
    document.querySelectorAll('.stars').forEach((group) => {
      const name = group.dataset.name;
      const buttons = Array.from(group.querySelectorAll('button'));

      buttons.forEach((b) => {
        b.addEventListener('mouseenter', () => paintHover(buttons, +b.dataset.v));
        b.addEventListener('mouseleave', () => paintHover(buttons, 0));
        b.addEventListener('click', () => {
          ratings[name] = +b.dataset.v;
          paintOn(buttons, ratings[name]);
        });
      });
    });

    const form = document.getElementById('feedbackForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const totals = ratings.atencion + ratings.ambiente + ratings.comida;
      if (totals === 0) {
        window.NAWI_Toast.show('Por favor califica al menos un aspecto ⭐');
        return;
      }
      const avg = (totals / 3).toFixed(1);
      window.NAWI_Toast.show(`¡Gracias por tu opinión! Promedio: ${avg} / 5 ⭐`);
      form.reset();
      Object.keys(ratings).forEach((k) => (ratings[k] = 0));
      document.querySelectorAll('.stars').forEach((g) => {
        g.querySelectorAll('button').forEach((b) => b.classList.remove('is-on', 'is-hover'));
      });
    });
  }

  function paintHover(buttons, v) {
    buttons.forEach((b) => {
      b.classList.toggle('is-hover', +b.dataset.v <= v);
    });
  }
  function paintOn(buttons, v) {
    buttons.forEach((b) => {
      b.classList.toggle('is-on', +b.dataset.v <= v);
      b.classList.remove('is-hover');
    });
  }

  return { init };
})();
