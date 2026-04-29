// servicios.js - comportamiento combinado: filtros, búsqueda y modal "Leer más"

document.addEventListener('DOMContentLoaded', function () {
    // --- Filtros y búsqueda ---
    const filterButtons = document.querySelectorAll('.btn-group [data-filter]');
    const searchInput = document.getElementById('searchService');
  
    function applyFilter(category, query) {
      const allItems = document.querySelectorAll('.service-item');
      allItems.forEach(item => {
        const titleEl = item.querySelector('.card-title') || item.querySelector('h3');
        const descEl = item.querySelector('.card-text') || item.querySelector('p');
        const title = titleEl ? titleEl.textContent.toLowerCase() : '';
        const desc = descEl ? descEl.textContent.toLowerCase() : '';
        const matchesQuery = query === '' || title.includes(query) || desc.includes(query);
        const itemCategory = item.getAttribute('data-category') || 'all';
        const matchesCategory = category === 'all' || category === itemCategory;
        item.style.display = (matchesQuery && matchesCategory) ? '' : 'none';
      });
    }
  
    filterButtons.forEach(btn => {
      btn.addEventListener('click', function () {
        filterButtons.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        const filter = this.getAttribute('data-filter');
        applyFilter(filter, searchInput.value.trim().toLowerCase());
      });
    });
  
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        const activeBtn = document.querySelector('.btn-group .active');
        const filter = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
        applyFilter(filter, this.value.trim().toLowerCase());
      });
    }
  
    // Inicializar mostrando todos
    applyFilter('all', '');
  
    // --- Modal "Leer más" para especialidades ---
    // Modal "Leer más" con información básica
document.addEventListener('DOMContentLoaded', function () {
    const modalEl = document.getElementById('specModal');
    if (!modalEl) return;
    const bsModal = new bootstrap.Modal(modalEl);
    const titleEl = document.getElementById('specModalTitle');
    const descEl = document.getElementById('specModalDesc');
    const durationEl = document.getElementById('specModalDuration');
    const scheduleEl = document.getElementById('specModalSchedule');
    const contactEl = document.getElementById('specModalContact');
    const extraEl = document.getElementById('specModalExtra');
    const reserveBtn = document.getElementById('specModalReserve');
  
    document.querySelectorAll('#specialtiesGrid .spec-card .read-more').forEach(link => {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        const card = this.closest('.spec-card');
        if (!card) return;
  
        const title = card.getAttribute('data-title') || (card.querySelector('h3') ? card.querySelector('h3').textContent : '');
        const desc = card.getAttribute('data-desc') || (card.querySelector('p') ? card.querySelector('p').textContent : '');
        const duration = card.getAttribute('data-duration') || 'No disponible';
        const schedule = card.getAttribute('data-schedule') || 'No disponible';
        const contact = card.getAttribute('data-contact') || 'No disponible';
        const extra = card.getAttribute('data-extra') || '';
  
        titleEl.textContent = title;
        descEl.textContent = desc;
        durationEl.textContent = duration;
        scheduleEl.textContent = schedule;
        contactEl.textContent = contact;
        extraEl.innerHTML = extra ? `<hr><div>${extra}</div>` : '';
  
        // Opcional: si quieres que el botón de reservar lleve a reservas con query
        // reserveBtn.href = `reservas.html?service=${encodeURIComponent(title)}`;
  
        bsModal.show();
      });
    });
  });
  
  
    document.querySelectorAll('#specialtiesGrid .spec-card .read-more').forEach(link => {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        const card = this.closest('.spec-card');
        const title = card.getAttribute('data-title') || (card.querySelector('h3') ? card.querySelector('h3').textContent : '');
        const desc = card.getAttribute('data-desc') || (card.querySelector('p') ? card.querySelector('p').textContent : '');
        modalTitle.textContent = title;
        modalBody.innerHTML = `<p class="mb-0">${desc}</p>`;
        if (bsModal) bsModal.show();
      });
    });
  });
  