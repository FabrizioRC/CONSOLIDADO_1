// promociones.js - copiar código, aplicar promoción y modal de detalle

document.addEventListener('DOMContentLoaded', function () {
    // Copiar código al portapapeles
    document.querySelectorAll('.copy-code').forEach(btn => {
      btn.addEventListener('click', function (e) {
        const code = this.getAttribute('data-code') || this.dataset.code;
        if (!code) return;
        navigator.clipboard?.writeText(code).then(() => {
          const original = this.textContent;
          this.textContent = 'Copiado';
          setTimeout(() => this.textContent = original, 1400);
        }).catch(() => {
          alert('No se pudo copiar automáticamente. Selecciona y copia manualmente: ' + code);
        });
      });
    });
  
    // Abrir modal con info de la promoción
    const promoModalEl = document.getElementById('promoModal');
    const bsPromoModal = promoModalEl ? new bootstrap.Modal(promoModalEl) : null;
    const modalTitle = document.getElementById('promoModalTitle');
    const modalDesc = document.getElementById('promoModalDesc');
    const modalCode = document.getElementById('promoModalCode');
    const modalValid = document.getElementById('promoModalValid');
    const modalExtra = document.getElementById('promoModalExtra');
    const modalApply = document.getElementById('promoModalApply');
  
    // Handler para botones "Aplicar" en carrusel y tarjetas
    document.querySelectorAll('.apply-code').forEach(link => {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        const service = this.getAttribute('data-service') || this.dataset.service || '';
        const code = this.getAttribute('data-code') || this.dataset.code || '';
        // Rellenar modal
        modalTitle.textContent = service || 'Promoción';
        modalDesc.textContent = `Aplica el código para obtener el descuento en ${service || 'el servicio'}.`;
        modalCode.textContent = code || '—';
        // Buscar fecha de validez si existe en la tarjeta (opcional)
        const card = this.closest('.promo-card') || this.closest('.promo-banner');
        const validEl = card ? card.querySelector('.small.text-secondary strong') : null;
        modalValid.textContent = validEl ? validEl.textContent : 'Consulte condiciones';
        modalExtra.innerHTML = '';
        // Enlace para aplicar: redirige a reservas con query string
        modalApply.href = `reservas.html?service=${encodeURIComponent(service)}&promo=${encodeURIComponent(code)}`;
        if (bsPromoModal) bsPromoModal.show();
      });
    });
  
    // También permitir abrir modal al hacer clic en la tarjeta (opcional)
    document.querySelectorAll('.promo-card').forEach(card => {
      card.addEventListener('click', function (e) {
        // Evitar activar cuando se pulsa un botón dentro de la tarjeta
        if (e.target.closest('button') || e.target.closest('a')) return;
        const code = this.querySelector('.copy-code')?.getAttribute('data-code') || '';
        const serviceText = this.querySelector('h5') ? this.querySelector('h5').textContent : '';
        const desc = this.querySelector('p') ? this.querySelector('p').textContent : '';
        modalTitle.textContent = serviceText || 'Promoción';
        modalDesc.textContent = desc || '';
        modalCode.textContent = code || '—';
        modalValid.textContent = this.querySelector('.small.text-secondary strong') ? this.querySelector('.small.text-secondary strong').textContent : 'Consulte condiciones';
        modalApply.href = `reservas.html?service=${encodeURIComponent(serviceText)}&promo=${encodeURIComponent(code)}`;
        if (bsPromoModal) bsPromoModal.show();
      });
    });
  });
  