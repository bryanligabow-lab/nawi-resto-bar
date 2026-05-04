window.NAWI_Rewards = (function () {
  function init() {
    const form = document.getElementById('rewardsForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      if (!data.name || !data.email || !data.phone) return;
      window.NAWI_Toast.show(`¡Bienvenido ${data.name.split(' ')[0]}! Recibirás tus 500 pts de bienvenida 🎉`);
      form.reset();
    });
  }
  return { init };
})();
