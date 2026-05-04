// Renders categories and category detail.
window.NAWI_Menu = (function () {
  function renderCategories() {
    const grid = document.getElementById('categoriesGrid');
    if (!grid) return;
    const html = window.NAWI_DATA.categories.map((c, i) => `
      <button class="cat" data-cat="${c.id}" style="animation-delay:${0.04 * i}s">
        <span class="cat__icon">${c.icon}</span>
        <div>
          <div class="cat__title">${c.title}</div>
          <div class="cat__sub">${c.sub}</div>
          <div class="cat__count">${c.items.length} opciones</div>
        </div>
        <span class="cat__arrow">→</span>
      </button>
    `).join('');
    grid.innerHTML = html;

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      openCategory(btn.dataset.cat);
    });
  }

  function openCategory(id) {
    const cat = window.NAWI_DATA.categories.find((c) => c.id === id);
    if (!cat) return;
    document.getElementById('detailTitle').textContent = cat.title;
    document.getElementById('detailLead').textContent = cat.lead || '';

    const list = document.getElementById('itemsList');
    list.innerHTML = cat.items.map((it, i) => `
      <article class="item" style="animation-delay:${0.03 * i}s">
        <div class="item__head">
          <h3 class="item__name">${it.name}</h3>
          <span class="item__price">$${it.price.toFixed(2)}</span>
        </div>
        <p class="item__desc">${it.desc}</p>
      </article>
    `).join('');

    const extras = document.getElementById('detailExtras');
    if (cat.extras && cat.extras.length) {
      extras.innerHTML = cat.extras.map((g) => `
        <div class="extra-block">
          <h3>${g.title}</h3>
          <ul class="extra-list">
            ${g.list.map((x) => `<li>${x}</li>`).join('')}
          </ul>
        </div>
      `).join('');
    } else {
      extras.innerHTML = '';
    }

    window.NAWI_Nav.go('detail');
  }

  return { renderCategories, openCategory };
})();
