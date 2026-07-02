import { ServiceItem, ProjectItem, FAQItem, ContactPerson } from './types';

export const COLORS = {
  primaryBlue: '#02668d', // Dark Teal / Cyan
  primaryOrange: '#e94e1b', // Vibrant Orange
  accentOrange: '#ec6906', // Accent Orange
  charcoal: '#3d3d3c', // Text / Slate gray
  lightBg: '#f8fafc',
  white: '#ffffff',
};

export const COMPANY_INFO = {
  name: 'Asistir Ingeniería',
  legalName: 'Asistir Ingeniería S.A.S.',
  foundedYear: 2014,
  founder: 'Ing. Luis Fernando Soto',
  headquarters: 'Cali & Dosquebradas, Colombia',
  phoneCommercial: '+57 322 258 0059',
  emailCommercial: 'comercial@asistiringenieria.com',
  instagram: '@asistir.ingenieria',
  facebook: 'Asistir ingeniería Colombia',
  website: 'https://asistiringenieria.com/sitio/',
};

export const TEAM_DIRECTORY: ContactPerson[] = [
  {
    name: 'Karen Sofia Soto',
    role: 'Directora Comercial',
    phone: '+57 322 2580059',
    email: 'comercial@asistiringenieria.com',
    region: 'Nacional'
  },
  {
    name: 'Cristal Corrales Diaz',
    role: 'Coordinadora Administrativa Nacional',
    phone: '+57 321 452 7205',
    email: 'servicios@asistiringenieria.com',
    region: 'Nacional'
  },
  {
    name: 'Ing. Luis Fernando Soto H.',
    role: 'Director de Proyectos Eje Cafetero',
    phone: '+57 320 618 7416',
    email: 'proyectos@asistiringenieria.com',
    region: 'Eje Cafetero'
  },
  {
    name: 'Ing. Jaime Alberto Arandia',
    role: 'Director de Proyectos Occidente',
    phone: '+57 310 535 4400',
    email: 'proyectos.occidente@asistiringenieria.com',
    region: 'Occidente (Cali)'
  }
];

export const HISTORY_MILESTONES = [
  {
    year: '2014',
    title: 'Fundación y Primeros Pasos',
    description: 'Bajo el liderazgo del Ingeniero Luis Fernando Soto, iniciamos operaciones en la región del Eje Cafetero y norte del Valle del Cauca, especializándonos en mantenimiento locativo y adecuaciones eléctricas menores con un enfoque de cercanía y alta agilidad técnica.'
  },
  {
    year: '2018',
    title: 'Consolidación en Sector Salud y Nueva Sede',
    description: 'La organización fortalece su crecimiento ejecutando contratos de adecuación de infraestructura de alta complejidad para entidades del sector salud líderes como Christus Sinergia Salud, Medimás, Corporación Mi IPS, Clínicos IPS y Coomeva. Aperturamos formalmente la Sede Regional Occidente en la ciudad de Cali.'
  },
  {
    year: '2019',
    title: 'Expansión de Cobertura Nacional',
    description: 'Damos el salto al desarrollo de proyectos de envergadura nacional, ejecutando obras civiles y eléctricas en ciudades estratégicas como Bogotá, Medellín, Tunja, Apartadó y Lérida, consolidando una robusta cadena logística.'
  },
  {
    year: '2022 - 2023',
    title: 'Diversificación Industrial y Corporativa',
    description: 'Ampliamos nuestra participación hacia sectores clave de la economía nacional como la industria agropecuaria, educación superior y comercio. Forjamos alianzas comerciales sólidas con gigantes corporativos como Solla, Operadora Avícola Colombia, Universidad de Dios (UNIMINUTO), Apostar, Universidad Libre, Papeles Nacionales y Suzuki Colombia.'
  },
  {
    year: '2024',
    title: 'Evolución a Proyectos de Construcción Integral',
    description: 'Reorientamos estratégicamente nuestra operación principal hacia la ejecución llave en mano de obras civiles de gran escala, como la edificación campestre integral en Dosquebradas (desde el diseño arquitectónico, ingeniería, paisajismo y paisajismo integral). El servicio de mantenimiento se convierte en un proceso premium complementario para clientes de largo plazo.'
  }
];

export const CORPORATE_VALUES = [
  {
    title: 'Honestidad',
    badge: 'Confianza y Solidez',
    description: 'Evaluamos minuciosamente cada requerimiento técnico ofreciendo la opción que maximice la eficiencia costo-beneficio del cliente, asegurando precios transparentes y la mejor solución técnica disponible.'
  },
  {
    title: 'Calidad',
    badge: 'Cero Retrabajos',
    description: 'Nuestras obras y adecuaciones se rigen bajo los más estrictos estándares del país. Cumplimos con creces los requerimientos técnicos para superar consistentemente las expectativas de nuestros clientes.'
  },
  {
    title: 'Trabajo en Equipo',
    badge: 'Pasión por los Retos',
    description: 'Enfrentamos desafíos de ingeniería con un equipo multidisciplinario altamente calificado que se integra activamente para resolver problemas complejos con agilidad.'
  },
  {
    title: 'Responsabilidad',
    badge: 'Entregas Puntuales',
    description: 'Honramos rigurosamente los cronogramas pactados. Cumplimos con firmeza y entereza los compromisos contractuales, garantizando la continuidad operativa de su empresa.'
  },
  {
    title: 'Compromiso',
    badge: 'Sentido de Pertenencia',
    description: 'Asumimos los proyectos de nuestros clientes como propios, operando con una decidida vocación de servicio y disponibilidad técnica constante.'
  },
  {
    title: 'Eficiencia',
    badge: 'Recursos Optimizados',
    description: 'Utilizamos tecnologías y metodologías ágiles en la planeación y ejecución de obra, optimizando el tiempo de entrega y minimizando el desperdicio de materiales.'
  },
  {
    title: 'Competitividad',
    badge: 'Vanguardia Tecnológica',
    description: 'Mantenemos un equipo en constante capacitación técnica y adoptamos materiales modernos de proveedores líderes mundiales para ofrecer precios altamente competitivos con calidades excepcionales.'
  }
];

export const STRATEGIC_PARTNERS = [
  'Corona', 'Sika', 'Cemex', 'Argos', 'Gyplac', 'Superboard', 'Sylvania', 'Centelsa', 'Simon', 'Procables', 'Legrand', 'Schneider Electric', 'Pintuco'
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    slug: 'obras-civiles',
    title: 'Obras Civiles',
    metaTitle: 'Empresa de Obras Civiles y Construcción en Colombia | Asistir Ingeniería',
    metaDescription: 'Especialistas en estructuras de concreto, mampostería, fachadas, redes hidráulicas y pisos industriales. Soluciones integrales de construcción con altos estándares.',
    bannerDescription: 'Estructuras civiles sólidas desde el diseño conceptual, cimentación, acabados finos y paisajismo, garantizando durabilidad y eficiencia estructural.',
    iconName: 'Hammer',
    description: 'Desarrollamos proyectos de infraestructura y construcción civil llave en mano con metodologías de planeación avanzadas. Controlamos minuciosamente cada fase del ciclo constructivo para asegurar máxima solidez y cumplimiento de cronogramas en entornos corporativos, residenciales e industriales.',
    highlights: [
      'Estructuras de concreto sismorresistentes',
      'Construcción y remodelación de fachadas corporativas',
      'Cimentaciones y pisos de alta resistencia para alto tráfico',
      'Redes de distribución hidráulica y sanitaria interna'
    ],
    items: [
      'Estructuras en concreto armado de alta especificación.',
      'Redes Hidráulicas internas y acometidas de suministro principal.',
      'Redes Sanitarias y sistemas de evacuación de aguas pluviales.',
      'Mampostería tradicional, estructural o sistemas de construcción liviana (Drywall / Superboard).',
      'Suministro, ensamble e instalación de mobiliario corporativo a medida.',
      'Construcción de fachadas flotantes y acabados arquitectónicos exteriores.',
      'Suministro e instalación de soluciones en vidrio templado y aluminio estructural.',
      'Construcción de pisos industriales de alta resistencia con acabados en resina epóxica o pulidos.'
    ]
  },
  {
    slug: 'obras-civiles-hospitalarias',
    title: 'Obras Civiles Hospitalarias',
    metaTitle: 'Adecuación e Infraestructura Hospitalaria | Resolución 465 de 2025 Colombia',
    metaDescription: 'Expertos en adecuaciones de salas de cirugía, imágenes diagnósticas y consultorios bajo la Resolución 465 de 2025. Cumplimiento de normas de habilitación de salud.',
    bannerDescription: 'Adecuaciones físicas para el sector salud con rigurosa ingeniería de bioseguridad, acabados asépticos y cumplimiento normativo estricto.',
    iconName: 'ShieldPlus',
    description: 'Poseemos una amplia trayectoria y especialización en el diseño, asesoría técnica, dirección y ejecución de obras físicas de adecuación hospitalaria en Colombia. Alineamos cada espacio físico a las rigurosas exigencias de la Resolución 465 de 2025 (Normas de Habilitación de Servicios de Salud), minimizando riesgos de contaminación cruzada y habilitando espacios higiénicos de alto nivel.',
    highlights: [
      'Cumplimiento total de la Resolución 465 de 2025 (Normas de Habilitación)',
      'Blindaje radiológico certificado para salas de imágenes diagnósticas',
      'Instalaciones asépticas de fácil limpieza en quirófanos',
      'Instalación de redes de gases medicinales integradas'
    ],
    items: [
      'Adecuación técnica de áreas de imágenes diagnósticas (Rayos X, Resonancias, Tomografías) incluyendo blindaje de plomo o barita certificado.',
      'Construcción y adecuación de áreas de cirugía de alta complejidad con pavimentos conductivos e higiénicos.',
      'Adecuación y remodelación de consultorios médicos generales, especializados y áreas odontológicas.',
      'Adecuación de cuartos de desechos hospitalarios y áreas de almacenamiento temporal de residuos peligrosos.',
      'Obras de infraestructura física en áreas de vacunación y almacenamiento refrigerado de biológicos.',
      'Remodelación y ampliación de áreas de urgencias y salas de espera con alta ergonomía y resistencia.'
    ]
  },
  {
    slug: 'obras-electricas',
    title: 'Obras Eléctricas y de Telecomunicación',
    metaTitle: 'Instalaciones Eléctricas RETIE y Cableado Estructurado | Colombia',
    metaDescription: 'Acometidas de media/baja tensión, adecuaciones para certificación RETIE, cableado estructurado, CCTV y sistemas de detección de incendios.',
    bannerDescription: 'Ingeniería eléctrica confiable y redes de datos certificadas que garantizan la continuidad energética y conectividad de su negocio.',
    iconName: 'Zap',
    description: 'Diseñamos y ejecutamos sistemas de energía y redes de datos estructurados para infraestructuras comerciales, hospitalarias e industriales. Todas nuestras instalaciones se realizan bajo el estricto cumplimiento del Reglamento Técnico de Instalaciones Eléctricas (RETIE) y estándares de telecomunicaciones internacionales ANSI/TIA/EIA, brindando seguridad eléctrica, protección contra fallos y alta velocidad de transmisión de datos.',
    highlights: [
      'Diseño y certificación RETIE de redes y acometidas principales',
      'Cableado estructurado de datos Categoría 6A y Fibra Óptica',
      'Sistemas automáticos de detección de incendios direccionables',
      'Circuitos Cerrados de Televisión (CCTV) con analíticas de seguridad'
    ],
    items: [
      'Acometidas eléctricas de media y baja tensión para complejos industriales y comerciales.',
      'Adecuaciones eléctricas, tableros de distribución y puestas a tierra certificables bajo norma RETIE.',
      'Diseño e instalación de redes de Cableado Estructurado (Voz, datos y fibra óptica certificada).',
      'Circuitos cerrados de televisión (CCTV) con monitoreo remoto de alta definición e IP.',
      'Diseño e instalación de sistemas inteligentes de detección y alarma de incendios.',
      'Sistemas de alarmas contra intrusiones, control de accesos biométricos y perimetrales.'
    ]
  },
  {
    slug: 'mantenimiento',
    title: 'Mantenimiento de Inmuebles e Infraestructura',
    metaTitle: 'Mantenimiento Preventivo y Correctivo Locativo y Eléctrico | Colombia',
    metaDescription: 'Mantenimiento preventivo de redes eléctricas, iluminación, cableado estructurado, pintura general, cubiertas y estructuras metálicas.',
    bannerDescription: 'Planes de mantenimiento sistemático locativo y técnico para proteger la vida útil de sus activos inmobiliarios y evitar paradas operativas.',
    iconName: 'Wrench',
    description: 'Brindamos planes de cobertura general de mantenimiento preventivo y correctivo de instalaciones para empresas e instituciones. Mantenemos sus sistemas eléctricos, de telecomunicaciones y locativos operando al 100% de eficiencia, mitigando fallas imprevistas mediante auditorías térmicas, reparaciones inmediatas y adecuaciones locativas de primera calidad.',
    highlights: [
      'Mantenimiento preventivo programado para evitar paradas técnicas',
      'Medición de termografía infrarroja en tableros eléctricos',
      'Tratamiento térmico e impermeabilización de techos y cubiertas',
      'Renovación estética inmediata de locales comerciales y oficinas'
    ],
    items: [
      'Mantenimiento preventivo y correctivo de redes eléctricas de potencia y tableros principales.',
      'Mantenimiento y optimización de sistemas de iluminación comercial e industrial (Migración eficiente a tecnología LED).',
      'Instalación y re-ubicación de puntos de red, tomas de energía regulada y racks de comunicaciones.',
      'Mantenimiento, peinado y certificación de racks de telecomunicaciones.',
      'Servicio técnico de pintura general de interiores y fachadas con productos de alta durabilidad.',
      'Recorrido de cubiertas, limpieza de canoas, sellado de goteras e impermeabilización de techos.',
      'Mantenimiento y adiciones en estructura liviana (muros drywall, cielos rasos y cerramientos).'
    ]
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    slug: 'adecuacion-quirofanos-uci-farallones',
    title: 'Adecuación de Quirófanos y Unidad de Cuidado Crítico (UCI)',
    category: 'Obras Civiles Hospitalarias',
    date: 'Marzo 2026',
    client: 'Christus Sinergia Salud - Clínica Farallones',
    location: 'Cali, Valle del Cauca',
    status: 'Completado',
    summary: 'Adecuación física integral de salas de cirugía de alta complejidad y áreas de UCI bajo los estrictos lineamientos de habilitación de la Resolución 465 de 2025.',
    placeholderImageDescription: 'Interiores asépticos de un quirófano de alta complejidad con pisos de vinilo conductivo continuo azul, paneles de iluminación empotrados, lámparas cialíticas de techo, consolas de gases medicinales integradas, y un ambiente aséptico de última generación.',
    challenge: 'Adaptar la infraestructura física del ala de cirugía en tiempo récord sin detener la operación diaria de la clínica, garantizando cero contaminación por polvo o partículas y cumpliendo las estrictas exigencias sanitarias.',
    solution: 'Implementación de exclusas de aislamiento con presión de aire controlada, mampostería aséptica en drywall con paneles sanitarios lavables, esquinas cóncavas con zócalos de media caña integrados, pintura epóxica con aditivos antibacteriales y blindaje radiológico de barita de alta densidad.',
    impact: 'Logro del 100% de cumplimiento de la Resolución 465 de 2025 para habilitación inmediata ante la Secretaría de Salud departamental, incrementando la seguridad del paciente y reduciendo el riesgo de infecciones intrahospitalarias de forma total.',
    scopePoints: [
      'Blindaje radiológico certificado con láminas de plomo y mortero baritado',
      'Instalación de pisos de vinilo conductivo continuo de alta gama marca Tarkett',
      'Adecuación técnica de tomas de gases medicinales empotradas de pared',
      'Aislamiento de presión de aire y esclusas de bioseguridad'
    ],
    partnersUsed: ['Sika', 'Corona', 'Legrand', 'Argos'],
    area: '320 m²'
  },
  {
    slug: 'montaje-subestacion-media-tension-solla',
    title: 'Montaje de Subestación Eléctrica y Redes de Media Tensión',
    category: 'Obras Eléctricas',
    date: 'Enero 2026',
    client: 'Solla S.A. Planta de Alimentos',
    location: 'Buga, Valle del Cauca',
    status: 'Completado',
    summary: 'Ampliación de carga energética a través del montaje de una subestación de 1000 kVA, tendido de acometida de media tensión y certificación RETIE integral.',
    placeholderImageDescription: 'Sala técnica impecablemente rotulada de subestación eléctrica industrial que muestra un transformador de potencia en aceite, celdas de media tensión Schneider Electric, bandejas portacables de acero galvanizado suspendidas y tableros generales de distribución.',
    challenge: 'Realizar la transición del suministro de energía sin perjudicar la producción continua de alimentos balanceados de la planta, garantizando la seguridad del personal y la estabilidad de las líneas de procesos existentes.',
    solution: 'Coordinación milimétrica de maniobras programadas de acople con el operador de red regional (CELSIA), cableado subterráneo de alta tensión, montaje de transformador encapsulado en aceite con fosa técnica de retención de derrames, instalación de celdas de protección microprocesadas y sistema de puesta a tierra integral.',
    impact: 'Ampliación de un 150% de la capacidad de energía para el montaje de nuevas líneas de extrusión de alimento industrial, asegurando el cumplimiento legal ante el reglamento RETIE y reduciendo las fallas de voltaje en un 98%.',
    scopePoints: [
      'Tendido de acometiva subterránea en media tensión de 13.2 kV',
      'Montaje y conexionado de transformador trifásico de 1000 kVA',
      'Diseño e instalación de sistema de puesta a tierra equipotencial con soldadura exotérmica',
      'Estructuración de celdas de corte en vacío con protección microprocesada'
    ],
    partnersUsed: ['Centelsa', 'Schneider Electric', 'Legrand', 'Sylvania'],
    area: '120 m²'
  },
  {
    slug: 'construccion-sede-campestre-san-miguel',
    title: 'Construcción Sede Corporativa Campestre San Miguel',
    category: 'Obras Civiles',
    date: 'Junio 2026',
    client: 'Inversiones y Agropecuaria San Miguel',
    location: 'Dosquebradas, Risaralda',
    status: 'En Ejecución',
    summary: 'Proyecto de edificación llave en mano que abarca desde diseño arquitectónico, cimentación profunda, estructuras sismorresistentes de concreto, acabados de primera y paisajismo sostenible.',
    placeholderImageDescription: 'Estructura arquitectónica moderna en construcción, que combina muros sismo-resistentes de concreto a la vista con grandes ventanales de vidrio templado, rodeada de áreas verdes en proceso de paisajismo en el clima templado de Dosquebradas.',
    challenge: 'Edificar una estructura de oficinas de alto estándar estético que combine la solidez civil con un diseño campestre de bajo impacto ambiental, superando la geografía inclinada del terreno montañoso.',
    solution: 'Diseño de cimentación profunda con pilotes y vigas de amarre reforzadas, estabilización de taludes mediante muros de contención con geodrenes, optimización de ventilación e iluminación natural y sistemas de recolección de aguas lluvias.',
    impact: 'Creación de un espacio corporativo de vanguardia que eleva el valor del activo inmobiliario del cliente en un 40% y respeta en su totalidad el ecosistema y la vegetación circundante.',
    scopePoints: [
      'Excavación técnica y pilotaje de cimentación sismorresistente certificada',
      'Vaciado de columnas y losas de concreto estructural de 4000 PSI',
      'Instalación de cerramientos en mampostería y muros de construcción liviana drywall acústico',
      'Montaje de ventanería termo-acústica en aluminio estructural y vidrios templados'
    ],
    partnersUsed: ['Argos', 'Cemex', 'Sika', 'Gyplac'],
    area: '1.200 m²'
  },
  {
    slug: 'plan-mantenimiento-premium-uniminuto',
    title: 'Plan Maestro de Mantenimiento Locativo y Eléctrico Premium',
    category: 'Mantenimiento',
    date: 'Diciembre 2025',
    client: 'Universidad Minuto de Dios (UNIMINUTO) Sede Regional',
    location: 'Pereira, Risaralda',
    status: 'Completado',
    summary: 'Auditoría preventiva, medición de termografía infrarroja de tableros de potencia y plan de mantenimiento locativo a gran escala de cubiertas y fachadas del campus.',
    placeholderImageDescription: 'Técnicos calificados con equipo de seguridad de alturas realizando limpieza, cambio de tejas y sellado de cubiertas en un gran techo industrial, acompañados de mediciones termográficas en los sistemas eléctricos.',
    challenge: 'Ejecutar reparaciones masivas de techos, pintura de fachadas a doble altura y peinado de tableros eléctricos de potencia sin interferir con las jornadas académicas de miles de estudiantes de pregrado y posgrado.',
    solution: 'Programación de cuadrillas técnicas en jornadas nocturnas y fines de semana estructurados, andamios certificados multidireccionales con líneas de vida, aplicación de recubrimientos impermeabilizantes termo-reflectivos de alta duración y termografía infrarroja de tableros eléctricos.',
    impact: 'Eliminación total de filtraciones de agua en salones de clase y laboratorios, balanceo óptimo de cargas eléctricas que redujo el consumo de energía en un 12% y extensión de la vida útil de las cubiertas metálicas por 10 años.',
    scopePoints: [
      'Termografía infrarroja preventiva de 45 tableros eléctricos generales',
      'Lavado mecánico, remoción de óxido e impermeabilización de 3500 m² de teja metálica',
      'Pintura exterior de fachadas con recubrimiento elastomérico de alta resistencia',
      'Certificación, peinado y rotulado técnico de 8 racks de telecomunicaciones'
    ],
    partnersUsed: ['Pintuco', 'Sika', 'Legrand', 'Sylvania'],
    area: '3.500 m²'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    category: 'General',
    question: '¿Qué alcance geográfico tienen los servicios de Asistir Ingeniería?',
    answer: 'Nuestra sede principal de operaciones está ubicada en la Regional Occidente (Cali) y cubrimos activamente la región del Eje Cafetero (con base operativa en Dosquebradas, Risaralda). No obstante, contamos con capacidad logística instalada para ejecutar obras de infraestructura comercial, eléctrica u hospitalaria en todo el territorio colombiano.'
  },
  {
    category: 'Habilitación Hospitalaria',
    question: '¿Las adecuaciones hospitalarias que realizan cumplen con los entes de control?',
    answer: 'Sí. Todos nuestros diseños y obras se ejecutan siguiendo rigurosamente las Normas de Habilitación de Servicios de Salud (Resolución 465 de 2025 o normas vigentes). Brindamos la asesoría técnica correspondiente para la radicación de memorias de cálculo, certificados de materiales asépticos y blindaje radiológico para asegurar el dictamen positivo de las Secretarías de Salud.'
  },
  {
    category: 'Seguridad Eléctrica',
    question: '¿Ustedes entregan las obras eléctricas con certificación RETIE?',
    answer: 'Absolutamente. Todas nuestras instalaciones se realizan conforme al Reglamento Técnico de Instalaciones Eléctricas (RETIE). Elaboramos la declaración de conformidad del constructor, planos de diseño y memorias de cálculo, y gestionamos el agendamiento y acompañamiento ante el Organismo de Inspección Acreditado para la obtención del dictamen definitivo.'
  },
  {
    category: 'Mantenimiento',
    question: '¿Realizan contratos de mantenimiento continuo para empresas?',
    answer: 'Sí. Diseñamos planes de mantenimiento locativo y técnico preventivo mensual o bimestral personalizados para empresas comerciales, industriales y de salud. Estos planes aseguran atención correctiva ágil en caso de fallos mecánicos o eléctricos y garantizan la preservación del activo.'
  },
  {
    category: 'Cotizaciones',
    question: '¿Cuál es el proceso para solicitar una cotización formal?',
    answer: 'Puede contactarnos a través de nuestro formulario en línea, por correo electrónico a comercial@asistiringenieria.com, o llamando a nuestra Directora Comercial Karen Sofia Soto al +57 322 2580059. Coordinamos una visita técnica de inspección al sitio del proyecto para levantar planos, requerimientos específicos y presentar una propuesta técnico-económica formal detallada sin costo.'
  }
];
