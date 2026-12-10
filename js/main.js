(() => {
  'use strict';

  const WHATSAPP_NUMBER = '59894795675';

  // ==================== CUPONERAS DISPONIBLES (ESTRUCTURA LISTA PARA ADMIN) ====================
  const CUPONERAS_DATA = [
    {
      id: 'cuponera-piernas-cansadas',
      tag: '100% Manual • Sin aparatología',
      title: 'Drenaje Linfático — Piernas Cansadas',
      subtitle: 'Ideal si buscás aliviar retención de líquidos sin equipos',
      sessions: '8 sesiones',
      price: '$6.000',
      priceNote: 'Plan completo',
      featured: true,
      bookingValue: 'Cuponera Drenaje Linfático — Piernas cansadas (8 sesiones • $6.000)',
      highlights: [
        'Técnica 100% manual, suave y sin aparatología.',
        'Desinflama, mejora la circulación y alivia piernas cansadas.',
        'Incluye valoración previa y seguimiento personalizado.'
      ]
    },
    {
      id: 'cuponera-lipoescultura-manual',
      tag: '100% Manual • Sin aparatología',
      title: 'Lipoescultura Manual',
      subtitle: 'Todo el cuerpo • Maniobras modeladoras manuales',
      sessions: '8 sesiones',
      price: '$7.000',
      priceNote: 'Plan completo',
      featured: true,
      bookingValue: 'Cuponera Lipoescultura Manual — Todo el cuerpo (8 sesiones • $7.000)',
      highlights: [
        'Trabajo integral en todo el cuerpo sin uso de equipos.',
        'Pensado para quienes prefieren técnicas manuales o no tuvieron buena experiencia con aparatología.',
        'Modela, activa la circulación y acompaña la firmeza.'
      ]
    },
    {
      id: 'cuponera-full-body',
      tag: 'Plan Corporal Integral',
      title: 'Cuponera Full Body',
      subtitle: '2 zonas a elección según tu evaluación inicial',
      sessions: '10 sesiones',
      price: '$8.500',
      priceNote: 'Plan completo',
      featured: false,
      bookingValue: 'Cuponera Full Body — 2 zonas a elección (10 sesiones • $8.500)',
      highlights: [
        'Enfoque personalizado en 2 zonas a elección.',
        'Plan de 10 sesiones adaptado a tus objetivos y hábitos.',
        'Seguimiento de medidas y evolución.'
      ]
    },
    {
      id: 'cuponera-anticelulitis',
      tag: 'Técnicas Combinadas',
      title: 'Tratamiento Anticelulitis',
      subtitle: '1 zona a tratar • Vacumterapia, Maderoterapia y Ondas rusas',
      sessions: 'Cuponera 1 zona',
      price: '$6.000',
      priceNote: 'Plan completo',
      featured: false,
      bookingValue: 'Cuponera Tratamiento Anticelulitis — 1 zona ($6.000)',
      highlights: [
        'Combina Vacumterapia, Maderoterapia y Ondas rusas.',
        'Focalizado en 1 zona específica a tratar.',
        'Mejora textura de la piel, tonifica y activa la circulación.'
      ]
    },
    {
      id: 'cuponera-kao-lift',
      tag: 'Facial Manual • Terapeuta Oficial',
      title: 'Cuponera Especial Kao Lift',
      subtitle: 'Lifting Facial Japonés • Sesión individual $2.000',
      sessions: 'Cuponera especial',
      price: '$1.500',
      priceNote: 'por sesión',
      featured: false,
      bookingValue: 'Cuponera Especial Kao Lift ($1.500 por sesión)',
      highlights: [
        'Ahorrá $500 por sesión respecto al valor individual ($2.000).',
        'Técnica manual facial integrativa sin aparatología invasiva.',
        'Mirada más fresca, firmeza y contorno mandibular definido.'
      ]
    }
  ];

  // ==================== CARTA DE SERVICIOS (FIJOS Y POR AGENDA) ====================
  const SERVICES_DATA = [
    {
      id: 'kao-lift',
      title: 'Kao Lift • Lifting Facial Japonés',
      category: 'Faciales',
      modality: 'Tratamiento fijo • Manual',
      duration: 'Sesión $2.000 • Cuponera $1.500/ses.',
      shortDesc: 'Técnica manual facial integrativa realizada por Angélica Tamaronis (Terapeuta Oficial Certificada) con resultados visibles desde la primera sesión.',
      fullDesc: 'Método manual facial integrativo que armoniza, reafirma y embellece el rostro suavizando tensiones y definiendo el contorno facial y mandibular. Valor individual $2.000 o $1.500 por sesión en cuponera especial.',
      benefits: [
        'Mirada más fresca, descansada y piel luminosa.',
        'Efecto tensor y definición progresiva del óvalo facial.',
        'Realizado por Angélica Tamaronis (Certificación Oficial Ki-Zen Reg. 8105301).'
      ],
      image: './assets/img/kao-lift-1.jpg'
    },
    {
      id: 'limpieza-facial-profunda',
      title: 'Limpieza Facial Profunda',
      category: 'Faciales',
      modality: 'Tratamiento fijo',
      duration: '60 min',
      shortDesc: 'Higiene facial completa adaptada a tu tipo de piel para renovar, descongestionar y devolver luminosidad al rostro.',
      fullDesc: 'Protocolo personalizado tras diagnóstico de piel para limpiar en profundidad, equilibrar impurezas y preparar el rostro para una mejor hidratación y oxigenación.',
      benefits: [
        'Elimina impurezas y células muertas suavemente.',
        'Mejora la textura, suavidad y luminosidad del rostro.',
        'Se adapta a las necesidades de cada tipo de piel.'
      ],
      image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'peelings-quimicos',
      title: 'Peelings Químicos',
      category: 'Faciales',
      modality: 'Tratamiento fijo',
      duration: '45 - 50 min',
      shortDesc: 'Renovación celular controlada para unificar el tono, suavizar marcas y mejorar la calidad de la piel.',
      fullDesc: 'Tratamiento facial específico aplicado según evaluación previa de la piel y época del año para estimular la renovación cutánea de manera segura y responsable.',
      benefits: [
        'Ayuda a unificar el tono y mejorar la textura cutánea.',
        'Atenúa líneas finas, manchas superficiales y marcas.',
        'Incluye asesoramiento de cuidados domiciliarios.'
      ],
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'dermaplaning',
      title: 'Dermaplaning',
      category: 'Faciales',
      modality: 'Tratamiento fijo',
      duration: '45 - 60 min',
      shortDesc: 'Exfoliación física suave que retira células muertas y vello fino facial, dejando la piel ultra lisa y luminosa.',
      fullDesc: 'Técnica facial indolora que aporta un efecto glow inmediato, mejora la absorción de activos hidratantes y deja una textura uniforme en el rostro.',
      benefits: [
        'Piel inmediatamente más suave, pareja y luminosa.',
        'Potencia la absorción de principios activos posteriores.',
        'Ideal antes de eventos o como renovación facial.'
      ],
      image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'hidra-gloss',
      title: 'Hidra Gloss • Hidratación de Labios',
      category: 'Faciales',
      modality: 'Tratamiento fijo',
      duration: '40 - 50 min',
      shortDesc: 'Hidratación profunda y revitalización de labios con dermapen para devolver suavidad, brillo natural y jugosidad.',
      fullDesc: 'Tratamiento labial con dermapen y activos hidratantes que repara labios resecos o agrietados, suaviza líneas finas y realza el aspecto saludable natural sin relleno.',
      benefits: [
        'Hidratación intensa y regeneración de la mucosa labial.',
        'Efecto gloss natural con labios más suaves y definidos.',
        'Procedimiento seguro y personalizado.'
      ],
      image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'drenaje-linfatico',
      title: 'Drenaje Linfático Manual',
      category: 'Corporales',
      modality: '100% Manual • Sin aparatología',
      duration: '50 - 60 min • Cuponera 8x$6.000',
      shortDesc: 'Maniobras manuales suaves que eliminan líquidos retenidos, desinflaman y alivian la sensación de piernas cansadas.',
      fullDesc: 'Técnica 100% manual sin aparatología, ideal para aliviar retención de líquidos, desinflamar y aportar bienestar. Disponible en sesión o cuponera de 8 sesiones por $6.000.',
      benefits: [
        '100% manual, sin equipos ni aparatología.',
        'Elimina líquidos retenidos y mejora la circulación.',
        'Alivia la pesadez y deja sensación de piernas livianas.'
      ],
      image: './assets/img/promo-8-sesiones.jpg'
    },
    {
      id: 'lipoescultura-manual',
      title: 'Lipoescultura Manual',
      category: 'Corporales',
      modality: '100% Manual • Sin aparatología',
      duration: 'Cuponera 8 sesiones • $7.000',
      shortDesc: 'Modelado corporal integral realizado únicamente con técnicas manuales, ideal si preferís evitar aparatología.',
      fullDesc: 'Tratamiento corporal completo en todo el cuerpo basado exclusivamente en maniobras manuales especializadas, pensado para quienes buscan resultados sin aparatología.',
      benefits: [
        'Sin aparatología: 100% trabajo manual personalizado.',
        'Modela el contorno corporal y activa la circulación.',
        'Disponible en cuponera de 8 sesiones para todo el cuerpo ($7.000).'
      ],
      image: './assets/img/promo-8-sesiones.jpg'
    },
    {
      id: 'maderoterapia',
      title: 'Maderoterapia',
      category: 'Corporales',
      modality: 'Tratamiento fijo • Manual con maderas',
      duration: '45 - 50 min',
      shortDesc: 'Modela el cuerpo, ayuda a reducir la celulitis, activa la circulación, tonifica y reafirma mediante elementos de madera.',
      fullDesc: 'Técnica corporal que utiliza piezas anatómicas de madera para modelar la silueta, activar la circulación y acompañar la reducción de celulitis y flacidez.',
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
      modality: 'Tratamiento fijo',
      duration: '40 min',
      shortDesc: 'Modela la silueta, mejora la circulación, ayuda a reducir la celulitis y reafirma la piel.',
      fullDesc: 'Aparatología orientada a movilizar tejidos, mejorar la circulación y acompañar el modelado corporal y la firmeza cutánea según evaluación previa.',
      benefits: [
        'Modela la silueta y reafirma la piel.',
        'Mejora la circulación.',
        'Forma parte también de la Cuponera Anticelulitis ($6.000).'
      ],
      image: './assets/img/promo-8-sesiones.jpg'
    },
    {
      id: 'electrodos',
      title: 'Electrodos',
      category: 'Aparatología',
      modality: 'Tratamiento fijo',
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
      id: 'tarde-spa-amigas',
      title: 'Tarde de Spa entre amigas',
      category: 'Experiencias',
      modality: 'Tratamiento fijo • Grupos',
      duration: 'Experiencia grupal',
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
      id: 'masaje-relajante',
      title: 'Masaje Relajante con Luz Infrarroja',
      category: 'Masajes',
      modality: 'Tratamiento fijo • Con luz infrarroja',
      duration: '60 min',
      shortDesc: 'Ritual pensado para bajar revoluciones, aliviar tensiones cotidianas y armonizar cuerpo y mente con calor infrarrojo.',
      fullDesc: 'Sesión orientada a liberar el estrés acumulado combinando maniobras relajantes con luz infrarroja para promover una sensación de calma profunda en un espacio cálido y cuidado.',
      benefits: [
        'Reduce tensiones y fatiga mental con luz infrarroja.',
        'Favorece el descanso, la circulación y el bienestar general.',
        'Se adapta a tu estado del día tras la valoración inicial.'
      ],
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'masaje-descontracturante',
      title: 'Masajes Descontracturantes con Luz Infrarroja',
      category: 'Masajes',
      modality: 'Tratamiento fijo • Con luz infrarroja',
      duration: '50 - 60 min',
      shortDesc: 'Trabajo focalizado sobre sobrecargas y contracturas musculares acompañado de luz infrarroja para mayor alivio.',
      fullDesc: 'Enfocado en zonas de tensión muscular como espalda, cuello y hombros, integrando luz infrarroja y considerando tu actividad física, postura y hábitos diarios.',
      benefits: [
        'Alivia sobrecargas y contracturas musculares con luz infrarroja.',
        'Acompaña la recuperación y distensión muscular.',
        'Mejora la sensación de movilidad y confort.'
      ],
      image: 'https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'masaje-craneofacial',
      title: 'Masaje Craneofacial',
      category: 'Masajes',
      modality: 'Tratamiento fijo',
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
      modality: 'Tratamiento fijo',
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
    // ==================== SERVICIOS POR AGENDA (ESPECIALISTAS INVITADAS) ====================
    {
      id: 'micropigmentacion-labios',
      title: 'Micropigmentación de Labios',
      category: 'Por agenda',
      modality: 'Por agenda • Especialista invitada',
      duration: 'Coordinación previa',
      shortDesc: 'Realce de color, simetría y definición labial con acabado natural. Servicio realizado en el centro por especialista invitada con agenda previa.',
      fullDesc: 'Servicio brindado en Angel Spa por una profesional especialista que trabaja con nosotros mediante agenda coordinada. Ideal para dar tono saludable, armonizar contornos y lograr efecto buena cara duradero.',
      benefits: [
        'Define y armoniza el contorno y color de los labios.',
        'Acabado natural personalizado según tu tono de piel.',
        'Se coordina día y horario especial por agenda.'
      ],
      image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'microblading',
      title: 'Microblading de Cejas',
      category: 'Por agenda',
      modality: 'Por agenda • Especialista invitada',
      duration: 'Coordinación previa',
      shortDesc: 'Diseño pelo a pelo para rellenar, dar forma y armonizar la mirada. Realizado en Angel Spa por especialista invitada con agenda.',
      fullDesc: 'Técnica semipermanente de diseño de cejas realizada en nuestro espacio por especialista invitada con reserva previa. Respeta la dirección natural del vello y las proporciones de tu rostro.',
      benefits: [
        'Efecto pelo a pelo hipernatural y personalizado.',
        'Enmarca y equilibra la expresión de la mirada.',
        'Atención con coordinación de fecha por agenda.'
      ],
      image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'laminado-cejas',
      title: 'Laminado de Cejas',
      category: 'Por agenda',
      modality: 'Por agenda • Especialista invitada',
      duration: 'Coordinación previa',
      shortDesc: 'Alisado, nutrición y peinado fijador para lograr cejas más definidas, prolijas y con mayor volumen visual.',
      fullDesc: 'Servicio realizado por especialista invitada mediante agenda en Angel Spa. Disciplina el vello rebelde, aporta brillo y deja una ceja peinada y armoniosa durante semanas.',
      benefits: [
        'Cejas más ordenadas, definidas y con efecto lifting.',
        'No invasivo y con acabado natural.',
        'Consultá próximas fechas disponibles por agenda.'
      ],
      image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'reiki',
      title: 'Sesión de Reiki',
      category: 'Por agenda',
      modality: 'Por agenda • Terapeuta invitada',
      duration: 'Coordinación previa',
      shortDesc: 'Terapia energética complementaria para armonizar cuerpo, mente y emociones en un ambiente sereno.',
      fullDesc: 'Encuentro de armonización energética realizado en Angel Spa por terapeuta invitada mediante agenda previa. Acompaña procesos de descanso, calma mental y equilibrio emocional.',
      benefits: [
        'Promueve calma profunda y equilibrio emocional.',
        'Complementa el cuidado físico del cuerpo.',
        'Se reserva con fecha coordinada por agenda.'
      ],
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80'
    },
    // ==================== EN PAUSA / RETOMA EN BREVE ====================
    {
      id: 'terapia-hifu',
      title: 'Terapia HIFU',
      category: 'Aparatología',
      modality: 'Retoma en breve',
      duration: 'Agenda próxima',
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
      title: 'Depilación Definitiva Ice Titanium',
      category: 'Aparatología',
      modality: 'Retoma en breve',
      duration: 'Agenda próxima',
      shortDesc: 'Tecnología Ice Titanium presente en la carta de Angel Spa; actualmente en pausa y con retoma prevista en breve.',
      fullDesc: 'Mantenemos Depilación Definitiva con equipo Ice Titanium dentro de la propuesta de Angel Spa porque se retomará en breve. Escribinos si querés que te avisemos al retomar turnos.',
      benefits: [
        'Tecnología Ice Titanium incluida en la carta del centro.',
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
      name: 'Cuponeras Corporales Manuales',
      treatment: 'Drenaje Linfático y Lipoescultura Manual',
      category: 'corporales',
      rating: 5,
      quote: 'Opciones 100% manuales sin aparatología para modelar, activar la circulación y aliviar piernas cansadas con seguimiento personalizado.'
    }
  ];

  let activeServiceFilter = 'todos';
  let activeReviewFilter = 'todos';
  let reviewStartIndex = 0;
  let selectedModalService = null;

  const cuponerasGrid = document.getElementById('cuponeras-grid');
  const servicesGrid = document.getElementById('services-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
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
  const resetBookingBtn = document.getElementById('reset-booking-btn');

  // ==================== RENDER DE CUPONERAS MINIMALISTAS ====================
  function renderCuponeras() {
    if (!cuponerasGrid) return;
    cuponerasGrid.innerHTML = '';

    CUPONERAS_DATA.forEach((cup) => {
      const card = document.createElement('article');
      const borderClass = cup.featured
        ? 'border-oldrose/55 ring-1 ring-oldrose/15'
        : 'border-melon/65';

      card.className = `cuponera-card bg-pure rounded-[1.75rem] border ${borderClass} p-6 sm:p-7 shadow-soft flex flex-col justify-between`;

      const highlightsHtml = cup.highlights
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
            <span class="inline-block px-3 py-1 rounded-full bg-melon-tint text-oldrose-deep text-[11px] font-semibold tracking-wide">
              ${cup.tag}
            </span>
            <span class="text-xs font-semibold text-cocoa-muted bg-alabaster px-3 py-1 rounded-full border border-melon/45">
              ${cup.sessions}
            </span>
          </div>

          <h3 class="font-serif text-2xl sm:text-[1.7rem] font-semibold text-cocoa leading-snug">
            ${cup.title}
          </h3>
          <p class="text-xs sm:text-sm text-cocoa-muted mt-1.5 leading-relaxed">
            ${cup.subtitle}
          </p>

          <div class="my-5 py-4 px-4 rounded-2xl bg-alabaster border border-melon/45 flex items-baseline justify-between">
            <div>
              <span class="font-serif text-3xl sm:text-4xl font-bold text-oldrose tracking-tight">${cup.price}</span>
              <span class="text-xs text-cocoa-muted ml-1.5">${cup.priceNote}</span>
            </div>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-oldrose-deep">Cuponera</span>
          </div>

          <ul class="space-y-2 mb-6">
            ${highlightsHtml}
          </ul>
        </div>

        <button type="button" data-cuponera-book="${cup.bookingValue}" class="cuponera-book-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-oldrose text-pure text-sm font-semibold hover:bg-oldrose-deep transition-all shadow-xs">
          <span>Reservar cuponera</span>
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      `;

      cuponerasGrid.appendChild(card);
    });

    cuponerasGrid.querySelectorAll('.cuponera-book-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const value = btn.getAttribute('data-cuponera-book');
        prefillAndScrollToBooking(value);
      });
    });
  }

  // ==================== RENDER DE CARTA DE SERVICIOS ====================
  function renderServices(filterCategory) {
    if (!servicesGrid) return;

    const filtered = filterCategory === 'todos'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((item) => item.category === filterCategory);

    servicesGrid.innerHTML = '';

    filtered.forEach((service) => {
      const card = document.createElement('article');
      card.className = 'service-card bg-pure rounded-[1.75rem] border border-melon/50 overflow-hidden shadow-soft flex flex-col justify-between';

      const isPorAgenda = service.category === 'Por agenda';
      const badgeClass = isPorAgenda
        ? 'bg-oldrose text-pure'
        : 'bg-pure/95 text-oldrose-deep border border-melon/50';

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
            <span class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full backdrop-blur-sm text-[11px] font-semibold tracking-wide ${badgeClass}">
              ${service.category}
            </span>
            <span class="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-cocoa/75 text-pure text-[11px] font-medium">
              ${service.modality}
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
            ${isPorAgenda ? 'Consultar agenda' : 'Consultar'}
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
    modalBadgeExtra.textContent = service.modality;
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
        `• *Opción elegida:* ${service}`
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

  renderCuponeras();
  renderServices('todos');
  renderReviews();
})();
