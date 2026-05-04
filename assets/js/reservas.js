// Reservas: tablero de mesas + formulario que abre WhatsApp prellenado.
window.NAWI_Reservas = (function () {
  const PHONE = '593982628200';
  const TABLES = [
    { n: 1, cap: 2, busy: false },
    { n: 2, cap: 2, busy: false },
    { n: 3, cap: 4, busy: true  },
    { n: 4, cap: 4, busy: false },
    { n: 5, cap: 4, busy: false },
    { n: 6, cap: 6, busy: false },
    { n: 7, cap: 6, busy: true  },
    { n: 8, cap: 4, busy: false },
    { n: 9, cap: 8, busy: false },
    { n: 10, cap: 2, busy: false },
    { n: 11, cap: 4, busy: false },
    { n: 12, cap: 6, busy: true  }
  ];
  let selected = null;

  function renderTables() {
    const grid = document.getElementById('tablesGrid');
    if (!grid) return;
    grid.innerHTML = TABLES.map((t) => `
      <button type="button" class="table${t.busy ? ' is-busy' : ''}" data-mesa="${t.n}" data-cap="${t.cap}" ${t.busy ? 'disabled' : ''}>
        <span class="table__num">${t.n}</span>
        <span class="table__cap">${t.cap} pers.</span>
      </button>
    `).join('');

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('.table');
      if (!btn || btn.classList.contains('is-busy')) return;
      grid.querySelectorAll('.table').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      selected = { n: btn.dataset.mesa, cap: btn.dataset.cap };
      document.getElementById('mesaSel').textContent = `Mesa ${selected.n} · ${selected.cap} personas`;
      // Sync personas select if smaller than capacity
      const personasSel = document.querySelector('#reservaForm select[name="personas"]');
      if (personasSel && +personasSel.value > +selected.cap) {
        personasSel.value = selected.cap;
      }
    });
  }

  function init() {
    renderTables();

    // Default date = today
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const dateInput = document.querySelector('#reservaForm input[name="fecha"]');
    if (dateInput) {
      dateInput.value = `${yyyy}-${mm}-${dd}`;
      dateInput.min = `${yyyy}-${mm}-${dd}`;
    }

    const form = document.getElementById('reservaForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!selected) {
        window.NAWI_Toast.show('Por favor selecciona una mesa primero 🪑');
        return;
      }
      const data = Object.fromEntries(new FormData(form).entries());
      const fechaFmt = formatDate(data.fecha);
      const msg =
        `¡Hola ÑAWI! 🍽️\n\n` +
        `Quiero reservar la *Mesa ${selected.n}* (${selected.cap} personas).\n\n` +
        `👤 Nombre: ${data.nombre}\n` +
        `👥 Personas: ${data.personas}\n` +
        `📅 Fecha: ${fechaFmt}\n` +
        `🕐 Hora: ${data.hora}\n` +
        (data.comentario ? `📝 Nota: ${data.comentario}\n` : '') +
        `\n¡Gracias!`;

      const url = `https://api.whatsapp.com/send/?phone=${PHONE}&text=${encodeURIComponent(msg)}&type=phone_number&app_absent=0`;
      window.open(url, '_blank', 'noopener');
      window.NAWI_Toast.show('Abriendo WhatsApp para confirmar tu reserva… 📱');
    });
  }

  function formatDate(s) {
    if (!s) return '';
    const [y, m, d] = s.split('-');
    return `${d}/${m}/${y}`;
  }

  return { init };
})();
