// medicos.js - búsqueda, filtros y modal de perfil médico

document.addEventListener('DOMContentLoaded', function () {
    // Filtros y búsqueda
    const filterButtons = document.querySelectorAll('.btn-group [data-filter]');
    const searchInput = document.getElementById('searchDoctor');
  
    function applyFilter(category, query) {
      const allItems = document.querySelectorAll('.doctor-item');
      allItems.forEach(item => {
        const nameEl = item.querySelector('.doc-name');
        const specEl = item.querySelector('.doc-specialty');
        const name = nameEl ? nameEl.textContent.toLowerCase() : '';
        const spec = specEl ? specEl.textContent.toLowerCase() : '';
        const descEl = item.querySelector('p');
        const desc = descEl ? descEl.textContent.toLowerCase() : '';
        const matchesQuery = query === '' || name.includes(query) || spec.includes(query) || desc.includes(query);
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
  
    // Modal perfil médico
    const modalEl = document.getElementById('doctorModal');
    if (!modalEl) return;
    const bsModal = new bootstrap.Modal(modalEl);
    const nameEl = document.getElementById('doctorModalName');
    const specialtyEl = document.getElementById('doctorModalSpecialty');
    const descEl = document.getElementById('doctorModalDesc');
    const scheduleEl = document.getElementById('doctorModalSchedule');
    const contactEl = document.getElementById('doctorModalContact');
    const extraEl = document.getElementById('doctorModalExtra');
    const reserveBtn = document.getElementById('doctorModalReserve');
  
    document.querySelectorAll('.read-doctor').forEach(link => {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        const card = this.closest('.doctor-item') || this.closest('.card');
        if (!card) return;
  
        const dName = this.getAttribute('data-name') || card.querySelector('.doc-name').textContent;
        const dSpecialty = this.getAttribute('data-specialty') || card.querySelector('.doc-specialty').textContent;
        const dDesc = this.getAttribute('data-desc') || (card.querySelector('p') ? card.querySelector('p').textContent : '');
        const dSchedule = this.getAttribute('data-schedule') || 'No disponible';
        const dContact = this.getAttribute('data-contact') || 'No disponible';
        const dExtra = this.getAttribute('data-extra') || '';
  
        nameEl.textContent = dName;
        specialtyEl.textContent = dSpecialty;
        descEl.textContent = dDesc;
        scheduleEl.textContent = dSchedule;
        contactEl.textContent = dContact;
        extraEl.innerHTML = dExtra ? `<hr><div>${dExtra}</div>` : '';
  
        // Opcional: pasar servicio al formulario de reservas
        // reserveBtn.href = `reservas.html?doctor=${encodeURIComponent(dName)}`;
  
        bsModal.show();
      });
    });
  });
  