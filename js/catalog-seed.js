export const DEFAULT_SETTINGS = {
  businessName: 'Angel Spa',
  owner: 'Angélica Tamaronis',
  whatsapp: '59894795675',
  whatsappDisplay: '094 795 675',
  calendarUrl: 'https://calendar.app.google/QCoJQ8EsSNk4FkvN6',
  address: 'Ituzaingó 1324, esq. Sarandí y Buenos Aires, apto. 303, piso 3 • Ciudad Vieja, Montevideo',
  hours: 'Lunes a viernes de 17:15 a 20:00 hs • Sábados de 09:00 a 16:00 hs',
  currency: '$U'
};

export const DEFAULT_CUPONERAS = [
  {
    id: 'cuponera-piernas-cansadas',
    active: true,
    featured: true,
    tag: '100% Manual • Sin aparatología',
    title: 'Drenaje Linfático — Piernas Cansadas',
    subtitle: 'Ideal si buscás aliviar retención de líquidos sin equipos',
    sessions: '8 sesiones',
    price: 6000,
    priceLabel: '$6.000',
    priceNote: 'Plan completo',
    bookingValue: 'Cuponera Drenaje Linfático — Piernas cansadas (8 sesiones • $6.000)',
    highlights: [
      'Técnica 100% manual, suave y sin aparatología.',
      'Desinflama, mejora la circulación y alivia piernas cansadas.',
      'Incluye valoración previa y seguimiento personalizado.'
    ]
  },
  {
    id: 'cuponera-lipoescultura-manual',
    active: true,
    featured: true,
    tag: '100% Manual • Sin aparatología',
    title: 'Lipoescultura Manual',
    subtitle: 'Todo el cuerpo • Maniobras modeladoras manuales',
    sessions: '8 sesiones',
    price: 7000,
    priceLabel: '$7.000',
    priceNote: 'Plan completo',
    bookingValue: 'Cuponera Lipoescultura Manual — Todo el cuerpo (8 sesiones • $7.000)',
    highlights: [
      'Trabajo integral en todo el cuerpo sin uso de equipos.',
      'Pensado para quienes prefieren técnicas manuales o no tuvieron buena experiencia con aparatología.',
      'Modela, activa la circulación y acompaña la firmeza.'
    ]
  },
  {
    id: 'cuponera-full-body',
    active: true,
    featured: false,
    tag: 'Plan Corporal Integral',
    title: 'Cuponera Full Body',
    subtitle: '2 zonas a elección según tu evaluación inicial',
    sessions: '10 sesiones',
    price: 8500,
    priceLabel: '$8.500',
    priceNote: 'Plan completo',
    bookingValue: 'Cuponera Full Body — 2 zonas a elección (10 sesiones • $8.500)',
    highlights: [
      'Enfoque personalizado en 2 zonas a elección.',
      'Plan de 10 sesiones adaptado a tus objetivos y hábitos.',
      'Seguimiento de medidas y evolución.'
    ]
  },
  {
    id: 'cuponera-anticelulitis',
    active: true,
    featured: false,
    tag: 'Técnicas Combinadas',
    title: 'Tratamiento Anticelulitis',
    subtitle: '1 zona a tratar • Vacumterapia, Maderoterapia y Ondas rusas',
    sessions: 'Cuponera 1 zona',
    price: 6000,
    priceLabel: '$6.000',
    priceNote: 'Plan completo',
    bookingValue: 'Cuponera Tratamiento Anticelulitis — 1 zona ($6.000)',
    highlights: [
      'Combina Vacumterapia, Maderoterapia y Ondas rusas.',
      'Focalizado en 1 zona específica a tratar.',
      'Mejora textura de la piel, tonifica y activa la circulación.'
    ]
  },
  {
    id: 'cuponera-kao-lift',
    active: true,
    featured: false,
    tag: 'Facial Manual • Terapeuta Oficial',
    title: 'Cuponera Especial Kao Lift',
    subtitle: 'Lifting Facial Japonés • Sesión individual $2.000',
    sessions: 'Cuponera especial',
    price: 1500,
    priceLabel: '$1.500',
    priceNote: 'por sesión',
    bookingValue: 'Cuponera Especial Kao Lift ($1.500 por sesión)',
    highlights: [
      'Ahorrá $500 por sesión respecto al valor individual ($2.000).',
      'Técnica manual facial integrativa sin aparatología invasiva.',
      'Mirada más fresca, firmeza y contorno mandibular definido.'
    ]
  }
];

export const DEFAULT_SERVICES = [
  {
    id: 'kao-lift',
    active: true,
    category: 'Faciales',
    title: 'Kao Lift • Lifting Facial Japonés',
    modality: 'Tratamiento fijo • Manual',
    duration: 'Sesión $2.000 • Cuponera $1.500/ses.',
    shortDesc: 'Técnica manual facial integrativa realizada por Angélica Tamaronis con resultados visibles desde la primera sesión.',
    fullDesc: 'Método manual facial integrativo que armoniza, reafirma y embellece el rostro suavizando tensiones y definiendo el contorno facial y mandibular.',
    benefits: [
      'Mirada más fresca, descansada y piel luminosa.',
      'Efecto tensor y definición progresiva del óvalo facial.',
      'Certificación Oficial Ki-Zen Reg. 8105301.'
    ],
    image: './assets/img/kao-lift-1.jpg'
  },
  {
    id: 'limpieza-facial-profunda',
    active: true,
    category: 'Faciales',
    title: 'Limpieza Facial Profunda',
    modality: 'Tratamiento fijo',
    duration: '60 min',
    shortDesc: 'Higiene facial completa adaptada a tu tipo de piel para renovar y devolver luminosidad.',
    fullDesc: 'Protocolo personalizado tras diagnóstico de piel para limpiar en profundidad y equilibrar impurezas.',
    benefits: [
      'Elimina impurezas y células muertas suavemente.',
      'Mejora la textura, suavidad y luminosidad del rostro.'
    ],
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'peelings-quimicos',
    active: true,
    category: 'Faciales',
    title: 'Peelings Químicos',
    modality: 'Tratamiento fijo',
    duration: '45 - 50 min',
    shortDesc: 'Renovación celular controlada para unificar el tono y mejorar la calidad de la piel.',
    fullDesc: 'Tratamiento facial específico aplicado según evaluación previa de la piel.',
    benefits: [
      'Ayuda a unificar el tono y mejorar la textura cutánea.',
      'Incluye asesoramiento de cuidados domiciliarios.'
    ],
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'dermaplaning',
    active: true,
    category: 'Faciales',
    title: 'Dermaplaning',
    modality: 'Tratamiento fijo',
    duration: '45 - 60 min',
    shortDesc: 'Exfoliación física suave que retira células muertas y vello fino facial.',
    fullDesc: 'Técnica facial indolora que aporta un efecto glow inmediato.',
    benefits: [
      'Piel inmediatamente más suave, pareja y luminosa.',
      'Ideal antes de eventos o como renovación facial.'
    ],
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hidra-gloss',
    active: true,
    category: 'Faciales',
    title: 'Hidra Gloss • Hidratación de Labios',
    modality: 'Tratamiento fijo',
    duration: '40 - 50 min',
    shortDesc: 'Hidratación profunda y revitalización de labios con dermapen.',
    fullDesc: 'Tratamiento labial con dermapen y activos hidratantes sin relleno.',
    benefits: [
      'Hidratación intensa y regeneración de la mucosa labial.',
      'Efecto gloss natural con labios más suaves.'
    ],
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'drenaje-linfatico',
    active: true,
    category: 'Corporales',
    title: 'Drenaje Linfático Manual',
    modality: '100% Manual • Sin aparatología',
    duration: '50 - 60 min • Cuponera 8x$6.000',
    shortDesc: 'Maniobras manuales suaves que eliminan líquidos retenidos y alivian piernas cansadas.',
    fullDesc: 'Técnica 100% manual sin aparatología, ideal para retención de líquidos.',
    benefits: [
      '100% manual, sin equipos.',
      'Alivia la pesadez y mejora la circulación.'
    ],
    image: './assets/img/promo-8-sesiones.jpg'
  },
  {
    id: 'lipoescultura-manual',
    active: true,
    category: 'Corporales',
    title: 'Lipoescultura Manual',
    modality: '100% Manual • Sin aparatología',
    duration: 'Cuponera 8 sesiones • $7.000',
    shortDesc: 'Modelado corporal integral realizado únicamente con técnicas manuales.',
    fullDesc: 'Tratamiento corporal completo en todo el cuerpo sin aparatología.',
    benefits: [
      'Sin aparatología: 100% trabajo manual.',
      'Modela el contorno corporal y activa la circulación.'
    ],
    image: './assets/img/promo-8-sesiones.jpg'
  },
  {
    id: 'maderoterapia',
    active: true,
    category: 'Corporales',
    title: 'Maderoterapia',
    modality: 'Tratamiento fijo • Manual con maderas',
    duration: '45 - 50 min',
    shortDesc: 'Modela el cuerpo, ayuda a reducir la celulitis, tonifica y reafirma.',
    fullDesc: 'Técnica corporal con piezas anatómicas de madera.',
    benefits: [
      'Activa la circulación.',
      'Tonifica y reafirma.'
    ],
    image: './assets/img/promo-8-sesiones.jpg'
  },
  {
    id: 'vacuumterapia',
    active: true,
    category: 'Aparatología',
    title: 'Vacuumterapia',
    modality: 'Tratamiento fijo',
    duration: '40 min',
    shortDesc: 'Modela la silueta, mejora la circulación y reafirma la piel.',
    fullDesc: 'Aparatología orientada a movilizar tejidos y acompañar el modelado.',
    benefits: [
      'Mejora la circulación.',
      'Forma parte de la Cuponera Anticelulitis ($6.000).'
    ],
    image: './assets/img/promo-8-sesiones.jpg'
  },
  {
    id: 'electrodos',
    active: true,
    category: 'Aparatología',
    title: 'Electrodos',
    modality: 'Tratamiento fijo',
    duration: '30 - 40 min',
    shortDesc: 'Tonifican, reafirman, ayudan a modelar y mejoran la circulación.',
    fullDesc: 'Estimulación muscular integrada en planes corporales.',
    benefits: [
      'Tonifican y reafirman.',
      'Mejoran la circulación.'
    ],
    image: './assets/img/promo-8-sesiones.jpg'
  },
  {
    id: 'tarde-spa-amigas',
    active: true,
    category: 'Experiencias',
    title: 'Tarde de Spa entre amigas',
    modality: 'Tratamiento fijo • Grupos',
    duration: 'Experiencia grupal',
    shortDesc: 'Limpieza facial, esmaltado semipermanente, exfoliación, masaje relajante, brindis y coffee break.',
    fullDesc: 'Experiencia grupal pensada para disfrutar juntas y relajarse.',
    benefits: [
      'Incluye brindis y coffee break.',
      'Atención personalizada en grupo.'
    ],
    image: './assets/img/tarde-spa-amigas.jpg'
  },
  {
    id: 'masaje-relajante',
    active: true,
    category: 'Masajes',
    title: 'Masaje Relajante con Luz Infrarroja',
    modality: 'Tratamiento fijo • Con luz infrarroja',
    duration: '60 min',
    shortDesc: 'Alivia tensiones cotidianas y armoniza cuerpo y mente con calor infrarrojo.',
    fullDesc: 'Sesión orientada a liberar el estrés acumulado.',
    benefits: [
      'Favorece el descanso y el bienestar general.'
    ],
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'masaje-descontracturante',
    active: true,
    category: 'Masajes',
    title: 'Masajes Descontracturantes con Luz Infrarroja',
    modality: 'Tratamiento fijo • Con luz infrarroja',
    duration: '50 - 60 min',
    shortDesc: 'Trabajo focalizado sobre sobrecargas y contracturas musculares.',
    fullDesc: 'Enfocado en espalda, cuello y hombros con apoyo de luz infrarroja.',
    benefits: [
      'Mejora la sensación de movilidad y confort.'
    ],
    image: 'https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'masaje-craneofacial',
    active: true,
    category: 'Masajes',
    title: 'Masaje Craneofacial',
    modality: 'Tratamiento fijo',
    duration: '40 min',
    shortDesc: 'Maniobras suaves en rostro, cuero cabelludo y zona cervical.',
    fullDesc: 'Ideal para liberar tensión en mandíbula, frente y cuello.',
    benefits: [
      'Aporta sensación de calma y claridad.'
    ],
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'micropigmentacion-labios',
    active: true,
    category: 'Por agenda',
    title: 'Micropigmentación de Labios',
    modality: 'Por agenda • Especialista invitada',
    duration: 'Coordinación previa',
    shortDesc: 'Realce de color, simetría y definición labial por agenda.',
    fullDesc: 'Servicio realizado por especialista invitada mediante coordinación previa.',
    benefits: [
      'Acabado natural personalizado.'
    ],
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'microblading',
    active: true,
    category: 'Por agenda',
    title: 'Microblading de Cejas',
    modality: 'Por agenda • Especialista invitada',
    duration: 'Coordinación previa',
    shortDesc: 'Diseño pelo a pelo para rellenar y armonizar la mirada por agenda.',
    fullDesc: 'Técnica semipermanente realizada con reserva previa.',
    benefits: [
      'Efecto pelo a pelo hipernatural.'
    ],
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'laminado-cejas',
    active: true,
    category: 'Por agenda',
    title: 'Laminado de Cejas',
    modality: 'Por agenda • Especialista invitada',
    duration: 'Coordinación previa',
    shortDesc: 'Alisado, nutrición y peinado fijador por agenda.',
    fullDesc: 'Servicio realizado por especialista invitada mediante agenda.',
    benefits: [
      'Cejas ordenadas y con efecto lifting.'
    ],
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'reiki',
    active: true,
    category: 'Por agenda',
    title: 'Sesión de Reiki',
    modality: 'Por agenda • Terapeuta invitada',
    duration: 'Coordinación previa',
    shortDesc: 'Terapia energética complementaria para armonizar cuerpo y mente.',
    fullDesc: 'Encuentro de armonización energética por agenda previa.',
    benefits: [
      'Promueve calma profunda y equilibrio emocional.'
    ],
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80'
  }
];
