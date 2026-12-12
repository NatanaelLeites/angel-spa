import { auth, isFirebaseConfigured } from './firebase-config.js';
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import {
  getSettings,
  saveSettings,
  getCuponeras,
  saveCuponeras,
  getServices,
  saveServices,
  getLedgerEntries,
  addLedgerEntry,
  deleteLedgerEntry
} from './store.js';

(() => {
  'use strict';

  let state = {
    settings: null,
    cuponeras: [],
    services: [],
    ledger: [],
    activeTab: 'catalogo'
  };

  // Elementos Auth
  const authScreen = document.getElementById('auth-screen');
  const dashboardScreen = document.getElementById('dashboard-screen');
  const loginForm = document.getElementById('admin-login-form');
  const loginEmail = document.getElementById('admin-email');
  const loginPassword = document.getElementById('admin-password');
  const loginError = document.getElementById('admin-login-error');
  const demoModeBanner = document.getElementById('demo-mode-banner');
  const logoutBtn = document.getElementById('admin-logout-btn');

  // Tabs
  const tabButtons = document.querySelectorAll('[data-admin-tab]');
  const tabPanels = document.querySelectorAll('[data-tab-panel]');

  // Catálogo
  const cuponerasAdminList = document.getElementById('admin-cuponeras-list');
  const servicesAdminList = document.getElementById('admin-services-list');
  const newServiceForm = document.getElementById('new-service-form');

  // Ajustes / Agenda
  const settingsForm = document.getElementById('admin-settings-form');
  const settingCalendarUrl = document.getElementById('setting-calendar-url');
  const settingWhatsapp = document.getElementById('setting-whatsapp');
  const settingHours = document.getElementById('setting-hours');
  const settingAddress = document.getElementById('setting-address');

  // Caja
  const ledgerForm = document.getElementById('ledger-form');
  const ledgerDate = document.getElementById('ledger-date');
  const ledgerMonthFilter = document.getElementById('ledger-month-filter');
  const ledgerTableBody = document.getElementById('ledger-table-body');
  const kpiIngresos = document.getElementById('kpi-ingresos');
  const kpiGastos = document.getElementById('kpi-gastos');
  const kpiBalance = document.getElementById('kpi-balance');
  const exportCsvBtn = document.getElementById('export-csv-btn');

  const toastEl = document.getElementById('admin-toast');

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.remove('hidden');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toastEl.classList.add('hidden'), 3000);
  }

  function formatUYU(amount) {
    return `$${Number(amount || 0).toLocaleString('es-UY')}`;
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    tabButtons.forEach((btn) => {
      const isMatch = btn.getAttribute('data-admin-tab') === tabName;
      btn.classList.toggle('bg-oldrose', isMatch);
      btn.classList.toggle('text-pure', isMatch);
      btn.classList.toggle('text-cocoa', !isMatch);
    });
    tabPanels.forEach((panel) => {
      panel.classList.toggle('hidden', panel.getAttribute('data-tab-panel') !== tabName);
    });
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-admin-tab')));
  });

  // ==================== CARGA INICIAL ====================
  async function loadDashboardData() {
    const [settings, cuponeras, services, ledger] = await Promise.all([
      getSettings(),
      getCuponeras(),
      getServices(),
      getLedgerEntries()
    ]);

    state.settings = settings;
    state.cuponeras = cuponeras;
    state.services = services;
    state.ledger = ledger;

    renderSettings();
    renderCuponerasAdmin();
    renderServicesAdmin();
    initLedgerFilters();
    renderLedger();
  }

  // ==================== RENDER AJUSTES & AGENDA ====================
  function renderSettings() {
    if (!state.settings) return;
    if (settingCalendarUrl) settingCalendarUrl.value = state.settings.calendarUrl || '';
    if (settingWhatsapp) settingWhatsapp.value = state.settings.whatsappDisplay || '';
    if (settingHours) settingHours.value = state.settings.hours || '';
    if (settingAddress) settingAddress.value = state.settings.address || '';
  }

  if (settingsForm) {
    settingsForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const rawPhone = (settingWhatsapp?.value || '').replace(/\D/g, '');
      const normalizedWa = rawPhone.startsWith('598')
        ? rawPhone
        : rawPhone.startsWith('0')
          ? `598${rawPhone.slice(1)}`
          : state.settings.whatsapp;

      state.settings = {
        ...state.settings,
        calendarUrl: (settingCalendarUrl?.value || '').trim(),
        whatsappDisplay: (settingWhatsapp?.value || '').trim(),
        whatsapp: normalizedWa,
        hours: (settingHours?.value || '').trim(),
        address: (settingAddress?.value || '').trim()
      };

      await saveSettings(state.settings);
      showToast('Agenda y datos de contacto guardados');
    });
  }

  // ==================== RENDER CUPONERAS ADMIN ====================
  function renderCuponerasAdmin() {
    if (!cuponerasAdminList) return;
    cuponerasAdminList.innerHTML = '';

    state.cuponeras.forEach((cup, index) => {
      const row = document.createElement('div');
      row.className = 'p-4 rounded-2xl bg-alabaster border border-melon/55 flex flex-col lg:flex-row lg:items-center justify-between gap-4';

      row.innerHTML = `
        <div class="space-y-1 flex-1">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-serif text-xl font-semibold text-cocoa">${cup.title}</span>
            <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${cup.active ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-600'}">
              ${cup.active ? 'Visible en web' : 'Pausada'}
            </span>
          </div>
          <p class="text-xs text-cocoa-muted">${cup.subtitle} • ${cup.sessions}</p>
        </div>

        <div class="flex flex-wrap items-center gap-2.5">
          <label class="sr-only" for="cup-price-${cup.id}">Precio ${cup.title}</label>
          <input id="cup-price-${cup.id}" type="number" min="0" step="100" value="${cup.price}" data-cup-price="${index}" class="w-28 rounded-xl bg-pure border border-melon/60 px-3 py-2 text-sm text-cocoa" />

          <button type="button" data-cup-save="${index}" class="px-3.5 py-2 rounded-xl bg-oldrose text-pure text-xs font-semibold hover:bg-oldrose-deep">
            Guardar precio
          </button>

          <button type="button" data-cup-toggle="${index}" class="px-3.5 py-2 rounded-xl border border-oldrose/40 text-xs font-semibold text-oldrose-deep hover:bg-melon-tint">
            ${cup.active ? 'Pausar' : 'Activar'}
          </button>
        </div>
      `;

      cuponerasAdminList.appendChild(row);
    });

    cuponerasAdminList.querySelectorAll('[data-cup-save]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const idx = Number(btn.getAttribute('data-cup-save'));
        const input = cuponerasAdminList.querySelector(`[data-cup-price="${idx}"]`);
        const newPrice = Number(input.value) || 0;
        const formatted = formatUYU(newPrice);
        const cup = state.cuponeras[idx];

        state.cuponeras[idx] = {
          ...cup,
          price: newPrice,
          priceLabel: formatted,
          bookingValue: `Cuponera ${cup.title} (${cup.sessions} • ${formatted})`
        };

        await saveCuponeras(state.cuponeras);
        renderCuponerasAdmin();
        showToast('Cuponera actualizada');
      });
    });

    cuponerasAdminList.querySelectorAll('[data-cup-toggle]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const idx = Number(btn.getAttribute('data-cup-toggle'));
        state.cuponeras[idx].active = !state.cuponeras[idx].active;
        await saveCuponeras(state.cuponeras);
        renderCuponerasAdmin();
        showToast(state.cuponeras[idx].active ? 'Cuponera activada' : 'Cuponera pausada');
      });
    });
  }

  // ==================== RENDER SERVICIOS ADMIN ====================
  function renderServicesAdmin() {
    if (!servicesAdminList) return;
    servicesAdminList.innerHTML = '';

    state.services.forEach((srv, index) => {
      const row = document.createElement('div');
      row.className = 'p-4 rounded-2xl bg-alabaster border border-melon/55 flex flex-col lg:flex-row lg:items-center justify-between gap-4';

      row.innerHTML = `
        <div class="space-y-1 flex-1">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-serif text-lg font-semibold text-cocoa">${srv.title}</span>
            <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-melon-tint text-oldrose-deep">${srv.category}</span>
            <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${srv.active ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-600'}">
              ${srv.active ? 'Activo' : 'Pausado'}
            </span>
          </div>
          <p class="text-xs text-cocoa-muted">${srv.shortDesc}</p>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <input type="text" value="${srv.duration}" data-srv-duration="${index}" aria-label="Duración o tarifa de ${srv.title}" class="w-44 rounded-xl bg-pure border border-melon/60 px-3 py-2 text-xs text-cocoa" />
          <button type="button" data-srv-save="${index}" class="px-3 py-2 rounded-xl bg-oldrose text-pure text-xs font-semibold hover:bg-oldrose-deep">
            Guardar
          </button>
          <button type="button" data-srv-toggle="${index}" class="px-3 py-2 rounded-xl border border-oldrose/40 text-xs font-semibold text-oldrose-deep hover:bg-melon-tint">
            ${srv.active ? 'Pausar' : 'Activar'}
          </button>
        </div>
      `;

      servicesAdminList.appendChild(row);
    });

    servicesAdminList.querySelectorAll('[data-srv-save]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const idx = Number(btn.getAttribute('data-srv-save'));
        const input = servicesAdminList.querySelector(`[data-srv-duration="${idx}"]`);
        state.services[idx].duration = input.value.trim();
        await saveServices(state.services);
        renderServicesAdmin();
        showToast('Servicio actualizado');
      });
    });

    servicesAdminList.querySelectorAll('[data-srv-toggle]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const idx = Number(btn.getAttribute('data-srv-toggle'));
        state.services[idx].active = !state.services[idx].active;
        await saveServices(state.services);
        renderServicesAdmin();
        showToast(state.services[idx].active ? 'Servicio activado' : 'Servicio pausado');
      });
    });
  }

  if (newServiceForm) {
    newServiceForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(newServiceForm);
      const title = String(formData.get('title') || '').trim();
      const category = String(formData.get('category') || 'Faciales');
      const duration = String(formData.get('duration') || '').trim();
      const shortDesc = String(formData.get('shortDesc') || '').trim();

      if (!title) return;

      state.services.push({
        id: `srv_${Date.now()}`,
        active: true,
        category,
        title,
        modality: category === 'Por agenda' ? 'Por agenda' : 'Tratamiento fijo',
        duration: duration || 'Consultar',
        shortDesc: shortDesc || 'Tratamiento personalizado en Angel Spa.',
        fullDesc: shortDesc || 'Tratamiento personalizado en Angel Spa.',
        benefits: ['Atención personalizada con evaluación previa.'],
        image: './assets/img/kao-lift-1.jpg'
      });

      await saveServices(state.services);
      newServiceForm.reset();
      renderServicesAdmin();
      showToast('Nuevo servicio agregado al menú');
    });
  }

  // ==================== CAJA (INGRESOS Y GASTOS + EXPORT CSV) ====================
  function initLedgerFilters() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');

    if (ledgerDate && !ledgerDate.value) ledgerDate.value = `${yyyy}-${mm}-${dd}`;
    if (ledgerMonthFilter && !ledgerMonthFilter.value) ledgerMonthFilter.value = `${yyyy}-${mm}`;
  }

  function getFilteredLedger() {
    const selectedMonth = ledgerMonthFilter?.value || '';
    if (!selectedMonth) return state.ledger;
    return state.ledger.filter((item) => (item.date || '').startsWith(selectedMonth));
  }

  function renderLedger() {
    const items = getFilteredLedger();

    let ingresos = 0;
    let gastos = 0;
    items.forEach((item) => {
      if (item.type === 'ingreso') ingresos += Number(item.amount || 0);
      if (item.type === 'gasto') gastos += Number(item.amount || 0);
    });

    if (kpiIngresos) kpiIngresos.textContent = formatUYU(ingresos);
    if (kpiGastos) kpiGastos.textContent = formatUYU(gastos);
    if (kpiBalance) kpiBalance.textContent = formatUYU(ingresos - gastos);

    if (!ledgerTableBody) return;
    ledgerTableBody.innerHTML = '';

    if (items.length === 0) {
      ledgerTableBody.innerHTML = `
        <tr>
          <td colspan="6" class="py-8 text-center text-sm text-cocoa-muted">
            No hay movimientos registrados en este período.
          </td>
        </tr>
      `;
      return;
    }

    items.forEach((item) => {
      const tr = document.createElement('tr');
      tr.className = 'border-b border-melon/30 text-sm';
      const isIncome = item.type === 'ingreso';

      tr.innerHTML = `
        <td class="py-3 pr-3 whitespace-nowrap text-cocoa-muted">${item.date}</td>
        <td class="py-3 pr-3">
          <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold ${isIncome ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">
            ${isIncome ? 'Ingreso' : 'Gasto'}
          </span>
        </td>
        <td class="py-3 pr-3 text-cocoa">${item.category}</td>
        <td class="py-3 pr-3 text-cocoa">${item.concept}</td>
        <td class="py-3 pr-3 text-cocoa-muted">${item.paymentMethod}</td>
        <td class="py-3 text-right font-semibold whitespace-nowrap ${isIncome ? 'text-emerald-700' : 'text-rose-700'}">
          ${isIncome ? '+' : '-'}${formatUYU(item.amount)}
          <button type="button" data-del-ledger="${item.id}" aria-label="Eliminar movimiento" class="ml-3 text-xs text-cocoa-muted hover:text-red-600">✕</button>
        </td>
      `;
      ledgerTableBody.appendChild(tr);
    });

    ledgerTableBody.querySelectorAll('[data-del-ledger]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-del-ledger');
        await deleteLedgerEntry(id);
        state.ledger = state.ledger.filter((m) => m.id !== id);
        renderLedger();
        showToast('Movimiento eliminado');
      });
    });
  }

  if (ledgerMonthFilter) {
    ledgerMonthFilter.addEventListener('change', renderLedger);
  }

  if (ledgerForm) {
    ledgerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(ledgerForm);

      const created = await addLedgerEntry({
        date: formData.get('date'),
        type: formData.get('type'),
        category: formData.get('category'),
        concept: formData.get('concept'),
        paymentMethod: formData.get('paymentMethod'),
        amount: formData.get('amount'),
        notes: formData.get('notes')
      });

      state.ledger.unshift(created);
      ledgerForm.reset();
      initLedgerFilters();
      renderLedger();
      showToast('Movimiento guardado en caja');
    });
  }

  if (exportCsvBtn) {
    exportCsvBtn.addEventListener('click', () => {
      const items = getFilteredLedger();
      const headers = ['Fecha', 'Tipo', 'Categoria', 'Concepto', 'Medio de Pago', 'Monto UYU'];
      const rows = items.map((m) => [
        m.date,
        m.type === 'ingreso' ? 'Ingreso' : 'Gasto',
        m.category,
        `"${String(m.concept || '').replace(/"/g, '""')}"`,
        m.paymentMethod,
        m.type === 'ingreso' ? m.amount : -Math.abs(m.amount)
      ]);

      const csvContent = '\uFEFF' + [headers.join(';'), ...rows.map((r) => r.join(';'))].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `AngelSpa_Caja_${ledgerMonthFilter?.value || 'historico'}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  // ==================== FLUJO DE SESIÓN ====================
  function showDashboard() {
    if (authScreen) authScreen.classList.add('hidden');
    if (dashboardScreen) dashboardScreen.classList.remove('hidden');
    loadDashboardData();
  }

  if (!isFirebaseConfigured) {
    if (demoModeBanner) demoModeBanner.classList.remove('hidden');
    showDashboard();
  } else {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        showDashboard();
      } else {
        if (authScreen) authScreen.classList.remove('hidden');
        if (dashboardScreen) dashboardScreen.classList.add('hidden');
      }
    });

    if (loginForm) {
      loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (loginError) loginError.classList.add('hidden');
        try {
          await signInWithEmailAndPassword(auth, loginEmail.value.trim(), loginPassword.value);
        } catch {
          if (loginError) {
            loginError.textContent = 'Email o contraseña incorrectos.';
            loginError.classList.remove('hidden');
          }
        }
      });
    }

    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => signOut(auth));
    }
  }
})();