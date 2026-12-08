(() => {
  'use strict';

  const WHATSAPP_NUMBER = '59894795675';

  const SERVICES_DATA = [
    {
      id: 'tarde-spa-amigas',
      title: 'Tarde de Spa entre amigas',
      category: 'Experiencias',
      duration: 'Servicio fijo • Grupos',
      shortDesc: 'Incluye limpieza facial, esmaltado semipermanente, exfoliación corporal, masaje relajante, brindis y coffee break entre amigas.',
      fullDesc: 'Una experiencia pensada para disfrutar juntas y relajarse en grupo. Incluye limpieza facial, esmaltado semipermanente, exfoliación corporal, masaje relajante, brindis y coffee break entre amigas.',
      benefits: [
        'Limpieza facial, exfoliación corporal y masaje relajante.',
        'Esmaltado semipermanente.',
        'Brindis y coffee break para compartir entre amigas.'
      ],
      image: './assets/img/tarde-spa-amigas.jpg'
    },
    {
      id: 'drenaje-linfatico',
      title: 'Drenaje Linfático Manual',
      category: 'Corporales',
      duration: '50 - 60 min',
      shortDesc: 'Elimina líquidos retenidos, desinflama, mejora la circulación, favorece la eliminación de toxinas y da sensación de piernas livianas.',
      fullDesc: 'El Drenaje Linfático Manual es ideal para aliviar la retención de líquidos, desinflamar y aportar bienestar general. También forma parte de nuestra promo combinada de 8 sesiones por $6.000.',
      benefits: [
        'Elimina líquidos retenidos y desinflama.',
        'Mejora la circulación y favorece la eliminación de toxinas.',
        'Deja sensación de bienestar y piernas más livianas.'
      ],
      image: './assets/img/promo-8-sesiones.jpg'
    },
    {
      id: 'maderoterapia',
      title: 'Maderoterapia',
      category: 'Corporales',
      duration: '45 - 50 min',
      shortDesc: 'Modela el cuerpo, ayuda a reducir la celulitis, activa la circulación, tonifica y reafirma mediante elementos de madera.',
      fullDesc: 'Técnica corporal que utiliza piezas anatómicas de madera para modelar la silueta, activar la circulación y acompañar la reducción de celulitis y flacidez dentro de un plan adaptado a tu cuerpo.',
      benefits: [
        'Modela el cuerpo y ayuda a reducir la celulitis.',
        'Activa la circulación.',
        'Tonifica y reafirma.'
      ],
      image: './assets/img/promo-8-sesiones.jpg'
    },
    {
      id: 'vacuumterapia',
      title: 'Vacuumterapia',
      category: 'Aparatología',
      duration: '40 min',
      shortDesc: 'Modela la silueta, mejora la circulación, ayuda a reducir la celulitis y reafirma la piel.',
      fullDesc: 'Trabajo de aparatología orientado a movilizar tejidos, mejorar la circulación y acompañar el modelado corporal y la firmeza cutánea según tu evaluación previa.',
      benefits: [
        'Modela la silueta y reafirma la piel.',
        'Mejora la circulación.',
        'Ayuda a reducir la celulitis.'
      ],
      image: './assets/img/promo-8-sesiones.jpg'
    },
    {
      id: 'electrodos',
      title: 'Electrodos',
      category: 'Aparatología',
      duration: '30 - 40 min',
      shortDesc: 'Tonifican, reafirman, ayudan a modelar y mejoran la circulación.',
      fullDesc: 'Estimulación muscular y circulatoria integrada en planes corporales para tonificar, reafirmar y acompañar el trabajo de modelado.',
      benefits: [
        'Tonifican y reafirman.',
        'Ayudan a modelar.',
        'Mejoran la circulación.'
      ],
      image: './assets/img/promo-8-sesiones.jpg'
    },
    {
      id: 'kao-lift',
      title: 'Kao Lift • Técnica Manual Facial Integrativa',
      category: 'Faciales',
      duration: '45 - 60 min',
      shortDesc: 'Armoniza, reafirma y embellece el rostro con cambios visibles desde la primera sesión en mirada, firmeza y contorno.',
      fullDesc: 'Técnica manual facial integrativa enfocada en suavizar tensiones, refrescar la mirada, atenuar surcos y definir el contorno facial y mandibular de forma progresiva.',
      benefits: [
        'Mirada más fresca y descansada.',
        'Piel más firme, lisa y luminosa.',
        'Óvalo facial y contorno mandibular más definidos.'
      ],
      image: './assets/img/kao-lift-1.jpg'
    },
    {
      id: 'masaje-relajante',
      title: 'Masaje Relajante',
      category: 'Masajes',
      duration: '60 min',
      shortDesc: 'Ritual pensado para bajar revoluciones, aliviar tensiones cotidianas y armonizar cuerpo y mente.',
      fullDesc: 'Sesión orientada a liberar el estrés acumulado y promover una sensación de calma profunda en un espacio cálido y cuidado.',
      benefits: [
        'Reduce tensiones y fatiga mental.',
        'Favorece el descanso y el bienestar general.',
        'Se adapta a tu estado del día tras la valoración inicial.'
      ],
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'masaje-descontracturante',
      title: 'Masajes Deportivos y/o Descontracturantes',
      category: 'Masajes',
      duration: '50 - 60 min',
      shortDesc: 'Trabajo focalizado sobre sobrecargas y contracturas musculares para recuperar movilidad y alivio.',
      fullDesc: 'Enfocado en zonas de tensión muscular como espalda, cuello y hombros, teniendo en cuenta tu actividad física, postura y hábitos diarios.',
      benefits: [
        'Alivia sobrecargas y contracturas musculares.',
        'Acompaña la recuperación post-entrenamiento.',
        'Mejora la sensación de movilidad y confort.'
      ],
      image: 'https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'masaje-craneofacial',
      title: 'Masaje Craneofacial',
      category: 'Masajes',
      duration: '40 min',
      shortDesc: 'Maniobras suaves en rostro, cuero cabelludo y zona cervical para liberar tensiones acumuladas.',
      fullDesc: 'Ideal para quienes pasan muchas horas concentradas o con tensión en mandíbula, frente y cuello, aportando ligereza y descanso.',
      benefits: [
        'Alivia tensión facial, craneal y mandibular.',
        'Aporta sensación de calma y claridad.',
        'Complementa muy bien rutinas de cuidado facial.'
      ],
      image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'rituales-faciales',
      title: 'Rituales Faciales',
      category: 'Faciales',
      duration: '60 min',
      shortDesc: 'Cuidado facial personalizado según las necesidades de tu piel para devolver frescura, hidratación y luminosidad.',
      fullDesc: 'Protocolos faciales adaptados al estado de tu piel y tus hábitos, pensados para cuidar y revitalizar el rostro de manera responsable.',
      benefits: [
        'Atención adaptada a cada tipo y necesidad de piel.',
        'Aporta frescura, suavidad y luminosidad.',
        'Puede combinarse con técnicas manuales como Kao Lift.'
      ],
      image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'masaje-moldeador',
      title: 'Plan Corporal Combinado (8 sesiones • $6.000)',
      category: 'Corporales',
      duration: '8 sesiones • $6.000',
      shortDesc: 'Combina electrodos, vacuum, maderoterapia y masaje con drenaje linfático para modelar, cuidar y activar la circulación.',
      fullDesc: 'Promoción vigente de 8 sesiones a $6.000 integrando técnicas manuales y aparatología según la evaluación personalizada.',
      benefits: [
        'Modelá tu figura y cuidá tu cuerpo.',
        'Activá tu circulación y favorecé el drenaje.',
        'Incluye valoración previa para adaptar el plan a vos.'
      ],
      image: './assets/img/promo-8-sesiones.jpg'
    },
    {
      id: 'terapia-hifu',
      title: 'Terapia HIFU',
      category: 'Aparatología',
      duration: 'Retoma en breve',
      shortDesc: 'Servicio presente en la carta de Angel Spa; actualmente en pausa y con retoma prevista en breve.',
      fullDesc: 'Mantenemos Terapia HIFU dentro de la propuesta del centro porque se retomará en breve. Podés dejarnos tu consulta para avisarte cuando abra agenda.',
      benefits: [
        'Incluido en la oferta del centro con retoma próxima.',
        'Evaluación previa antes de iniciar cualquier protocolo.',
        'Consultá por WhatsApp para enterarte del regreso.'
      ],
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'depilacion-definitiva',
      title: 'Depilación Definitiva',
      category: 'Aparatología',
      duration: 'Retoma en breve',
      shortDesc: 'Servicio presente en la carta de Angel Spa; actualmente en pausa y con retoma prevista en breve.',
      fullDesc: 'Mantenemos Depilación Definitiva dentro de la propuesta de Angel Spa porque se retomará en breve. Escribinos si querés que te avisemos al retomar turnos.',
      benefits: [
        'Parte de la carta de tratamientos del centro.',
        'Retoma prevista en breve con consulta previa.',
        'Reservá contacto para cuando se habilite la agenda.'
      ],
      image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80'
    }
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
      name: 'Plan Corporal • 8 sesiones ($6.000)',
      treatment: 'Drenaje, vacuum, maderas y electrodos',
      category: 'corporales',
      rating: 5,
      quote: 'Combina técnicas para modelar la figura, cuidar el cuerpo, activar la circulación y aliviar la retención de líquidos.'
    }
  ];

  let activeServiceFilter = 'todos';
  let activeReviewFilter = 'todos';
  let reviewStartIndex = 0;
  let selectedModalService = null;

  const servicesGrid = document.getElementById('services-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const promoBookBtn = document.querySelector('.promo-book-btn');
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
  const resetBookingBtn = document.getElementById('reset-booking-btn');

  function renderServices(filterCategory) {
    if (!servicesGrid) return;

    const filtered = filterCategory === 'todos'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((item) => item.category === filterCategory);

    servicesGrid.innerHTML = '';

    filtered.forEach((service) => {
      const card = document.createElement('article');
      card.className = 'service-card bg-pure rounded-[1.75rem] border border-melon/50 overflow-hidden shadow-soft flex flex-col justify-between';

      card.innerHTML = `
        <div>
          <div class="relative h-52 overflow-hidden bg-melon-tint">
            <img
              src="${service.image}"
              alt="${service.title}"
              loading="lazy"
              class="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              onerror="this.onerror=null;this.src='https://placehold.co/600x400/FDF2EB/B37C7E?text=${encodeURIComponent(service.title)}';"
            />
            <span class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-pure/95 backdrop-blur-sm text-oldrose-deep text-[11px] font-semibold tracking-wide border border-melon/50">
              ${service.category}
            </span>
            <span class="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-cocoa/75 text-pure text-[11px] font-medium">
              ${service.duration}
            </span>
          </div>
          <div class="p-6 pb-4">
            <h3 class="font-serif text-2xl font-semibold text-cocoa leading-snug mb-2">${service.title}</h3>
            <p class="text-sm text-cocoa-muted leading-relaxed">${service.shortDesc}</p>
          </div>
        </div>
        <div class="px-6 pb-6 pt-2 flex items-center justify-between gap-3">
          <button type="button" data-service-id="${service.id}" class="open-detail-btn inline-flex items-center gap-1.5 text-sm font-semibold text-oldrose hover:text-oldrose-deep transition-colors">
            <span>Ver detalles</span>
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <button type="button" data-quick-book="${service.title}" class="quick-book-btn px-4 py-2 rounded-full bg-melon-tint text-oldrose-deep hover:bg-oldrose hover:text-pure text-xs font-semibold transition-colors">
            Consultar
          </button>
        </div>
      `;

      servicesGrid.appendChild(card);
    });

    servicesGrid.querySelectorAll('.open-detail-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-service-id');
        openServiceModal(id);
      });
    });

    servicesGrid.querySelectorAll('.quick-book-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const title = btn.getAttribute('data-quick-book');
        prefillAndScrollToBooking(title);
      });
    });
  }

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
    modalDescription.textContent = service.fullDesc;

    modalBenefits.innerHTML = '';
    service.benefits.forEach((benefit) => {
      const li = document.createElement('li');
      li.className = 'flex items-start gap-2.5';
      li.innerHTML = `
        <span class="w-5 h-5 rounded-full bg-melon-tint text-oldrose flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
        <span>${benefit}</span>
      `;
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
      if (titleToBook) {
        prefillAndScrollToBooking(titleToBook);
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !serviceModal.classList.contains('hidden')) {
      closeServiceModal();
    }
  });

  function prefillAndScrollToBooking(serviceTitle) {
    if (clientServiceSelect) {
      const matchingOption = Array.from(clientServiceSelect.options).find(
        (opt) => opt.value.toLowerCase().includes(serviceTitle.toLowerCase()) || serviceTitle.toLowerCase().includes(opt.value.toLowerCase())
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

  if (promoBookBtn) {
    promoBookBtn.addEventListener('click', () => {
      prefillAndScrollToBooking('Promo 8 Sesiones ($6.000)');
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-filter');
      activeServiceFilter = selected;

      filterButtons.forEach((b) => {
        b.classList.remove('active', 'bg-oldrose', 'text-pure', 'shadow-sm');
        b.classList.add('bg-pure', 'text-cocoa', 'border', 'border-melon/60');
      });

      btn.classList.add('active', 'bg-oldrose', 'text-pure', 'shadow-sm');
      btn.classList.remove('bg-pure', 'text-cocoa', 'border', 'border-melon/60');

      renderServices(activeServiceFilter);
    });
  });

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

      const stars = '★'.repeat(item.rating);
      card.innerHTML = `
        <div>
          <div class="flex items-center justify-between mb-4">
            <span class="text-melon-deep text-sm tracking-widest" aria-label="${item.rating} de 5 estrellas">${stars}</span>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-oldrose bg-oldrose-light px-3 py-1 rounded-full">Angel Spa</span>
          </div>
          <p class="text-sm sm:text-base text-cocoa leading-relaxed italic">“${item.quote}”</p>
        </div>
        <div class="pt-5 mt-5 border-t border-melon/35 flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-melon-tint text-oldrose font-serif font-bold text-lg flex items-center justify-center">
            ${item.name.charAt(0)}
          </div>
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
      const filtered = activeReviewFilter === 'todos'
        ? REVIEWS_DATA
        : REVIEWS_DATA.filter((r) => r.category === activeReviewFilter);
      if (filtered.length > 0) {
        reviewStartIndex = (reviewStartIndex - 1 + filtered.length) % filtered.length;
        renderReviews();
      }
    });
  }

  if (nextReviewBtn) {
    nextReviewBtn.addEventListener('click', () => {
      const filtered = activeReviewFilter === 'todos'
        ? REVIEWS_DATA
        : REVIEWS_DATA.filter((r) => r.category === activeReviewFilter);
      if (filtered.length > 0) {
        reviewStartIndex = (reviewStartIndex + 1) % filtered.length;
        renderReviews();
      }
    });
  }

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

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => toggleMobileMenu());
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => toggleMobileMenu(true));
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (expressBookingForm) {
    expressBookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const chosenService = expressServiceSelect.value;
      prefillAndScrollToBooking(chosenService);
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

      if (name.length < 2) {
        errorName.classList.remove('hidden');
        hasError = true;
      } else {
        errorName.classList.add('hidden');
      }

      if (contact.length < 5) {
        errorContact.classList.remove('hidden');
        hasError = true;
      } else {
        errorContact.classList.add('hidden');
      }

      if (hasError) return;

      const waLines = [
        `Hola *Angel Spa* 🌸, me gustaría consultar/agendar:`,
        `• *Nombre:* ${name}`,
        `• *Contacto:* ${contact}`,
        `• *Tratamiento:* ${service}`
      ];

      if (datetime) {
        waLines.push(`• *Día/Horario preferido:* ${datetime}`);
      }

      if (message) {
        waLines.push(`• *Mensaje:* ${message}`);
      }

      const encodedText = encodeURIComponent(waLines.join('\n'));
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;

      confirmationSummary.textContent = `Hola ${name}, preparamos tu consulta para "${service}". Hacé clic en el botón inferior para enviarla al WhatsApp de Angel Spa (094 795 675).`;
      directWaLaunch.href = waUrl;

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

  renderServices('todos');
  renderReviews();
})();