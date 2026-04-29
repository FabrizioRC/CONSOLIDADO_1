// js/reservas.js
// Validación, prefill desde query string, manejo de promociones, confirmación y almacenamiento local

document.addEventListener('DOMContentLoaded', function () {
    // Elementos del DOM
    const form = document.getElementById('reservationForm');
    const confirmModalEl = document.getElementById('confirmModal');
    const confirmSummary = document.getElementById('confirmSummary');
    const downloadDummy = document.getElementById('downloadDummy');
    const localReservationsEl = document.getElementById('localReservations');
  
    const promoBanner = document.getElementById('promoBanner');
    const promoBannerCode = document.getElementById('promoBannerCode');
    const promoBannerNote = document.getElementById('promoBannerNote');
    const inputPromo = document.getElementById('inputPromo');
  
    const priceLabel = document.getElementById('priceLabel');
    const discountLabel = document.getElementById('discountLabel');
  
    const confirmOriginal = document.getElementById('confirmOriginal');
    const confirmDiscount = document.getElementById('confirmDiscount');
    const confirmTotal = document.getElementById('confirmTotal');
  
    const selectService = document.getElementById('selectService');
    const selectDoctor = document.getElementById('selectDoctor');
    const inputDate = document.getElementById('inputDate');
  
    const bsConfirmModal = confirmModalEl ? new bootstrap.Modal(confirmModalEl) : null;
  
    // Mapa de precios base por servicio (ejemplo)
    const basePrices = {
      "Consulta General": 50.00,
      "Telemedicina": 30.00,
      "Neumología": 80.00,
      "Laboratorio Clínica": 40.00,
      "Radiología": 70.00,
      "Urgencias": 100.00
    };
  
    // Promociones válidas
    const promos = {
      "LAB20": { type: 'percent', value: 0.20, note: '20% de descuento en Laboratorio.' },
      "CHECK30": { type: 'percent', value: 0.30, note: '30% de descuento en Chequeo Preventivo.' },
      "TEL2X1": { type: 'special', value: '2x1', note: 'Promoción 2x1 en Telemedicina. Aplica para 2 pacientes.' }
    };
  
    // Utilidades
    function escapeHtml(str) {
      if (!str) return '';
      return String(str)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;');
    }
  
    function formatMoney(v) {
      return 'S/ ' + Number(v || 0).toFixed(2);
    }
  
    // Renderizar reservas guardadas en localStorage
    function renderLocalReservations() {
      const list = JSON.parse(localStorage.getItem('drsano_reservas') || '[]');
      if (!list.length) {
        localReservationsEl.textContent = 'No hay reservas guardadas.';
        return;
      }
      localReservationsEl.innerHTML = '';
      list.slice().reverse().forEach(r => {
        const el = document.createElement('div');
        el.className = 'mb-2';
        el.innerHTML = `<strong>${escapeHtml(r.name)}</strong> · ${escapeHtml(r.service)} · ${escapeHtml(r.date)} ${escapeHtml(r.time)}<br><small class="text-muted">${escapeHtml(r.doctor || 'Médico no asignado')}</small>`;
        localReservationsEl.appendChild(el);
      });
    }
  
    // Prefill básico desde query string (service, doctor, name)
    function prefillFromQuery() {
      const params = new URLSearchParams(window.location.search);
      const service = params.get('service');
      const doctor = params.get('doctor');
      const name = params.get('name');
  
      if (service) {
        for (let i = 0; i < selectService.options.length; i++) {
          if (selectService.options[i].text.toLowerCase() === service.toLowerCase()) {
            selectService.selectedIndex = i;
            break;
          }
        }
      }
  
      if (doctor) {
        for (let i = 0; i < selectDoctor.options.length; i++) {
          if (selectDoctor.options[i].text.toLowerCase() === doctor.toLowerCase()) {
            selectDoctor.selectedIndex = i;
            break;
          }
        }
      }
  
      if (name) {
        const inputName = document.getElementById('inputName');
        if (inputName) inputName.value = decodeURIComponent(name);
      }
    }
  
    // Aplicar promo desde query string (muestra banner, guarda en campo oculto)
    function applyPromoFromQuery() {
      const params = new URLSearchParams(window.location.search);
      const promoCode = params.get('promo') || '';
      const code = promoCode ? promoCode.toUpperCase() : '';
  
      if (code && promos[code]) {
        inputPromo.value = code;
        promoBannerCode.textContent = code;
        promoBannerNote.textContent = promos[code].note || '';
        promoBanner.classList.remove('d-none');
      } else if (code) {
        // Código inválido
        inputPromo.value = '';
        promoBannerCode.textContent = promoCode;
        promoBannerNote.textContent = 'Código no válido o expirado.';
        promoBanner.classList.remove('d-none');
      } else {
        // No hay promo en query
        inputPromo.value = '';
        promoBanner.classList.add('d-none');
      }
  
      updatePriceDisplay();
    }
  
    // Calcular precio según servicio y promo actual
    function calculatePrice(quantity = 1) {
      const service = selectService.value || '';
      const base = basePrices[service] || 0;
      const code = (inputPromo.value || '').toUpperCase();
      const promo = promos[code];
  
      if (!promo) {
        return { base: base * quantity, discount: 0, total: base * quantity, note: '' };
      }
  
      if (promo.type === 'percent') {
        const discount = (base * promo.value) * quantity;
        return { base: base * quantity, discount, total: Math.max(0, base * quantity - discount), note: promo.note || '' };
      }
  
      if (promo.type === 'special' && promo.value === '2x1') {
        // Si quantity >= 2, aplicar 2x1: pagar por la mitad de la cantidad (redondeo hacia arriba)
        // Si quantity == 1, mostrar nota y no aplicar descuento real
        if (quantity >= 2) {
          const payableUnits = Math.ceil(quantity / 2);
          const total = base * payableUnits;
          const discount = base * quantity - total;
          return { base: base * quantity, discount, total, note: promo.note || '' };
        } else {
          // referencia: mostrar 50% como nota, pero no aplicar hasta que el usuario indique cantidad >=2
          const discount = 0;
          return { base: base * quantity, discount, total: base * quantity, note: promo.note || '' };
        }
      }
  
      return { base: base * quantity, discount: 0, total: base * quantity, note: '' };
    }
  
    // Actualizar etiquetas visibles de precio y descuento
    function updatePriceDisplay() {
      // Si se implementa cantidad en el futuro, leerla aquí; por ahora quantity = 1
      const calc = calculatePrice(1);
      priceLabel.textContent = calc.base ? formatMoney(calc.base) : '—';
      discountLabel.textContent = calc.discount ? `- ${formatMoney(calc.discount)}` : '- S/ 0.00';
  
      // Si promo especial 2x1, mostrar nota en banner
      const code = (inputPromo.value || '').toUpperCase();
      if (promos[code] && promos[code].type === 'special' && promos[code].value === '2x1') {
        promoBannerNote.textContent = promos[code].note + ' (Se aplicará si seleccionas 2 pacientes o más).';
        promoBanner.classList.remove('d-none');
      }
    }
  
    // Manejo del envío del formulario (validación + guardar + mostrar modal)
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        e.stopPropagation();
  
        if (!form.checkValidity()) {
          form.classList.add('was-validated');
          return;
        }
  
        // Recolectar datos
        const data = {
          name: form.name.value.trim(),
          phone: form.phone.value.trim(),
          email: form.email.value.trim(),
          service: form.service.value,
          doctor: form.doctor.value,
          date: form.date.value,
          time: form.time.value,
          notes: form.notes.value.trim(),
          promo: inputPromo.value || '',
          createdAt: new Date().toISOString()
        };
  
        // Calcular precios para el resumen
        const calc = calculatePrice(1);
  
        // Guardar en localStorage (simulación)
        const existing = JSON.parse(localStorage.getItem('drsano_reservas') || '[]');
        existing.push(data);
        localStorage.setItem('drsano_reservas', JSON.stringify(existing));
  
        // Preparar resumen en modal
        confirmSummary.innerHTML = `
          <li><strong>Nombre:</strong> ${escapeHtml(data.name)}</li>
          <li><strong>Teléfono:</strong> ${escapeHtml(data.phone)}</li>
          <li><strong>Correo:</strong> ${escapeHtml(data.email)}</li>
          <li><strong>Servicio:</strong> ${escapeHtml(data.service)}</li>
          <li><strong>Médico:</strong> ${escapeHtml(data.doctor || 'Cualquiera')}</li>
          <li><strong>Fecha y hora:</strong> ${escapeHtml(data.date)} ${escapeHtml(data.time)}</li>
          ${data.notes ? `<li><strong>Observaciones:</strong> ${escapeHtml(data.notes)}</li>` : ''}
          ${data.promo ? `<li><strong>Promoción aplicada:</strong> ${escapeHtml(data.promo)}</li>` : ''}
        `;
  
        // Actualizar bloques de precio en el modal
        confirmOriginal.textContent = calc.base ? formatMoney(calc.base) : '—';
        confirmDiscount.textContent = calc.discount ? `- ${formatMoney(calc.discount)}` : '- S/ 0.00';
        confirmTotal.textContent = calc.total ? formatMoney(calc.total) : '—';
  
        // Preparar botón copiar/descarga con promo incluido
        if (downloadDummy) {
          downloadDummy.onclick = function () {
            const text = `Reserva - ${data.service}\nNombre: ${data.name}\nTel: ${data.phone}\nCorreo: ${data.email}\nMédico: ${data.doctor || 'Cualquiera'}\nFecha: ${data.date} ${data.time}\nPromo: ${data.promo || '-'}\nTotal: ${formatMoney(calc.total)}\nNotas: ${data.notes || '-'}`;
            navigator.clipboard?.writeText(text).then(() => {
              const original = downloadDummy.textContent;
              downloadDummy.textContent = 'Copiado';
              setTimeout(() => downloadDummy.textContent = original, 1500);
            }).catch(() => {
              alert('No se pudo copiar automáticamente. Selecciona y copia manualmente.');
            });
          };
        }
  
        if (bsConfirmModal) bsConfirmModal.show();
  
        // Reset del formulario (pero mantenemos promo visible)
        form.reset();
        form.classList.remove('was-validated');
        renderLocalReservations();
        updatePriceDisplay();
      });
    }
  
    // Inicialización: limitar fecha mínima a hoy
    if (inputDate) {
      const today = new Date().toISOString().split('T')[0];
      inputDate.setAttribute('min', today);
    }
  
    // Actualizar precio cuando cambie el servicio
    if (selectService) {
      selectService.addEventListener('change', updatePriceDisplay);
    }
  
    // Inicializar UI con query params y datos locales
    prefillFromQuery();
    applyPromoFromQuery();
    renderLocalReservations();
    updatePriceDisplay();
  });
    