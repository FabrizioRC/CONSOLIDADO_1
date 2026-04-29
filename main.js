// main.js - comportamiento simple para index.html

document.addEventListener('DOMContentLoaded', function () {
    // Ejemplo: cargar dinámicamente una tarjeta extra de servicio si se desea
    const servicesPreview = document.getElementById('servicesPreview');
    if (servicesPreview) {
      const extra = document.createElement('div');
      extra.className = 'col-sm-6 col-lg-3';
      extra.innerHTML = `
        <div class="card h-100 shadow-sm">
          <div class="card-body">
            <h5 class="card-title">Telemedicina</h5>
            <p class="card-text small text-muted">Consultas remotas con especialistas.</p>
          </div>
        </div>
      `;
      servicesPreview.appendChild(extra);
    }
  
    // Inicializar tooltips si se usan
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (el) {
      return new bootstrap.Tooltip(el);
    });
  });
  
  // Actualizar año en el footer
document.addEventListener('DOMContentLoaded', function () {
    const y = new Date().getFullYear();
    const el = document.getElementById('currentYear');
    if (el) el.textContent = y;
  });
  