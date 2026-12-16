const contactForm = document.querySelector('#contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || '').trim();
    const vehicle = String(formData.get('vehicle') || '').trim();
    const service = String(formData.get('service') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const text = [
      'Olá! Gostaria de falar com a LF Auto Center.',
      `Nome: ${name}`,
      `Veículo (modelo/ano): ${vehicle}`,
      `Serviço desejado: ${service}`,
      `Mensagem: ${message}`
    ].join('\n');

    const whatsappUrl = `https://wa.me/5541987916028?text=${encodeURIComponent(text)}`;
    const whatsappWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    const status = document.querySelector('#contact-form-status');

    if (status) {
      status.textContent = whatsappWindow
        ? 'A mensagem foi preparada no WhatsApp. Revise e envie por lá.'
        : 'O navegador bloqueou a nova aba. Use o botão de WhatsApp direto nesta página.';
    }
  });
}
