import type { Locale } from "../config/i18n";

export const siteContent = {
  es: {
    meta: {
      title: "7 VOLTIOS | Movilidad Eléctrica y Proyectos Eléctricos",
      description:
        "Diseño e instalación de infraestructura de carga vehicular, estudios de capacidad para copropiedades y proyectos eléctricos en Colombia.",
      socialTitle: "7 VOLTIOS | Movilidad Eléctrica y Proyectos Eléctricos",
      socialDescription:
        "Diseño e instalación de infraestructura de carga vehicular y desarrollo de proyectos eléctricos con respaldo de ingeniería.",
      imageAlt: "Infraestructura de carga e ingeniería eléctrica de 7 VOLTIOS",
    },
    skipLink: "Saltar al contenido principal",
    navigation: {
      primaryLabel: "Navegación principal",
      mobileLabel: "Navegación móvil",
      home: "Inicio",
      mobility: "Movilidad Eléctrica",
      mobilityAria: "Soluciones de Movilidad Eléctrica",
      mobilityMobile: "Soluciones de Movilidad Eléctrica",
      engineering: "Desarrollo de Proyectos Eléctricos",
      store: "Tienda",
      about: "Nosotros",
      quote: "Cotizar",
      quoteAria: "Solicitar una cotización por WhatsApp. Se abre en una nueva pestaña",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      language: "Idioma",
    },
    languageSuggestion: {
      title: "Would you prefer English?",
      description: "It looks like you may prefer English. You can view 7 VOLTIOS in English.",
      switchAction: "View in English",
      stayAction: "Continue in Spanish",
    },
    hero: {
      serviceNavLabel: "Líneas de servicio",
      mobilityLabel: "Movilidad eléctrica",
      projectsLabel: "Proyectos eléctricos",
      title: "¿Está preparada tu red eléctrica",
      titleHighlight: "para la carga vehicular?",
      lead:
        "Diseñamos e instalamos infraestructura de carga para vehículos eléctricos en hogares, copropiedades y comercios. Integramos tu cargador a la red eléctrica con respaldo de ingeniería.",
      actionsLabel: "Acciones principales",
      projectCta: "Cotizar mi proyecto",
      projectAria: "Cotizar mi proyecto por WhatsApp. Se abre en una nueva pestaña",
      installationCta: "Instalar un punto de carga",
      installationAria: "Instalar un punto de carga: consulta por WhatsApp. Se abre en una nueva pestaña",
    },
    pathways: {
      eyebrow: "Nuestras líneas de servicio",
      title: "¿Qué podemos ayudarte a resolver?",
      intro:
        "Encuentra apoyo para desarrollar una solución de carga o llevar adelante tu proyecto eléctrico.",
      cards: [
        {
          category: "Soluciones de Movilidad Eléctrica",
          title: "¿Necesitas un punto de carga o preparar tu propiedad para varios?",
          description: "Diseño e instalación de infraestructura de carga y estudios de capacidad eléctrica.",
          cta: "Conocer soluciones",
        },
        {
          category: "Desarrollo de Proyectos Eléctricos",
          title: "¿Necesitas diseñar, diagnosticar, legalizar o ejecutar un proyecto eléctrico?",
          description: "Diseños, RETIE, calidad de energía y desarrollo de proyectos.",
          cta: "Conocer servicios",
        },
      ],
      capacity: {
        eyebrow: "Para copropiedades",
        question: "Estudios de capacidad eléctrica",
        description:
          "Evaluamos la demanda del edificio y la capacidad eléctrica disponible para planificar la instalación de puntos de carga por etapas.",
        cta: "Solicitar estudio de capacidad",
        aria: "Solicitar estudio de capacidad por WhatsApp. Se abre en una nueva pestaña",
      },
    },
    products: {
      eyebrow: "Tienda de Movilidad Eléctrica",
      title: "Tecnología especializada para cada forma de cargar.",
      intro:
        "Equipos y accesorios para movilidad eléctrica, respaldados por criterio técnico para ayudarte a elegir e integrar la solución adecuada.",
      categories: [
        {
          title: "Cargadores portátiles",
          description: "Flexibilidad para cargar en diferentes ubicaciones según las condiciones del sitio.",
        },
        {
          title: "Wallbox",
          description: "Soluciones de carga fija para hogares, copropiedades, comercios y empresas.",
        },
        {
          title: "Adaptadores y conectores de carga",
          description:
            "Soluciones de conexión para diferentes vehículos, cargadores y estándares, seleccionadas según su compatibilidad y especificaciones eléctricas.",
        },
        {
          title: "Accesorios de carga",
          description: "Elementos complementarios para organizar y facilitar el uso de los equipos de carga.",
        },
        {
          title: "Protecciones especializadas",
          description: "Protección eléctrica seleccionada para sistemas e infraestructura de carga.",
        },
        {
          title: "Sistemas de gestión y medición de carga",
          description: "Control y seguimiento para administrar la demanda y el uso de los puntos de carga.",
        },
        {
          title: "Tecnología para infraestructura de carga",
          description: "Equipos especializados para integrar uno o múltiples puntos de carga.",
        },
      ],
      actionsLabel: "Acciones de cargadores y accesorios",
      productsCta: "Consultar equipos",
      productsAria: "Consultar cargadores por WhatsApp. Se abre en una nueva pestaña",
      installationPrefix: "¿Necesitas instalación? Solicita una cotización con",
      installationAria:
        "Solicitar una cotización de instalación por WhatsApp. Se abre en una nueva pestaña",
    },
    mobility: {
      propertyValue: {
        title: "Dale más valor a tu propiedad con un punto de carga vehicular.",
        description: "Una comodidad para quienes viven allí y un servicio adicional para quienes visitan tu negocio.",
      },
      eyebrow: "Soluciones de Movilidad Eléctrica",
      title: "Soluciones de carga para vehículos eléctricos",
      intro:
        "Desarrollamos soluciones de carga para hogares, copropiedades, comercios y empresas. Integramos equipos, instalación e ingeniería para cargar de forma segura y confiable.",
      sectorsTitle: "Sectores que atendemos",
      sectors: ["Hogares", "Copropiedades", "Comercios", "Empresas"],
      services: [
        {
          title: "Diseño e instalación de infraestructura de carga vehicular",
          description:
            "Evaluamos la capacidad eléctrica y desarrollamos soluciones de infraestructura de carga para vehículos eléctricos, desde la ingeniería hasta la instalación, según la viabilidad técnica de cada proyecto.",
          cta: "Cotizar instalación",
          aria: "Cotizar instalación de un punto de carga por WhatsApp. Se abre en una nueva pestaña",
        },
        {
          title: "Estudios de capacidad y viabilidad",
          description:
            "Evaluamos la capacidad disponible y las condiciones técnicas de la instalación antes de definir la solución de carga.",
          cta: "Solicitar estudio de capacidad",
          aria: "Solicitar estudio de capacidad por WhatsApp. Se abre en una nueva pestaña",
        },
        {
          title: "Infraestructura de carga",
          description:
            "Diseñamos y desarrollamos la infraestructura eléctrica necesaria para uno o múltiples puntos de carga.",
          cta: "Cotizar infraestructura de carga",
          aria: "Cotizar infraestructura de carga por WhatsApp. Se abre en una nueva pestaña",
        },
      ],
      relatedLabel: "Servicios relacionados",
      relatedEngineeringQuestion: "¿Tu proyecto requiere modificaciones importantes?",
      relatedEngineeringLink: "Conoce nuestros servicios de desarrollo de proyectos eléctricos.",
    },
    engineering: {
      eyebrow: "Desarrollo de Proyectos Eléctricos",
      title: "Diseñamos y desarrollamos proyectos eléctricos con respaldo técnico.",
      intro:
        "Convertimos las necesidades de una instalación en decisiones de ingeniería, documentación técnica y soluciones preparadas para su desarrollo y legalización.",
      services: [
        {
          title: "Diseños eléctricos",
          description:
            "Desarrollamos la ingeniería y documentación técnica necesarias para ejecutar proyectos eléctricos con claridad y criterio profesional.",
        },
        {
          title: "Gestión para certificación RETIE y legalización de proyectos",
          description:
            "Acompañamos técnicamente el proceso de certificación RETIE y la legalización de proyectos eléctricos.",
        },
        {
          title: "Estudios de calidad de energía",
          description:
            "Medimos, analizamos y diagnosticamos el comportamiento eléctrico de la instalación para identificar perturbaciones y recomendar acciones orientadas a reducir riesgos, proteger los equipos y favorecer la continuidad operativa.",
          processLabel: "Proceso de diagnóstico de calidad de energía",
          process: ["Medimos", "Analizamos", "Diagnosticamos", "Recomendamos"],
        },
        {
          title: "Desarrollo de proyectos eléctricos",
          description:
            "Integramos diseño, coordinación técnica y desarrollo para convertir una necesidad eléctrica en una solución consistente.",
          cta: "Desarrollar un proyecto eléctrico",
          aria: "Desarrollar un proyecto eléctrico por WhatsApp. Se abre en una nueva pestaña",
        },
      ],
      engineeringCta: "Solicitar un servicio de ingeniería",
      engineeringAria: "Solicitar un servicio de ingeniería por WhatsApp. Se abre en una nueva pestaña",
      mobilityCta: "Conocer soluciones de movilidad eléctrica",
    },
    about: {
      eyebrow: "Nosotros",
      title: "Ingeniería para integrar tecnología con criterio.",
      paragraphs: [
        "es una empresa de ingeniería especializada en soluciones de movilidad eléctrica y en el desarrollo de proyectos eléctricos. Cada solución se desarrolla con dirección técnica directa, análisis riguroso y conocimiento especializado para seleccionar, diseñar e integrar tecnología segura, confiable y adecuada para cada proyecto.",
        "reúne ingeniería eléctrica y electrónica, análisis técnico y conocimiento aplicado a infraestructura energética. Este recorrido permite acompañar cada necesidad desde la evaluación inicial y la selección de equipos hasta el diseño y el desarrollo del proyecto.",
      ],
      secondParagraphPrefix: "La experiencia que respalda a",
      whyQuestion: "¿Por qué",
      whyAction: "Conoce nuestro enfoque",
      whyTitle: "Tecnología, ingeniería e integración en una misma solución.",
      whyIntro:
        "No se trata solo de suministrar un equipo o ejecutar una instalación. Integramos tres capacidades para que la tecnología responda correctamente a las condiciones de cada proyecto.",
      pillars: [
        {
          title: "Tecnología",
          description: "Seleccionamos equipos y soluciones especializadas para cada necesidad.",
        },
        {
          title: "Ingeniería",
          description: "Analizamos, diseñamos y validamos cada solución con criterio técnico.",
        },
        {
          title: "Integración",
          description: "Articulamos tecnología, infraestructura y puesta en servicio.",
        },
      ],
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      title: "Respuestas claras antes de iniciar tu proyecto.",
      intro:
        "Aquí resolvemos las dudas más comunes sobre nuestros servicios. Si tu caso es diferente, conversemos para entenderlo.",
      missingQuestion: "¿Tu pregunta no está aquí?",
      missingAnswer: "Cuéntanos brevemente qué necesitas.",
      cta: "Consultar por WhatsApp",
      ctaAria: "Consultar otro caso por WhatsApp. Se abre en una nueva pestaña",
    },
    contact: {
      eyebrow: "Hablemos de tu proyecto",
      title: "¿Necesitas una solución de carga o apoyo de ingeniería eléctrica?",
      description: "Cuéntanos qué necesitas y te ayudaremos a definir el siguiente paso.",
      channelsLabel: "Canales de atención",
      whatsappAria: "Escríbenos por WhatsApp. Se abre en una nueva pestaña",
      whatsappEyebrow: "Atención comercial",
      whatsappTitle: "WhatsApp",
      whatsappDescription: "Inicia una conversación directa para cotizar.",
      emailEyebrow: "Correo de proyectos",
      emailDescription: "Envía información o documentos de tu proyecto.",
      instagramEyebrow: "Redes sociales",
      instagramDescription: "Conoce nuestros proyectos y novedades.",
      instagramAria: "Visita @7VoltiosTech en Instagram. Se abre en una nueva pestaña",
    },
    footer: {
      navigationLabel: "Navegación secundaria",
      store: "Tienda",
      mobility: "Soluciones de Movilidad Eléctrica",
      engineering: "Desarrollo de Proyectos Eléctricos",
      about: "Nosotros",
      contact: "Contáctanos",
      rights: "Todos los derechos reservados.",
      instagramAria: "Visita @7VoltiosTech en Instagram. Se abre en una nueva pestaña",
    },
  },
  en: {
    meta: {
      title: "7 VOLTIOS | Electric Mobility and Electrical Projects",
      description:
        "EV charging infrastructure design and installation, capacity studies for residential communities, and electrical projects in Colombia.",
      socialTitle: "7 VOLTIOS | Electric Mobility and Electrical Projects",
      socialDescription:
        "EV charging infrastructure design and installation, and electrical project development backed by engineering expertise.",
      imageAlt: "EV charging infrastructure and electrical engineering by 7 VOLTIOS",
    },
    skipLink: "Skip to main content",
    navigation: {
      primaryLabel: "Main navigation",
      mobileLabel: "Mobile navigation",
      home: "Home",
      mobility: "Electric Mobility",
      mobilityAria: "Electric Mobility Solutions",
      mobilityMobile: "Electric Mobility Solutions",
      engineering: "Electrical Project Development",
      store: "Store",
      about: "About us",
      quote: "Get a quote",
      quoteAria: "Request a quote on WhatsApp. Opens in a new tab",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      language: "Language",
    },
    languageSuggestion: {
      title: "¿Prefieres español?",
      description: "Parece que prefieres español. Puedes ver 7 VOLTIOS en español.",
      switchAction: "Ver en español",
      stayAction: "Continuar en inglés",
    },
    hero: {
      serviceNavLabel: "Service areas",
      mobilityLabel: "Electric mobility",
      projectsLabel: "Electrical projects",
      title: "Is your electrical system ready",
      titleHighlight: "for EV charging?",
      lead:
        "We design and install EV charging infrastructure for homes, residential communities, and businesses. Our engineers help integrate your charger with your electrical system.",
      actionsLabel: "Primary actions",
      projectCta: "Get a project quote",
      projectAria: "Get a project quote on WhatsApp. Opens in a new tab",
      installationCta: "Install a charging point",
      installationAria: "Install a charging point: inquire on WhatsApp. Opens in a new tab",
    },
    pathways: {
      eyebrow: "Our services",
      title: "What can we help you solve?",
      intro:
        "Get support with an EV charging solution or with developing your electrical project.",
      cards: [
        {
          category: "Electric Mobility Solutions",
          title: "Need one charging point or want to prepare your property for several?",
          description: "Charging infrastructure design and installation, and electrical capacity studies.",
          cta: "Explore solutions",
        },
        {
          category: "Electrical Project Development",
          title: "Need to design, diagnose, obtain permits for or execute an electrical project?",
          description: "Electrical designs, RETIE, power quality and project development.",
          cta: "Explore services",
        },
      ],
      capacity: {
        eyebrow: "For residential communities",
        question: "Electrical capacity studies",
        description:
          "We assess the building’s electricity demand and available capacity to plan EV charging installations in phases.",
        cta: "Request a capacity study",
        aria: "Request a capacity study on WhatsApp. Opens in a new tab",
      },
    },
    products: {
      eyebrow: "Electric Mobility Store",
      title: "Specialized technology for every charging need.",
      intro:
        "Electric mobility equipment and accessories backed by technical expertise to help you select and integrate the right solution.",
      categories: [
        {
          title: "Portable EV chargers",
          description: "Flexible charging at different locations, subject to site conditions.",
        },
        {
          title: "Wallboxes",
          description:
            "Fixed charging solutions for homes, residential communities, commercial properties and companies.",
        },
        {
          title: "Charging adapters and connectors",
          description:
            "Connection solutions for different vehicles, chargers and standards, selected according to compatibility and electrical specifications.",
        },
        {
          title: "Charging accessories",
          description: "Complementary products that organize and simplify the use of charging equipment.",
        },
        {
          title: "Specialized electrical protection",
          description: "Electrical protection selected for charging systems and infrastructure.",
        },
        {
          title: "Charging management and metering systems",
          description: "Control and monitoring solutions to manage demand and charging point usage.",
        },
        {
          title: "Charging infrastructure technology",
          description: "Specialized equipment for integrating one or multiple charging points.",
        },
      ],
      actionsLabel: "Charger and accessory actions",
      productsCta: "Ask about equipment",
      productsAria: "Ask about EV chargers on WhatsApp. Opens in a new tab",
      installationPrefix: "Need installation? Request a quote from",
      installationAria: "Request an installation quote on WhatsApp. Opens in a new tab",
    },
    mobility: {
      propertyValue: {
        title: "Add value to your property with an EV charging point.",
        description: "A convenience for residents and an added service for visitors to your business.",
      },
      eyebrow: "Electric Mobility Solutions",
      title: "Charging solutions that start by understanding your infrastructure.",
      intro:
        "We develop charging solutions for homes, residential communities, commercial properties and companies in Colombia. We integrate equipment, installation and engineering for safe and reliable charging.",
      sectorsTitle: "Sectors we serve",
      sectors: ["Homes", "Residential communities", "Commercial properties", "Companies"],
      services: [
        {
          title: "EV charging infrastructure design and installation",
          description:
            "We assess electrical capacity and develop EV charging infrastructure from engineering through installation, based on each project's technical feasibility.",
          cta: "Request installation quote",
          aria: "Request an installation quote for a charging point on WhatsApp. Opens in a new tab",
        },
        {
          title: "Capacity and feasibility studies",
          description:
            "We assess available capacity and the technical conditions of the electrical installation before defining the charging solution.",
          cta: "Request a capacity study",
          aria: "Request a capacity study on WhatsApp. Opens in a new tab",
        },
        {
          title: "EV charging infrastructure",
          description:
            "We design and develop the electrical infrastructure required for one or multiple charging points.",
          cta: "Request infrastructure quote",
          aria: "Request a charging infrastructure quote on WhatsApp. Opens in a new tab",
        },
      ],
      relatedLabel: "Related services",
      relatedEngineeringQuestion: "Does your project require significant electrical upgrades?",
      relatedEngineeringLink: "Explore our electrical project development services.",
    },
    engineering: {
      eyebrow: "Electrical Project Development",
      title: "We design and develop electrical projects with professional technical support.",
      intro:
        "We turn installation needs into engineering decisions, technical documentation and solutions prepared for execution and permitting in Colombia.",
      services: [
        {
          title: "Electrical designs",
          description:
            "We develop the engineering and technical documentation required to execute electrical projects with clarity and professional judgment.",
        },
        {
          title: "RETIE certification support and project permitting",
          description:
            "We provide technical support throughout RETIE certification and the permitting process for electrical projects in Colombia.",
        },
        {
          title: "Power quality studies",
          description:
            "We measure, analyze and diagnose electrical behavior to identify disturbances and recommend actions that reduce risk, protect equipment and support operational continuity.",
          processLabel: "Power quality diagnostic process",
          process: ["Measure", "Analyze", "Diagnose", "Recommend"],
        },
        {
          title: "Electrical project development",
          description:
            "We integrate design, technical coordination and execution to turn an electrical need into a consistent solution.",
          cta: "Develop an electrical project",
          aria: "Discuss an electrical project on WhatsApp. Opens in a new tab",
        },
      ],
      engineeringCta: "Request an engineering service",
      engineeringAria: "Request an electrical engineering service on WhatsApp. Opens in a new tab",
      mobilityCta: "Explore electric mobility solutions",
    },
    about: {
      eyebrow: "About us",
      title: "Engineering that integrates technology with technical rigor.",
      paragraphs: [
        "is an engineering company specializing in electric mobility solutions and electrical project development. Every solution is developed with direct technical leadership, rigorous analysis and specialized knowledge to select, design and integrate safe, reliable technology suited to each project.",
        "combines electrical and electronic engineering, technical analysis and applied knowledge of energy infrastructure. This background allows us to support each need from initial assessment and equipment selection through design and project development.",
      ],
      secondParagraphPrefix: "The expertise behind",
      whyQuestion: "Why",
      whyAction: "Explore our approach",
      whyTitle: "Technology, engineering and integration in one solution.",
      whyIntro:
        "Our work goes beyond supplying equipment or executing an installation. We integrate three capabilities so the technology responds to the actual conditions of each project.",
      pillars: [
        {
          title: "Technology",
          description: "We select specialized equipment and solutions for each need.",
        },
        {
          title: "Engineering",
          description: "We analyze, design and validate every solution with sound technical judgment.",
        },
        {
          title: "Integration",
          description: "We bring together technology, infrastructure and commissioning.",
        },
      ],
    },
    faq: {
      eyebrow: "Frequently asked questions",
      title: "Clear answers before starting your project.",
      intro:
        "Here we answer common questions about our services. If your situation is different, let’s discuss it.",
      missingQuestion: "Is your question not listed here?",
      missingAnswer: "Tell us briefly what you need.",
      cta: "Ask on WhatsApp",
      ctaAria: "Ask another question on WhatsApp. Opens in a new tab",
    },
    contact: {
      eyebrow: "Let’s discuss your project",
      title: "Need an EV charging solution or electrical engineering support?",
      description: "Tell us what you need and we will help you define the next step.",
      channelsLabel: "Contact channels",
      whatsappAria: "Contact us on WhatsApp. Opens in a new tab",
      whatsappEyebrow: "Commercial inquiries",
      whatsappTitle: "WhatsApp",
      whatsappDescription: "Start a direct conversation to request a quote.",
      emailEyebrow: "Project email",
      emailDescription: "Send information or documents about your project.",
      instagramEyebrow: "Social media",
      instagramDescription: "Discover our projects and latest updates.",
      instagramAria: "Visit @7VoltiosTech on Instagram. Opens in a new tab",
    },
    footer: {
      navigationLabel: "Secondary navigation",
      store: "Store",
      mobility: "Electric Mobility Solutions",
      engineering: "Electrical Project Development",
      about: "About us",
      contact: "Contact",
      rights: "All rights reserved.",
      instagramAria: "Visit @7VoltiosTech on Instagram. Opens in a new tab",
    },
  },
} as const satisfies Record<Locale, object>;
