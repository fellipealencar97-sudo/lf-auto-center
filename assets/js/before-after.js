/* ==========================================================================
   LF AUTO CENTER — COMPARADOR INTERATIVO ANTES & DEPOIS
   Sincroniza a variável CSS --ba-pos com mouse, toque e teclado
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const comparators = document.querySelectorAll('[data-ba-compare]');
  if (!comparators.length) return;

  comparators.forEach((container) => {
    const rangeInput = container.querySelector('.ba-compare__range');
    if (!rangeInput) return;

    const updatePosition = (rawValue) => {
      const clamped = Math.min(100, Math.max(0, Number(rawValue)));
      container.style.setProperty('--ba-pos', `${clamped}%`);
      rangeInput.value = String(clamped);
      rangeInput.setAttribute(
        'aria-valuetext',
        `${clamped}% Antes, ${100 - clamped}% Depois`
      );
    };

    // Inicializa na posição definida no HTML (padrão 50%)
    updatePosition(rangeInput.value || 50);

    // Atualiza em tempo real durante o arraste (mouse, touch ou setas do teclado)
    rangeInput.addEventListener('input', (event) => {
      updatePosition(event.target.value);
    });

    // Suporte opcional a botões de atalho (ex: Ver 100% Antes / 50% / 100% Depois)
    const wrapper = container.closest('.ba-wrapper') || document;
    wrapper.querySelectorAll('[data-ba-set]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetPos = btn.getAttribute('data-ba-set');
        if (targetPos !== null) {
          updatePosition(targetPos);
        }
      });
    });
  });
});
