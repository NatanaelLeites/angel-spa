import { getSettings, getCuponeras, getServices } from './store.js';
import {
  DEFAULT_SETTINGS,
  DEFAULT_CUPONERAS,
  DEFAULT_SERVICES
} from './catalog-seed.js';

(() => {
  'use strict';

  let WHATSAPP_NUMBER = DEFAULT_SETTINGS.whatsapp;
  let GOOGLE_CALENDAR_URL = DEFAULT_SETTINGS.calendarUrl;
  let CUPONERAS_DATA = structuredClone(DEFAULT_CUPONERAS);
  let SERVICES_DATA = structuredClone(DEFAULT_SERVICES);

  const CATEGORY_ORDER = [
    'Faciales',
    'Corporales',
    'Masajes',
    'Aparatología',
    'Por agenda',
    'Experiencias'
  ];

  const REVIEWS_DATA = [
    {
      name: 'Caso Kao Lift • 1ª sesión',
      treatment: 'Mirada y contorno facial',
      category: 'faciales-bienestar',
      rating: 5,
      quote: 'Desde la primera sesión se aprecia una mirada más fresca, piel más lisa y luminosa y un contorno más definido.'
    },
    {
      name: 'Caso Kao Lift • 3ª sesión',
      treatment: 'Firmeza y contorno facial',
      category: 'faciales-bienestar',
      rating: 5,
      quote: 'A la tercera sesión se destacan cambios visibles en la firmeza, la mirada más descansada y el contorno facial armonizado.'
    },
    {
      name: 'Cuponeras Corporales Manuales',
      treatment: 'Drenaje Linfático y Lipoescultura Manual',
      category: 'corporales',
      rating: 5,
      quote: 'Opciones 100% manuales sin aparatología para modelar, activar la circulación y aliviar piernas cansadas con seguimiento personalizado.'
    }
  ];

  let activeServiceFilter = 'todos';
  let activeViewMode = 'list'; // 'list' | 'grid'
  let activeReviewFilter = 'todos';
  let reviewStartIndex = 0;
  let selectedModalService = null;

  // Referencias DOM
  const cuponerasGrid = document.getElementById('cuponeras-grid');
  const servicesGrid = document.getElementById('services-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const viewListBtn = document.getElementById('view-list-btn');
  const viewGridBtn = document.getElementById('view-grid-btn');
  const reviewsContainer = document.getElementById('reviews-container');
  const reviewFilterButtons = document.querySelectorAll('.review-filter-btn');
  const prevReviewBtn = document.getElementById('prev-review-btn');
  const nextReviewBtn = document.getElementById('next-review-btn');

  const serviceModal = document.getElementById('service-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const modalImage = document.getElementById('modal-image');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDuration = document.getElementById('modal-duration');
  const modalBadgeExtra = document.getElementById('modal-badge-extra');
  const modalDescription = document.getElementById('modal-description');
  const modalBenefits = document.getElementById('modal-benefits');
  const modalBookBtn = document.getElementById('modal-book-btn');

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const scrollTopBtn = document.getElementById('scroll-top-btn');

  const expressBookingForm = document.getElementById('express-booking-form');
  const expressServiceSelect = document.getElementById('express-service-select');
  const bookingForm = document.getElementById('booking-form');
  const clientNameInput = document.getElementById('client-name');
  const clientContactInput = document.getElementById('client-contact');
  const clientServiceSelect = document.getElementById('client-service');
  const clientDatetimeInput = document.getElementById('client-datetime');
  const clientMessageInput = document.getElementById('client-message');
  const errorName = document.getElementById('error-name');
  const errorContact = document.getElementById('error-contact');
  const bookingConfirmation = document.getElementById('booking-confirmation');
  const confirmationSummary = document.getElementById('confirmation-summary');
  const directWaLaunch = document.getElementById('direct-wa-launch');
  const calendarConfirmLink = document.getElementById('calendar-confirm-link');
  const resetBookingBtn = document.getElementById('reset-booking-btn');

  // ==================== APLICAR AJUSTES DINÁMICOS ====================
  function applySettingsToDOM(settings) {
    if (!settings) return;

    WHATSAPP_NUMBER = settings.whatsapp || DEFAULT_SETTINGS.whatsapp;
    GOOGLE_CALENDAR_URL = settings.calendarUrl || '';

    const displayWa = settings.whatsappDisplay || DEFAULT_SETTINGS.whatsappDisplay;

    // Actualizar enlaces directos de WhatsApp en hero, footer y botón flotante
    document.querySelectorAll('a[href*="wa.me/"]').forEach((anchor) => {
      try {
        const url = new URL(anchor.href);
        url.pathname = `/${WHATSAPP_NUMBER}`;
        anchor.href = url.toString();
      } catch {
        // Ignorar si no es URL válida
      }
      if (anchor.textContent.includes('094 795 675')) {
        anchor.textContent = anchor.textContent.replace('094 795 675', displayWa);
      }
    });

    // Opcional: si agregás data-setting="hours" / "address" / "whatsapp" en index.html se actualizan solos
    document.querySelectorAll('[data-setting="hours"]').forEach((el) => {
      if (settings.hours) el.textContent = settings.hours;
    });
    document.querySelectorAll('[data-setting="address"]').forEach((el) => {
      if (settings.address) el.textContent = settings.address;
    });
    document.querySelectorAll('[data-setting="whatsapp"]').forEach((el) => {
      el.textContent = displayWa;
    });
  }

  // ==================== SELECTS UNIFICADOS ====================
  function populateBookingSelects() {
    const selects = [expressServiceSelect, clientServiceSelect].filter(Boolean);
    if (selects.length === 0) return;

    const options = [
      { value: 'Evaluación Personalizada', label: 'Evaluación Personalizada' },
      ...CUPONERAS_DATA.filter((c) => c.active !== false).map((c) => ({
        value: c.bookingValue || `${c.title} (${c.sessions} • ${c.priceLabel || `$${c.price}`})`,
        label: c.bookingValue || `${c.title} (${c.sessions} • ${c.priceLabel || `$${c.price}`})`
      })),
      ...SERVICES_DATA.filter((s) => s.active !== false).map((s) => ({
        value: s.title,
        label: s.category === 'Por agenda' ? `${s.title} (Por agenda)` : s.title
      }))
    ];

    selects.forEach((select) => {
      select.innerHTML = '';
      options.forEach((opt) => {
        const optionEl = document.createElement('option');
        optionEl.value = opt.value;
        optionEl.textContent = opt.label;
        select.appendChild(optionEl);
      });
    });
  }

  // ==================== RENDER CUPONERAS ====================
  function renderCuponeras() {
    if (!cuponerasGrid) return;
    cuponerasGrid.innerHTML = '';

    CUPONERAS_DATA.filter((cup) => cup.active !== false).forEach((cup) => {
      const card = document.createElement('article');
      const borderClass = cup.featured
        ? 'border-oldrose/55 ring-1 ring-oldrose/15'
        : 'border-melon/65';

      const displayPrice = cup.priceLabel
        || (typeof cup.price === 'number'
          ? `$${cup.price.toLocaleString('es-UY')}`
          : cup.price);

      const bookingValue = cup.bookingValue
        || `Cuponera ${cup.title} (${cup.sessions} • ${displayPrice})`;

      card.className = `cuponera-card bg-pure rounded-[1.75rem] border ${borderClass} p-6 sm:p-7 shadow-soft flex flex-col justify-between`;

      const highlightsHtml = (cup.highlights || [])
        .map(
          (item) => `
          <li class="flex items-start gap-2.5 text-xs sm:text-sm text-cocoa-muted leading-relaxed">
            <span class="w-4 h-4 rounded-full bg-melon-tint text-oldrose flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">✓</span>
            <span>${item}</span>
          </li>`
        )
        .join('');

      card.innerHTML = `
        <div>
          <div class="flex items-center justify-between gap-2 mb-4">
            <span class="inline-block px-3 py-1 rounded-full bg-melon-tint text-oldrose-deep text-[11px] font-semibold tracking-wide">${cup.tag || 'Cuponera'}</span>
            <span class="text-xs font-semibold text-cocoa-muted bg-alabaster px-3 py-1 rounded-full border border-melon/45">${cup.sessions || ''}</span>
          </div>
          <h3 class="font-serif text-2xl sm:text-[1.7rem] font-semibold text-cocoa leading-snug">${cup.title}</h3>
          <p class="text-xs sm:text-sm text-cocoa-muted mt-1.5 leading-relaxed">${cup.subtitle || ''}</p>
          <div class="my-5 py-4 px-4 rounded-2xl bg-alabaster border border-melon/45 flex items-baseline justify-between">
            <div>
              <span class="font-serif text-3xl sm:text-4xl font-bold text-oldrose tracking-tight">${displayPrice}</span>
              <span class="text-xs text-cocoa-muted ml-1.5">${cup.priceNote || ''}</span>
            </div>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-oldrose-deep">Cuponera</span>
          </div>
          <ul class="space-y-2 mb-6">${highlightsHtml}</ul>
        </div>
        <button type="button" data-cuponera-book="${bookingValue}" class="cuponera-book-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-oldrose text-pure text-sm font-semibold hover:bg-oldrose-deep transition-all shadow-xs">
          <span>Reservar cuponera</span>
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      `;

      cuponerasGrid.appendChild(card);
    });

    cuponerasGrid.querySelectorAll('.cuponera-book-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        prefillAndScrollToBooking(btn.getAttribute('data-cuponera-book'));
      });
    });
  }

  // ==================== RENDER SERVICIOS (LISTA O TARJETAS) ====================
  function renderServices(filterCategory) {
    if (!servicesGrid) return;

    const activeServices = SERVICES_DATA.filter((item) => item.active !== false);
    const categoriesToRender = filterCategory === 'todos'
      ? CATEGORY_ORDER
      : [filterCategory];

    servicesGrid.innerHTML = '';

    categoriesToRender.forEach((cat) => {
      const items = activeServices.filter((item) => item.category === cat);
      if (items.length === 0) return;

      const sectionBlock = document.createElement('div');
      sectionBlock.className = 'bg-pure rounded-[1.75rem] border border-melon/55 p-6 sm:p-8 shadow-soft';

      const headerHtml = `
        <div class="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-5 border-b border-melon/40">
          <h3 class="font-serif text-2xl sm:text-3xl font-semibold text-cocoa">${cat}</h3>
          <span class="text-xs font-semibold uppercase tracking-wider text-oldrose">${items.length} ${items.length === 1 ? 'servicio' : 'servicios'}</span>
        </div>
      `;

      if (activeViewMode === 'list') {
        const rowsHtml = items
          .map((service) => `
            <div class="py-4 first:pt-0 last:pb-0 border-b last:border-b-0 border-melon/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div class="space-y-1 max-w-2xl">
                <div class="flex flex-wrap items-center gap-2">
                  <h4 class="font-serif text-xl font-semibold text-cocoa">${service.title}</h4>
                  <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-melon-tint text-oldrose-deep">${service.duration}</span>
                </div>
                <p class="text-xs sm:text-sm text-cocoa-muted leading-relaxed">${service.shortDesc}</p>
              </div>
              <div class="flex items-center gap-2.5 shrink-0">
                <button type="button" data-service-id="${service.id}" class="open-detail-btn px-3.5 py-2 rounded-full border border-oldrose/35 text-xs font-semibold text-oldrose hover:bg-melon-tint transition-colors">
                  Detalles
                </button>
                <button type="button" data-quick-book="${service.title}" class="quick-book-btn px-4 py-2 rounded-full bg-oldrose text-pure text-xs font-semibold hover:bg-oldrose-deep transition-colors">
                  Consultar
                </button>
              </div>
            </div>
          `)
          .join('');

        sectionBlock.innerHTML = `${headerHtml}<div class="divide-y-0">${rowsHtml}</div>`;
      } else {
        const cardsHtml = items
          .map((service) => `
            <article class="service-card bg-alabaster rounded-2xl border border-melon/45 overflow-hidden flex flex-col justify-between">
              <div>
                <div class="relative h-44 overflow-hidden bg-melon-tint">
                  <img src="${service.image}" alt="${service.title}" loading="lazy" class="w-full h-full object-cover" onerror="this.onerror=null;this.src='https://placehold.co/600x400/FDF2EB/B37C7E?text=${encodeURIComponent(service.title)}';" />
                </div>
                <div class="p-5 pb-3">
                  <span class="text-[11px] font-semibold text-oldrose-deep">${service.duration}</span>
                  <h4 class="font-serif text-xl font-semibold text-cocoa mt-0.5 mb-1.5">${service.title}</h4>
                  <p class="text-xs sm:text-sm text-cocoa-muted leading-relaxed">${service.shortDesc}</p>
                </div>
              </div>
              <div class="px-5 pb-5 pt-2 flex items-center justify-between gap-2">
                <button type="button" data-service-id="${service.id}" class="open-detail-btn text-xs font-semibold text-oldrose hover:text-oldrose-deep">Ver detalles</button>
                <button type="button" data-quick-book="${service.title}" class="quick-book-btn px-3.5 py-1.5 rounded-full bg-oldrose text-pure text-xs font-semibold hover:bg-oldrose-deep">Consultar</button>
              </div>
            </article>
          `)
          .join('');

        sectionBlock.innerHTML = `${headerHtml}<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">${cardsHtml}</div>`;
      }

      servicesGrid.appendChild(sectionBlock);
    });

    servicesGrid.querySelectorAll('.open-detail-btn').forEach((btn) => {
      btn.addEventListener('click', () => openServiceModal(btn.getAttribute('data-service-id')));
    });

    servicesGrid.querySelectorAll('.quick-book-btn').forEach((btn) => {
      btn.addEventListener('click', () => prefillAndScrollToBooking(btn.getAttribute('data-quick-book')));
    });
  }

  // ==================== MODAL DE DETALLE ====================
  function openServiceModal(serviceId) {
    const service = SERVICES_DATA.find((s) => s.id === serviceId);
    if (!service || !serviceModal) return;

    selectedModalService = service;
    modalImage.src = service.image;
    modalImage.alt = service.title;
    modalImage.onerror = () => {
      modalImage.src = `https://placehold.co/800x500/FDF2EB/B37C7E?text=${encodeURIComponent(service.title)}`;
    };
    modalCategory.textContent = service.category;
    modalTitle.textContent = service.title;
    modalDuration.textContent = service.duration;
    modalBadgeExtra.textContent = service.modality;
    modalDescription.textContent = service.fullDesc || service.shortDesc;

    modalBenefits.innerHTML = '';
    (service.benefits || []).forEach((benefit) => {
      const li = document.createElement('li');
      li.className = 'flex items-start gap-2.5';
      li.innerHTML = `<span class="w-5 h-5 rounded-full bg-melon-tint text-oldrose flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span><span>${benefit}</span>`;
      modalBenefits.appendChild(li);
    });

    serviceModal.classList.remove('hidden');
    serviceModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeServiceModal() {
    if (!serviceModal) return;
    serviceModal.classList.add('hidden');
    serviceModal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeServiceModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeServiceModal);
  if (modalBookBtn) {
    modalBookBtn.addEventListener('click', () => {
      const titleToBook = selectedModalService ? selectedModalService.title : '';
      closeServiceModal();
      if (titleToBook) prefillAndScrollToBooking(titleToBook);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && serviceModal && !serviceModal.classList.contains('hidden')) {
      closeServiceModal();
    }
  });

  // ==================== PRELLENAR RESERVA ====================
  function prefillAndScrollToBooking(serviceTitle) {
    if (clientServiceSelect) {
      const matchingOption = Array.from(clientServiceSelect.options).find(
        (opt) =>
          opt.value.toLowerCase().includes(serviceTitle.toLowerCase()) ||
          serviceTitle.toLowerCase().includes(opt.value.toLowerCase())
      );
      if (matchingOption) {
        clientServiceSelect.value = matchingOption.value;
      } else {
        const customOption = new Option(serviceTitle, serviceTitle, true, true);
        clientServiceSelect.add(customOption);
      }
    }

    const contactSection = document.getElementById('contacto');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        if (clientNameInput) clientNameInput.focus();
      }, 600);
    }
  }

  // ==================== FILTROS Y VISTA ====================
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeServiceFilter = btn.getAttribute('data-filter');
      filterButtons.forEach((b) => {
        b.classList.remove('active', 'bg-oldrose', 'text-pure', 'shadow-sm');
        b.classList.add('bg-pure', 'text-cocoa', 'border', 'border-melon/60');
      });
      btn.classList.add('active', 'bg-oldrose', 'text-pure', 'shadow-sm');
      btn.classList.remove('bg-pure', 'text-cocoa', 'border', 'border-melon/60');
      renderServices(activeServiceFilter);
    });
  });

  function setViewMode(mode) {
    activeViewMode = mode;
    [
      [viewListBtn, mode === 'list'],
      [viewGridBtn, mode === 'grid']
    ].forEach(([btn, isActive]) => {
      if (!btn) return;
      btn.classList.toggle('bg-oldrose', isActive);
      btn.classList.toggle('text-pure', isActive);
      btn.classList.toggle('text-cocoa', !isActive);
    });
    renderServices(activeServiceFilter);
  }

  if (viewListBtn) viewListBtn.addEventListener('click', () => setViewMode('list'));
  if (viewGridBtn) viewGridBtn.addEventListener('click', () => setViewMode('grid'));

  // ==================== TESTIMONIOS ====================
  function renderReviews() {
    if (!reviewsContainer) return;
    const filtered = activeReviewFilter === 'todos'
      ? REVIEWS_DATA
      : REVIEWS_DATA.filter((r) => r.category === activeReviewFilter);

    reviewsContainer.innerHTML = '';
    const total = filtered.length;
    if (total === 0) return;

    const visibleCount = Math.min(3, total);
    for (let i = 0; i < visibleCount; i++) {
      const item = filtered[(reviewStartIndex + i) % total];
      const card = document.createElement('article');
      card.className = 'bg-pure rounded-[1.75rem] p-6 sm:p-7 border border-melon/50 shadow-soft flex flex-col justify-between';
      card.innerHTML = `
        <div>
          <div class="flex items-center justify-between mb-4">
            <span class="text-melon-deep text-sm tracking-widest" aria-label="${item.rating} de 5 estrellas">${'★'.repeat(item.rating)}</span>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-oldrose bg-oldrose-light px-3 py-1 rounded-full">Angel Spa</span>
          </div>
          <p class="text-sm sm:text-base text-cocoa leading-relaxed italic">“${item.quote}”</p>
        </div>
        <div class="pt-5 mt-5 border-t border-melon/35 flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-melon-tint text-oldrose font-serif font-bold text-lg flex items-center justify-center">${item.name.charAt(0)}</div>
          <div>
            <p class="font-semibold text-sm text-cocoa">${item.name}</p>
            <p class="text-xs text-cocoa-muted">${item.treatment}</p>
          </div>
        </div>
      `;
      reviewsContainer.appendChild(card);
    }
  }

  reviewFilterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeReviewFilter = btn.getAttribute('data-review-filter');
      reviewStartIndex = 0;
      reviewFilterButtons.forEach((b) => {
        b.classList.remove('active', 'bg-oldrose', 'text-pure');
        b.classList.add('text-cocoa');
      });
      btn.classList.add('active', 'bg-oldrose', 'text-pure');
      btn.classList.remove('text-cocoa');
      renderReviews();
    });
  });

  if (prevReviewBtn) {
    prevReviewBtn.addEventListener('click', () => {
      const filtered = activeReviewFilter === 'todos' ? REVIEWS_DATA : REVIEWS_DATA.filter((r) => r.category === activeReviewFilter);
      if (filtered.length > 0) {
        reviewStartIndex = (reviewStartIndex - 1 + filtered.length) % filtered.length;
        renderReviews();
      }
    });
  }

  if (nextReviewBtn) {
    nextReviewBtn.addEventListener('click', () => {
      const filtered = activeReviewFilter === 'todos' ? REVIEWS_DATA : REVIEWS_DATA.filter((r) => r.category === activeReviewFilter);
      if (filtered.length > 0) {
        reviewStartIndex = (reviewStartIndex + 1) % filtered.length;
        renderReviews();
      }
    });
  }

  // ==================== MENÚ MÓVIL & SCROLL ====================
  function toggleMobileMenu(forceClose = false) {
    const isCurrentlyHidden = mobileDrawer.classList.contains('hidden');
    if (forceClose || !isCurrentlyHidden) {
      mobileDrawer.classList.add('hidden');
      menuIconOpen.classList.remove('hidden');
      menuIconClose.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    } else {
      mobileDrawer.classList.remove('hidden');
      menuIconOpen.classList.add('hidden');
      menuIconClose.classList.remove('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
    }
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', () => toggleMobileMenu());
  mobileNavLinks.forEach((link) => link.addEventListener('click', () => toggleMobileMenu(true)));
  if (scrollTopBtn) scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // ==================== FORMULARIOS WHATSAPP + AGENDA ====================
  if (expressBookingForm) {
    expressBookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      prefillAndScrollToBooking(expressServiceSelect.value);
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = clientNameInput.value.trim();
      const contact = clientContactInput.value.trim();
      const service = clientServiceSelect.value;
      const datetime = clientDatetimeInput.value.trim();
      const message = clientMessageInput.value.trim();

      let hasError = false;
      errorName.classList.toggle('hidden', name.length >= 2);
      if (name.length < 2) hasError = true;

      errorContact.classList.toggle('hidden', contact.length >= 5);
      if (contact.length < 5) hasError = true;
      if (hasError) return;

      const waLines = [
        'Hola *Angel Spa* 🌸, me gustaría consultar/agendar:',
        `• *Nombre:* ${name}`,
        `• *Contacto:* ${contact}`,
        `• *Opción elegida:* ${service}`
      ];
      if (datetime) waLines.push(`• *Día/Horario preferido:* ${datetime}`);
      if (message) waLines.push(`• *Mensaje:* ${message}`);

      directWaLaunch.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waLines.join('\n'))}`;
      confirmationSummary.textContent = `Hola ${name}, preparamos tu consulta para "${service}". Enviá el detalle por WhatsApp para coordinar y confirmar asistencia en nuestra agenda.`;

      if (calendarConfirmLink && GOOGLE_CALENDAR_URL) {
        calendarConfirmLink.href = GOOGLE_CALENDAR_URL;
        calendarConfirmLink.classList.remove('hidden');
      }

      bookingForm.classList.add('hidden');
      bookingConfirmation.classList.remove('hidden');
    });
  }

  if (resetBookingBtn) {
    resetBookingBtn.addEventListener('click', () => {
      bookingConfirmation.classList.add('hidden');
      bookingForm.classList.remove('hidden');
    });
  }

  // ==================== ANIMACIÓN SCROLL ====================
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // ==================== ARRANQUE CON DATOS DE STORE ====================
  async function initApp() {
    try {
      const [settings, cuponeras, services] = await Promise.all([
        getSettings(),
        getCuponeras(),
        getServices()
      ]);

      applySettingsToDOM(settings);
      if (Array.isArray(cuponeras) && cuponeras.length > 0) {
        CUPONERAS_DATA = cuponeras;
      }
      if (Array.isArray(services) && services.length > 0) {
        SERVICES_DATA = services;
      }
    } catch (err) {
      console.warn('Usando catálogo por defecto:', err);
      applySettingsToDOM(DEFAULT_SETTINGS);
    }

    populateBookingSelects();
    renderCuponeras();
    renderServices('todos');
    renderReviews();
  }

  initApp();
})();