(() => {
  'use strict';
  const ST = window.ST;
  if (!ST) return;
  const $ = ST.$;
  const form = $('#lookup-form');
  const phone = $('#lookup-phone');
  const resultBox = $('#lookup-result');
  if (!form || !phone || !resultBox) return;
  const formatPhone = value => {
    const d = ST.digits(value).slice(0, 11);
    if (d.length <= 2) return d ? `(${d}` : '';
    if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7, 11)}`;
  };
  phone.addEventListener('input', () => { phone.value = formatPhone(phone.value); });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = $('#lookup-name').value.trim().replace(/\s+/g, ' ').toLocaleLowerCase('pt-BR');
    const formatted = phone.value.trim();
    const digits = ST.digits(formatted);
    if (name.split(' ').length < 2 || name.length < 5) {
      resultBox.innerHTML = '<p class="form-error">Informe seu nome completo (nome e sobrenome).</p>';
      $('#lookup-name').focus(); return;
    }
    if (!/^\(\d{2}\) 9\d{4}-\d{4}$/.test(formatted) || digits.length !== 11) {
      resultBox.innerHTML = '<p class="form-error">Telefone inválido. Use o formato (99) 99999-9999.</p>';
      phone.focus(); return;
    }
    const matches = ST.getAppointments().filter(item =>
      String(item.name || '').trim().replace(/\s+/g, ' ').toLocaleLowerCase('pt-BR') === name && ST.digits(item.phone) === digits
    ).sort((a, b) => b.date.localeCompare(a.date) || b.start.localeCompare(a.start));
    if (!matches.length) {
      resultBox.innerHTML = '<p class="empty-hint">Nenhum agendamento foi encontrado com esses dados. Confira o nome e o WhatsApp e tente novamente.</p>';
      return;
    }
    resultBox.innerHTML = `<div class="lookup-results-heading"><h2>Agendamentos encontrados</h2><p>${matches.length} ${matches.length === 1 ? 'reserva localizada' : 'reservas localizadas'}.</p></div>` + matches.map(item => `
      <article class="booking-result lookup-result-card"><div><strong>${ST.esc(item.serviceName)} · ${ST.appointmentStatus(item.status)}</strong><small>${ST.formatDate(item.date)} às ${ST.esc(item.start)} · Código ${ST.esc(item.id)}</small><small>${ST.currency(item.price)} · ${ST.duration(item.duration)}</small></div></article>`).join('');
  });
})();