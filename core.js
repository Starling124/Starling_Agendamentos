(() => {
  'use strict';
  const PREFIX = 'starling.v1.';
  const KEYS = { settings: 'settings', services: 'services', hours: 'hours', blocks: 'blocks', appointments: 'appointments', folders: 'folders', notes: 'notes', credentials: 'credentials', theme: 'theme' };
  const DEFAULT_SETTINGS = { brandName: 'Starling Agendamentos', siteTitle: 'Starling Agendamentos', tagline: 'Seu tempo, bem cuidado.', primaryColor: '#735a46', accentColor: '#bd8b58', professionalWhatsApp: '' };
  const DEFAULT_SERVICES = [
    { id: 'srv-corte', name: 'Corte de cabelo', description: 'Um corte pensado para seu estilo.', duration: 45, price: 45, active: true },
    { id: 'srv-barba', name: 'Barba completa', description: 'Acabamento e cuidado nos detalhes.', duration: 30, price: 30, active: true },
    { id: 'srv-combo', name: 'Corte + barba', description: 'Um cuidado completo em um só horário.', duration: 75, price: 68, active: true },
    { id: 'srv-consult', name: 'Consultoria de estilo', description: 'Converse sobre o visual que combina com você.', duration: 30, price: 0, active: true }
  ];
  const DEFAULT_HOURS = {
    days: {
      0: { enabled: false, open: '09:00', close: '18:00' }, 1: { enabled: true, open: '09:00', close: '18:00' }, 2: { enabled: true, open: '09:00', close: '18:00' }, 3: { enabled: true, open: '09:00', close: '18:00' }, 4: { enabled: true, open: '09:00', close: '18:00' }, 5: { enabled: true, open: '09:00', close: '18:00' }, 6: { enabled: true, open: '09:00', close: '14:00' }
    }, step: 30
  };
  const DEFAULT_CREDENTIALS = { email: 'admin@starling.local', password: 'starling123' };
  const DAY_NAMES = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];

  function read(key, fallback) {
    try { const raw = localStorage.getItem(PREFIX + key); return raw === null ? fallback : JSON.parse(raw); }
    catch (error) { console.warn('Dados locais inválidos em', key, error); return fallback; }
  }
  function write(key, value) {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent('starling:datachange', { detail: { key, value } }));
    return value;
  }
  function seed() {
    if (localStorage.getItem(PREFIX + 'settings') === null) write(KEYS.settings, DEFAULT_SETTINGS);
    if (localStorage.getItem(PREFIX + 'services') === null) write(KEYS.services, DEFAULT_SERVICES);
    if (localStorage.getItem(PREFIX + 'hours') === null) write(KEYS.hours, DEFAULT_HOURS);
    if (localStorage.getItem(PREFIX + 'blocks') === null) write(KEYS.blocks, []);
    if (localStorage.getItem(PREFIX + 'appointments') === null) write(KEYS.appointments, []);
    if (localStorage.getItem(PREFIX + 'folders') === null) write(KEYS.folders, [{ id: 'folder-general', name: 'Geral' }, { id: 'folder-clients', name: 'Clientes' }, { id: 'folder-ideas', name: 'Ideias' }]);
    if (localStorage.getItem(PREFIX + 'notes') === null) write(KEYS.notes, []);
    if (localStorage.getItem(PREFIX + 'credentials') === null) write(KEYS.credentials, DEFAULT_CREDENTIALS);
  }
  seed();
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const esc = (value = '') => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const settings = () => ({ ...DEFAULT_SETTINGS, ...read(KEYS.settings, {}) });
  const saveSettings = value => write(KEYS.settings, { ...settings(), ...value });
  const getServices = () => { const value = read(KEYS.services, DEFAULT_SERVICES); return Array.isArray(value) ? value : DEFAULT_SERVICES; };
  const saveServices = value => write(KEYS.services, value);
  const getHours = () => { const value = read(KEYS.hours, DEFAULT_HOURS); return { ...DEFAULT_HOURS, ...value, days: { ...DEFAULT_HOURS.days, ...(value.days || {}) } }; };
  const saveHours = value => write(KEYS.hours, value);
  const getBlocks = () => read(KEYS.blocks, []);
  const saveBlocks = value => write(KEYS.blocks, value);
  const getAppointments = () => read(KEYS.appointments, []);
  const saveAppointments = value => write(KEYS.appointments, value);
  const getFolders = () => read(KEYS.folders, []);
  const saveFolders = value => write(KEYS.folders, value);
  const getNotes = () => read(KEYS.notes, []);
  const saveNotes = value => write(KEYS.notes, value);
  const getCredentials = () => read(KEYS.credentials, DEFAULT_CREDENTIALS);
  const saveCredentials = value => write(KEYS.credentials, value);
  const getService = id => getServices().find(item => item.id === id);
  const currency = value => Number(value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const duration = value => { const n = Number(value) || 0; const h = Math.floor(n / 60), m = n % 60; return h && m ? `${h}h ${m}min` : h ? `${h}h` : `${m}min`; };
  const dateKey = date => { const d = date instanceof Date ? date : new Date(date + 'T12:00:00'); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const parseDate = value => new Date(`${value}T12:00:00`);
  const todayKey = () => dateKey(new Date());
  const addDays = (value, amount) => { const d = parseDate(value); d.setDate(d.getDate() + amount); return dateKey(d); };
  const formatDate = (value, options = { day: '2-digit', month: 'long', year: 'numeric' }) => parseDate(value).toLocaleDateString('pt-BR', options);
  const formatShortDate = value => formatDate(value, { day: '2-digit', month: '2-digit' });
  const dayName = value => DAY_NAMES[parseDate(value).getDay()];
  const timeToMinutes = value => { const [h, m] = String(value || '0:0').split(':').map(Number); return h * 60 + m; };
  const minutesToTime = value => `${String(Math.floor(value / 60)).padStart(2, '0')}:${String(value % 60).padStart(2, '0')}`;
  const digits = value => String(value || '').replace(/\D/g, '');
  const formatPhone = value => { let d = digits(value).slice(0,11); if(d.length>2)d=`(${d.slice(0,2)}) ${d.slice(2)}`; if(d.length>7)d=d.replace(/(\d{5})(\d{1,4})$/, '$1-$2'); return d; };
  const validPhone = value => /^\(\d{2}\) 9\d{4}-\d{4}$/.test(String(value||'')) && digits(value).length===11;
  const makeId = () => (globalThis.crypto?.randomUUID?.() || `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`).replace(/-/g, '').slice(0, 14).toUpperCase();
  const bookingId = () => { let candidate; const existing = new Set(getAppointments().map(item => item.id)); do { candidate = `ST-${todayKey().replaceAll('-', '')}-${makeId().slice(-6)}`; } while (existing.has(candidate)); return candidate; };
  const toast = message => { const node = $('#toast'); if (!node) return; node.textContent = message; node.classList.add('show'); clearTimeout(toast.timer); toast.timer = setTimeout(() => node.classList.remove('show'), 2600); };
  function applyTheme(value) {
    const theme = value || localStorage.getItem(PREFIX + 'theme') || 'light';
    document.documentElement.dataset.theme = theme;
    $$('.theme-toggle').forEach(button => { const glyph = $('.theme-glyph', button); if (glyph) glyph.textContent = theme === 'dark' ? '☀' : '☾'; button.setAttribute('aria-label', theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'); button.setAttribute('aria-pressed', String(theme === 'dark')); });
  }
  function setTheme(theme) { localStorage.setItem(PREFIX + 'theme', theme); applyTheme(theme); }
  function applyBrand(value = settings()) {
    const cfg = { ...DEFAULT_SETTINGS, ...value };
    const color = cfg.primaryColor || DEFAULT_SETTINGS.primaryColor;
    const accent = cfg.accentColor || DEFAULT_SETTINGS.accentColor;
    document.documentElement.style.setProperty('--accent', color);
    document.documentElement.style.setProperty('--accent-rgb', hexToRgb(color));
    document.documentElement.style.setProperty('--accent-2', accent);
    $$('[data-brand-name]').forEach(node => node.textContent = cfg.brandName);
    $$('[data-brand-tagline]').forEach(node => node.textContent = cfg.tagline);
    $$('[data-brand-title]').forEach(node => node.textContent = cfg.siteTitle);
    const admin = document.body.classList.contains('admin-body');
    document.title = admin ? `${cfg.siteTitle} — Profissional` : `${cfg.siteTitle} — Agendamento`;
    const themeColor = $('meta[name="theme-color"]'); if (themeColor) themeColor.content = getComputedStyle(document.documentElement).getPropertyValue('--canvas').trim() || '#f7f5f1';
    return cfg;
  }
  function hexToRgb(hex) { const clean = String(hex).replace('#', ''); const normalized = clean.length === 3 ? clean.split('').map(x => x + x).join('') : clean; const num = parseInt(normalized, 16); if (!Number.isFinite(num)) return '115,90,70'; return `${(num >> 16) & 255},${(num >> 8) & 255},${num & 255}`; }
  function applyBrandPreview(cfg) { applyBrand(cfg); }
  function maxBookingDate() { return addDays(todayKey(), 60); }
  function dateIsBookable(date) { return Boolean(date) && date >= todayKey() && date <= maxBookingDate(); }
  function overlaps(startA, endA, startB, endB) { return startA < endB && endA > startB; }
  function hasBlock(date, start, end) {
    return getBlocks().some(block => {
      if (date < block.startDate || date > block.endDate) return false;
      if (block.allDay !== false) return true;
      const blockStart = timeToMinutes(block.startTime), blockEnd = timeToMinutes(block.endTime);
      return overlaps(start, end, blockStart, blockEnd);
    });
  }
  function isSlotAvailable(date, start, durationMinutes, ignoreId = '') {
    if (!dateIsBookable(date)) return false;
    const day = getHours().days[parseDate(date).getDay()];
    if (!day?.enabled) return false;
    const end = start + durationMinutes;
    if (start < timeToMinutes(day.open) || end > timeToMinutes(day.close)) return false;
    if (hasBlock(date, start, end)) return false;
    return !getAppointments().some(item => item.id !== ignoreId && item.date === date && item.status !== 'cancelled' && overlaps(start, end, timeToMinutes(item.start), timeToMinutes(item.end)));
  }
  function availableSlots(date, service) {
    if (!dateIsBookable(date) || !service) return [];
    const day = getHours().days[parseDate(date).getDay()];
    if (!day?.enabled) return [];
    const open = timeToMinutes(day.open), close = timeToMinutes(day.close), step = Math.max(15, Number(getHours().step) || 30), length = Number(service.duration) || 0;
    const slots = [];
    for (let start = open; start + length <= close; start += step) { if (isSlotAvailable(date, start, length)) slots.push(minutesToTime(start)); }
    return slots;
  }
  function createAppointment(data) {
    const service = getService(data.serviceId); if (!service || service.active === false) throw new Error('Este serviço não está disponível.');
    const start = timeToMinutes(data.start); if (!isSlotAvailable(data.date, start, service.duration)) throw new Error('Este horário acabou de ficar indisponível. Escolha outro horário.');
    const record = { id: bookingId(), createdAt: new Date().toISOString(), serviceId: service.id, serviceName: service.name, duration: service.duration, price: Number(service.price) || 0, date: data.date, start: data.start, end: minutesToTime(start + service.duration), name: data.name.trim(), phone: data.phone.trim(), email: (data.email || '').trim(), notes: (data.notes || '').trim(), status: 'pending' };
    const appointments = getAppointments(); appointments.push(record); saveAppointments(appointments); return record;
  }
  function lookupAppointment(id, phone) { const normalized = digits(phone); return getAppointments().find(item => item.id.toUpperCase() === String(id || '').trim().toUpperCase() && digits(item.phone) === normalized) || null; }
  function appointmentStatus(status) { return ({ pending: 'Pendente', confirmed: 'Confirmado', completed: 'Concluído', cancelled: 'Cancelado' })[status] || status; }
  function applyBrandMessage(event) { if (event.data?.type === 'starling-preview-brand' && event.data.settings) { applyBrandPreview(event.data.settings); } }
  window.addEventListener('message', applyBrandMessage);
  window.addEventListener('storage', event => { if (event.key === PREFIX + 'settings') { applyBrand(); window.dispatchEvent(new CustomEvent('starling:brandchange')); } if (event.key === PREFIX + 'theme') applyTheme(); });
  window.addEventListener('starling:datachange', event => { if (event.detail.key === 'settings') { applyBrand(); window.dispatchEvent(new CustomEvent('starling:brandchange')); } });
  document.addEventListener('DOMContentLoaded', () => {
    applyBrand(); applyTheme();
    $$('.theme-toggle').forEach(button => button.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark')));
  });
  window.ST = { PREFIX, KEYS, DEFAULT_SETTINGS, DEFAULT_SERVICES, DEFAULT_HOURS, DAY_NAMES, $, $$, esc, read, write, settings, saveSettings, getServices, saveServices, getHours, saveHours, getBlocks, saveBlocks, getAppointments, saveAppointments, getFolders, saveFolders, getNotes, saveNotes, getCredentials, saveCredentials, getService, currency, duration, dateKey, parseDate, todayKey, addDays, formatDate, formatShortDate, dayName, timeToMinutes, minutesToTime, digits, formatPhone, validPhone, makeId, bookingId, toast, applyBrand, applyTheme, setTheme, maxBookingDate, dateIsBookable, hasBlock, isSlotAvailable, availableSlots, createAppointment, lookupAppointment, appointmentStatus };
})();