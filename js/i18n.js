/* ==========================================================================
   JOMIBUSA — Bilingual Content & Portfolio Data (ES / EN)
   ========================================================================== */

const PORTFOLIO_DATA = {
  es: {
    metaTitle: "JOMIBUSA — José Miguel Bueno Sánchez | Senior Mobile Developer",
    cvFile: "assets/cv/CV_Jose_Miguel_Bueno_ES.pdf",
    ui: {
      "nav.about": "Sobre mí",
      "nav.apps": "Apps",
      "nav.experience": "Experiencia",
      "nav.stack": "Stack",
      "nav.contact": "Contacto",
      "nav.cv": "CV (ES)",

      "hero.badge": "SENIOR MOBILE DEVELOPER · COLOMBIA",
      "hero.desc":
        "Ingeniero de Sistemas especializado en arquitectura móvil nativa y multiplataforma. Más de 6 años diseñando aplicaciones de alto impacto, SDKs de pagos NFC/Tap-to-Phone, wallets bancarias y apps propias publicadas en Google Play.",
      "hero.ctaApps": "Explorar mis Apps",
      "hero.ctaCv": "Hoja de Vida (ES / EN)",

      "stats.yearsTitle": "Años de experiencia",
      "stats.yearsSub": "Fintech, banca, salud y apps de consumo masivo.",
      "stats.appsTitle": "Apps en Google Play",
      "stats.appsSub": "Seguridad, utilidades, entretenimiento y gaming.",
      "stats.ecoTag": "ECOSISTEMAS",
      "stats.eduTitle": "Máster Android",
      "stats.eduSub": "TECH Universidad Tecnológica + Ing. de Sistemas.",

      "apps.kicker": "// GOOGLE PLAY PORTFOLIO",
      "apps.title": "Aplicaciones Publicadas",
      "apps.subtitle":
        "Productos propios diseñados, desarrollados y publicados en Google Play Store. Filtra por categoría o abre cada ficha técnica.",
      "apps.viewStore": "Ver perfil en Google Play",
      "apps.filterAll": "Todas (5)",
      "apps.filterSecurity": "Seguridad",
      "apps.filterUtilities": "Utilidades",
      "apps.filterEntertainment": "Entretenimiento",
      "apps.filterGaming": "Gaming",
      "apps.detailsBtn": "Ver detalles",
      "apps.playBtn": "Google Play ↗",
      "apps.modalFeatures": "CARACTERÍSTICAS DESTACADAS",
      "apps.modalTech": "ARQUITECTURA & TECNOLOGÍAS",
      "apps.modalOpenPlay": "Abrir en Google Play",

      "exp.kicker": "// TRAYECTORIA PROFESIONAL",
      "exp.title": "Experiencia & Formación",
      "exp.subtitle":
        "Selecciona cada empresa para explorar mi impacto, arquitecturas aplicadas y tecnologías clave.",

      "edu.title": "Formación Académica & Destacados",

      "stack.kicker": "// ARQUITECTURA & HERRAMIENTAS",
      "stack.title": "Stack Tecnológico",
      "stack.subtitle":
        "Dominio completo del ciclo de vida móvil: desde diseño de UI y arquitectura limpia hasta pagos NFC y despliegue en tiendas.",

      "contact.kicker": "// HABLEMOS",
      "contact.title": "¿Construimos tu próxima app móvil?",
      "contact.desc":
        "Disponible para retos de ingeniería móvil senior, arquitectura Android/iOS/KMP/Flutter y proyectos de alto impacto.",
      "contact.emailLabel": "CORREO DIRECTO",
      "contact.copy": "Copiar",
      "contact.copied": "Correo copiado al portapapeles",
      "contact.cvTag": "HOJA DE VIDA · PDF",
      "contact.cvTitle": "Descarga mi CV",
      "contact.cvDesc":
        "Versión completa y actualizada en español e inglés lista para reclutadores y equipos técnicos.",
      "contact.cvEsTitle": "Hoja de Vida (Español)",
      "contact.cvEnTitle": "Resume (English)",

      "footer.copy": "© 2026 José Miguel Bueno Sánchez. Todos los derechos reservados.",
      "footer.top": "↑ Volver arriba"
    },

    apps: [
      {
        id: "locki",
        featured: true,
        category: "security",
        categoryLabel: "Seguridad",
        name: "Locki - Password Manager",
        packageId: "com.jomibusa.locki.android",
        playUrl: "https://play.google.com/store/apps/details?id=com.jomibusa.locki.android",
        iconType: "lock",
        summary:
          "Gestor de contraseñas local-first 100% offline con cifrado AES-256 y autenticación biométrica, sin depender de cuentas en la nube.",
        description:
          "Diseñada con privacidad total como principio fundamental: tus credenciales nunca salen de tu dispositivo. Locki combina cifrado robusto AES-256 con acceso biométrico rápido y una interfaz limpia para organizar cuentas de forma segura.",
        features: [
          "Almacenamiento 100% local y offline sin servidores externos ni cuentas obligatorias.",
          "Cifrado avanzado AES-256 para proteger contraseñas y notas sensibles.",
          "Desbloqueo rápido y seguro mediante biometría nativa de Android.",
          "Interfaz intuitiva orientada a la productividad y acceso inmediato."
        ],
        tech: ["Android", "Kotlin", "AES-256", "Biometric API", "Room", "Clean Architecture"]
      },
      {
        id: "murloc",
        featured: false,
        category: "gaming",
        categoryLabel: "Gaming",
        name: "Murloc Pocket",
        packageId: "com.jomibusa.murlocpocket",
        playUrl: "https://play.google.com/store/apps/details?id=com.jomibusa.murlocpocket",
        iconType: "gamepad",
        summary:
          "App compañera no oficial para jugadores de World of Warcraft conectada a las APIs oficiales de Blizzard.",
        description:
          "Murloc Pocket permite a jugadores de World of Warcraft consultar personajes, datos del juego y organizar su agenda semanal desde el teléfono, integrando directamente las APIs oficiales de Blizzard.",
        features: [
          "Consulta de personajes, progreso y datos actualizados vía APIs oficiales de Blizzard.",
          "Seguimiento y organización de agendas semanales dentro del juego.",
          "Experiencia fluida y optimizada para consulta rápida desde móvil."
        ],
        tech: ["Android", "Kotlin", "REST API", "Blizzard API", "MVVM"]
      },
      {
        id: "touche",
        featured: false,
        category: "utilities",
        categoryLabel: "Utilidades",
        name: "Touché!",
        packageId: "com.jomibusa.touche",
        playUrl: "https://play.google.com/store/apps/details?id=com.jomibusa.touche",
        iconType: "touch",
        summary:
          "Selector interactivo multitáctil (hasta 10 dedos) para tomar decisiones grupales, formar equipos, rankings y ruletas offline.",
        description:
          "Herramienta ágil y divertida para resolver decisiones cotidianas en grupo mediante gestos multitáctiles en pantalla. Funciona completamente offline y sin solicitar registro ni datos personales.",
        features: [
          "Soporte multitáctil simultáneo de hasta 10 dedos en pantalla.",
          "Modos integrados: selector de 1 a 5 ganadores, formador de grupos, ranking y porcentajes.",
          "Ruleta personalizable para agregar tus propias opciones.",
          "Funcionamiento 100% offline y respetuoso con la privacidad."
        ],
        tech: ["Android", "Kotlin", "Multi-Touch Canvas", "Offline-First", "Material Design"]
      },
      {
        id: "cinewizard",
        featured: false,
        category: "entertainment",
        categoryLabel: "Entretenimiento",
        name: "Cine Wizard",
        packageId: "com.jomibusa.cinewizard",
        playUrl: "https://play.google.com/store/apps/details?id=com.jomibusa.cinewizard",
        iconType: "film",
        summary:
          "Explora estrenos, películas en cartelera, títulos populares y clásicos mejor valorados en una experiencia visual ágil.",
        description:
          "Pensada para amantes del cine: descubre próximos lanzamientos, consulta detalles de películas en tendencia y encuentra clásicos mejor calificados con navegación rápida y limpia.",
        features: [
          "Catálogo organizado por estrenos, cartelera, populares y mejor valoradas.",
          "Fichas detalladas con sinopsis, calificaciones e información clave.",
          "Consumo eficiente de APIs REST con interfaz fluida."
        ],
        tech: ["Android", "Kotlin", "Retrofit", "MVVM", "Material Design"]
      },
      {
        id: "instachat",
        featured: false,
        category: "utilities",
        categoryLabel: "Utilidades",
        name: "InstaChat WP",
        packageId: "com.jomibusa.instachatwp",
        playUrl: "https://play.google.com/store/apps/details?id=com.jomibusa.instachatwp",
        iconType: "chat",
        summary:
          "Utilidad rápida para iniciar chats de WhatsApp directamente sin necesidad de guardar el número en tu agenda de contactos.",
        description:
          "Ahorra tiempo y mantén limpia tu lista de contactos: ingresa el código de país y número para abrir conversaciones instantáneas en WhatsApp en segundos.",
        features: [
          "Inicio inmediato de chats sin ensuciar la libreta de contactos.",
          "Soporte internacional de códigos de país.",
          "App ligera, directa y sin fricción."
        ],
        tech: ["Android", "Kotlin", "Deep Linking", "Material Design"]
      }
    ],

    experience: [
      {
        id: "cub3pay",
        company: "CUB3PAY",
        role: "App Senior Developer (Android & iOS)",
        period: "Nov 2023 – Actualidad",
        location: "Fintech · Pagos Digitales",
        summary:
          "Liderazgo técnico en el diseño, implementación y evolución de soluciones móviles de pago sin contacto (Tap to Phone POS), SDKs bancarios reutilizables y Wallet White Label para Android e iOS.",
        bullets: [
          "Diseño y evolución de aplicación Tap to Phone que simula un POS (Point of Sale) para pagos NFC y QR usando tarjetas tokenizadas.",
          "Desarrollo y mantenimiento de librerías/SDKs móviles integrados por bancos y wallets: tokenización, NFC, MPQR, CVV dinámico, Click to Pay, Token Manager y pago de facturas en Android.",
          "Implementación en iOS de provisioning a Apple Pay, Click to Pay, CVV dinámico y Token Manager.",
          "Evolución de nuevas vistas y flujos unificados dentro de una Wallet White Label bajo arquitecturas MVP, MVVM y DDD."
        ],
        tags: ["Android", "iOS", "Kotlin", "Swift", "NFC / Tap to Phone", "Apple Pay", "MVVM / MVP / DDD"]
      },
      {
        id: "ceiba",
        company: "Ceiba Software",
        role: "Arquitecto Desarrollador",
        period: "Jun 2022 – Ago 2023",
        location: "Proyecto qiip · Fintech",
        summary:
          "Desarrollo de flujos críticos, mantenimiento y despliegue a tiendas para qiip, acompañando la transición tecnológica desde Android nativo hacia Flutter.",
        bullets: [
          "Implementación de nuevas funcionalidades y mantenimiento continuo en Java/Kotlin y posterior transición a Flutter con Dart.",
          "Aplicación de arquitectura MVP en capa de presentación y DDD para lógica de negocio en nativo.",
          "Implementación de gestión de estado con BLoC en Flutter bajo metodologías ágiles (Scrum)."
        ],
        tags: ["Kotlin", "Java", "Flutter", "Dart", "BLoC", "MVP", "DDD", "Scrum"]
      },
      {
        id: "godigital",
        company: "Go Digital",
        role: "Desarrollador de Software Junior (Android Nativo)",
        period: "May 2021 – Jun 2022",
        location: "Salud Digital · LatAm",
        summary:
          "Implementación, mantenimiento y despliegue de aplicaciones del sector salud para México, Ecuador y Colombia (PrestaSalud, Emermédica y Dr Zerenia).",
        bullets: [
          "Mantenimiento y nuevas funcionalidades en apps híbridas (Ionic + núcleo nativo en Java con arquitectura MVP).",
          "Participación en el proyecto de unificación para consolidar todas las aplicaciones de la empresa en una sola app 100% nativa en Kotlin con MVVM."
        ],
        tags: ["Android", "Kotlin", "Java", "MVVM", "MVP", "Ionic Hybrid"]
      },
      {
        id: "worldpos",
        company: "World Pos Solution",
        role: "Desarrollador de Software Junior (Android POS)",
        period: "Nov 2020 – May 2021",
        location: "Banca & Retail · POS",
        summary:
          "Desarrollo y mantenimiento de aplicaciones financieras sobre dispositivos POS (datáfonos) Android para redes bancarias de Perú y Ecuador.",
        bullets: [
          "Participación en proyectos financieros para BCP (Banco de Crédito del Perú) y Datafast (Red Bancaria Ecuatoriana).",
          "Desarrollo en Java bajo arquitectura MVP aplicando protocolos financieros ISO8583 y control de versiones con SourceTree en Scrum."
        ],
        tags: ["Android POS", "Java", "MVP", "ISO8583", "SourceTree", "Scrum"]
      },
      {
        id: "coopcentral",
        company: "Banco Cooperativo Coopcentral",
        role: "Prácticas Profesionales",
        period: "Ago 2019 – Feb 2020",
        location: "Banca · Portal Transaccional",
        summary:
          "Soporte técnico y gestión operativa del Portal Transaccional bancario para clientes y productos financieros digitales.",
        bullets: [
          "Monitoreo de actividad de usuarios y resolución oportuna de solicitudes sobre productos bancarios.",
          "Gestión operativa en generación de extractos, cargue de facturas en PSE y soporte a transacciones digitales."
        ],
        tags: ["Banca Digital", "PSE", "Soporte Transaccional"]
      }
    ],

    education: [
      {
        year: "2023 – 2024",
        degree: "Máster Título Propio en Desarrollo de Aplicaciones Android",
        school: "TECH Universidad Tecnológica",
        extra: "Especialización avanzada en arquitectura moderna, Jetpack, rendimiento y publicación profesional en Android."
      },
      {
        year: "2015 – 2020",
        degree: "Ingeniería de Sistemas",
        school: "Universidad El Bosque",
        extra: "Tesis: App Android para detección y manejo de crisis y riesgo suicida basada en protocolos clínicos. Certificado Inglés B1-B."
      },
      {
        year: "2013 – 2015",
        degree: "Técnico Laboral en Ejecución Instrumental Musical",
        school: "Universidad UFPSO",
        extra: "Clarinetista en la Orquesta Sinfónica de Bellas Artes de Ocaña. Graduado con honores como Mejor Bachiller."
      }
    ],

    stack: [
      {
        title: "Lenguajes & Ecosistemas",
        tag: "01 // CORE",
        items: ["Kotlin", "Java", "Swift", "Dart", "Android Nativo", "iOS Nativo", "Kotlin Multiplatform (KMP)", "Flutter"]
      },
      {
        title: "Arquitectura & Calidad",
        tag: "02 // ARCHITECTURE",
        items: ["Clean Architecture", "MVVM", "MVP", "DDD", "BLoC", "Principios SOLID", "Dagger Hilt", "Unit & Integration Testing"]
      },
      {
        title: "UI, Red & Persistencia",
        tag: "03 // FRAMEWORKS",
        items: ["Jetpack Compose (M2 / M3)", "SwiftUI", "XML Layouts", "AndroidX / Jetpack", "Retrofit", "Dio", "Volley", "Room", "Persistencia Segura"]
      },
      {
        title: "Fintech, Cloud & Despliegue",
        tag: "04 // PRODUCTION",
        items: ["NFC & Tap to Phone", "Apple Pay Provisioning", "Tokenización / MPQR", "ISO8583", "Firebase", "Jenkins CI/CD", "Git / Bitbucket", "Google Play Console", "App Store Connect"]
      }
    ]
  },

  en: {
    metaTitle: "JOMIBUSA — José Miguel Bueno Sánchez | Senior Mobile Developer",
    cvFile: "assets/cv/CV_Jose_Miguel_Bueno_EN.pdf",
    ui: {
      "nav.about": "About",
      "nav.apps": "Apps",
      "nav.experience": "Experience",
      "nav.stack": "Stack",
      "nav.contact": "Contact",
      "nav.cv": "Resume (EN)",

      "hero.badge": "SENIOR MOBILE DEVELOPER · COLOMBIA",
      "hero.desc":
        "Systems Engineer specialized in native and cross-platform mobile architecture. Over 6 years building high-impact apps, NFC/Tap-to-Phone payment SDKs, banking wallets, and independent apps published on Google Play.",
      "hero.ctaApps": "Explore my Apps",
      "hero.ctaCv": "Download Resume (ES / EN)",

      "stats.yearsTitle": "Years of experience",
      "stats.yearsSub": "Fintech, banking, healthtech & consumer mobile apps.",
      "stats.appsTitle": "Google Play Apps",
      "stats.appsSub": "Security, utilities, entertainment & gaming.",
      "stats.ecoTag": "ECOSYSTEMS",
      "stats.eduTitle": "Android Master's",
      "stats.eduSub": "TECH Technological University + Systems Engineering.",

      "apps.kicker": "// GOOGLE PLAY PORTFOLIO",
      "apps.title": "Published Applications",
      "apps.subtitle":
        "Independent products designed, built, and published on the Google Play Store. Filter by category or inspect each technical sheet.",
      "apps.viewStore": "View Google Play Profile",
      "apps.filterAll": "All (5)",
      "apps.filterSecurity": "Security",
      "apps.filterUtilities": "Utilities",
      "apps.filterEntertainment": "Entertainment",
      "apps.filterGaming": "Gaming",
      "apps.detailsBtn": "View details",
      "apps.playBtn": "Google Play ↗",
      "apps.modalFeatures": "KEY HIGHLIGHTS",
      "apps.modalTech": "ARCHITECTURE & TECH",
      "apps.modalOpenPlay": "Open on Google Play",

      "exp.kicker": "// CAREER TRACK",
      "exp.title": "Experience & Education",
      "exp.subtitle":
        "Select any company to explore my impact, software architectures, and core technologies.",

      "edu.title": "Academic Background & Highlights",

      "stack.kicker": "// ARCHITECTURE & TOOLING",
      "stack.title": "Technology Stack",
      "stack.subtitle":
        "End-to-end mobile engineering: from modern UI and Clean Architecture to NFC payments and store releases.",

      "contact.kicker": "// LET'S TALK",
      "contact.title": "Ready to build your next mobile app?",
      "contact.desc":
        "Open to senior mobile engineering challenges, Android/iOS/KMP/Flutter architecture, and high-impact digital products.",
      "contact.emailLabel": "DIRECT EMAIL",
      "contact.copy": "Copy",
      "contact.copied": "Email copied to clipboard",
      "contact.cvTag": "RESUME · PDF",
      "contact.cvTitle": "Download my Resume",
      "contact.cvDesc":
        "Complete, up-to-date versions in both Spanish and English ready for recruiters and engineering teams.",
      "contact.cvEsTitle": "Hoja de Vida (Spanish)",
      "contact.cvEnTitle": "Resume (English)",

      "footer.copy": "© 2026 José Miguel Bueno Sánchez. All rights reserved.",
      "footer.top": "↑ Back to top"
    },

    apps: [
      {
        id: "locki",
        featured: true,
        category: "security",
        categoryLabel: "Security",
        name: "Locki - Password Manager",
        packageId: "com.jomibusa.locki.android",
        playUrl: "https://play.google.com/store/apps/details?id=com.jomibusa.locki.android",
        iconType: "lock",
        summary:
          "Local-first 100% offline password manager powered by AES-256 encryption and biometric auth with zero cloud dependency.",
        description:
          "Built with total privacy as a core principle: your credentials never leave your device. Locki combines strong AES-256 encryption with native biometric authentication and a clean, fast vault experience.",
        features: [
          "100% local & offline vault with no external servers or mandatory accounts.",
          "Strong AES-256 encryption safeguarding passwords and sensitive notes.",
          "Instant secure unlock via native Android biometric authentication.",
          "Clean, distraction-free UI focused on speed and usability."
        ],
        tech: ["Android", "Kotlin", "AES-256", "Biometric API", "Room", "Clean Architecture"]
      },
      {
        id: "murloc",
        featured: false,
        category: "gaming",
        categoryLabel: "Gaming",
        name: "Murloc Pocket",
        packageId: "com.jomibusa.murlocpocket",
        playUrl: "https://play.google.com/store/apps/details?id=com.jomibusa.murlocpocket",
        iconType: "gamepad",
        summary:
          "Unofficial World of Warcraft companion app connected to official Blizzard APIs for characters, game data, and weekly agendas.",
        description:
          "Murloc Pocket helps World of Warcraft players track characters, explore game data, and organize their weekly in-game agendas on the go using official Blizzard APIs.",
        features: [
          "Character lookup and live game data powered by official Blizzard APIs.",
          "Weekly agenda tracking for quests, raids, and in-game goals.",
          "Fast, mobile-first experience tailored for WoW players."
        ],
        tech: ["Android", "Kotlin", "REST API", "Blizzard API", "MVVM"]
      },
      {
        id: "touche",
        featured: false,
        category: "utilities",
        categoryLabel: "Utilities",
        name: "Touché!",
        packageId: "com.jomibusa.touche",
        playUrl: "https://play.google.com/store/apps/details?id=com.jomibusa.touche",
        iconType: "touch",
        summary:
          "Interactive multi-touch (up to 10 fingers) offline decision maker for picking winners, forming teams, rankings, and custom roulettes.",
        description:
          "A fast, fun tool to settle everyday group decisions through simultaneous multi-touch screen gestures. Works completely offline with no sign-up or personal data collection.",
        features: [
          "Simultaneous multi-touch tracking for up to 10 fingers on screen.",
          "Multiple modes: pick 1–5 winners, balanced team generator, rankings, and percentages.",
          "Customizable roulette wheel for your own choices.",
          "100% offline and privacy-friendly."
        ],
        tech: ["Android", "Kotlin", "Multi-Touch Canvas", "Offline-First", "Material Design"]
      },
      {
        id: "cinewizard",
        featured: false,
        category: "entertainment",
        categoryLabel: "Entertainment",
        name: "Cine Wizard",
        packageId: "com.jomibusa.cinewizard",
        playUrl: "https://play.google.com/store/apps/details?id=com.jomibusa.cinewizard",
        iconType: "film",
        summary:
          "Movie discovery app to explore upcoming releases, now playing titles, trending hits, and top-rated classics.",
        description:
          "Crafted for movie fans: discover upcoming film releases, browse trending and currently playing movies, and explore top-rated classics with a smooth mobile UI.",
        features: [
          "Curated sections for upcoming, now playing, popular, and top-rated films.",
          "Detailed movie views with ratings, synopses, and key metadata.",
          "Efficient REST API integration with responsive navigation."
        ],
        tech: ["Android", "Kotlin", "Retrofit", "MVVM", "Material Design"]
      },
      {
        id: "instachat",
        featured: false,
        category: "utilities",
        categoryLabel: "Utilities",
        name: "InstaChat WP",
        packageId: "com.jomibusa.instachatwp",
        playUrl: "https://play.google.com/store/apps/details?id=com.jomibusa.instachatwp",
        iconType: "chat",
        summary:
          "Quick-chat utility to start WhatsApp conversations directly without cluttering your phone's contact list.",
        description:
          "Save time and keep your address book clean: enter any country code and phone number to launch a direct WhatsApp chat in seconds.",
        features: [
          "Instant WhatsApp chat launch without saving temporary contacts.",
          "Full international country-code support.",
          "Lightweight, fast, and frictionless utility."
        ],
        tech: ["Android", "Kotlin", "Deep Linking", "Material Design"]
      }
    ],

    experience: [
      {
        id: "cub3pay",
        company: "CUB3PAY",
        role: "Senior App Developer (Android & iOS)",
        period: "Nov 2023 – Present",
        location: "Fintech · Digital Payments",
        summary:
          "Leading design, implementation, and evolution of Tap-to-Phone POS payment apps, reusable banking SDKs, and a White Label Wallet across Android and iOS.",
        bullets: [
          "Built and evolved a Tap to Phone application simulating a POS terminal for NFC and QR payments using tokenized wallet cards.",
          "Maintained and expanded reusable Android SDKs integrated by banks and wallets: card tokenization, NFC proximity payments, MPQR, dynamic CVV, Click to Pay, Token Manager, and bill payments.",
          "Developed iOS payment modules including Apple Pay provisioning, Click to Pay, dynamic CVV, and Token Manager.",
          "Implemented unified features and views inside a White Label Wallet using MVP, MVVM, and DDD in agile environments."
        ],
        tags: ["Android", "iOS", "Kotlin", "Swift", "NFC / Tap to Phone", "Apple Pay", "MVVM / MVP / DDD"]
      },
      {
        id: "ceiba",
        company: "Ceiba Software",
        role: "Developer Architect",
        period: "Jun 2022 – Aug 2023",
        location: "qiip Project · Fintech",
        summary:
          "Engineered core workflows, maintenance, and app store releases for qiip, guiding its transition from native Android to Flutter.",
        bullets: [
          "Delivered new features and production releases across native Java/Kotlin and during the migration to Flutter/Dart.",
          "Applied MVP for presentation and DDD for domain logic in native Android.",
          "Implemented state management with BLoC in Flutter under Scrum agile workflows."
        ],
        tags: ["Kotlin", "Java", "Flutter", "Dart", "BLoC", "MVP", "DDD", "Scrum"]
      },
      {
        id: "godigital",
        company: "Go Digital",
        role: "Junior Software Developer (Native Android)",
        period: "May 2021 – Jun 2022",
        location: "Digital Health · LatAm",
        summary:
          "Developed, maintained, and deployed healthcare apps across Mexico, Ecuador, and Colombia (PrestaSalud, Emermédica, and Dr. Zerenia).",
        bullets: [
          "Maintained hybrid applications combining Ionic views with native Java MVP modules.",
          "Contributed to unifying all company products into a single 100% native Kotlin application using MVVM."
        ],
        tags: ["Android", "Kotlin", "Java", "MVVM", "MVP", "Ionic Hybrid"]
      },
      {
        id: "worldpos",
        company: "World Pos Solution",
        role: "Junior Software Developer (Android POS)",
        period: "Nov 2020 – May 2021",
        location: "Banking & Retail · POS",
        summary:
          "Built and supported financial applications for Android POS payment terminals serving major banking networks in Peru and Ecuador.",
        bullets: [
          "Contributed to banking projects for BCP (Banco de Crédito del Perú) and Datafast (Ecuadorian Banking Network).",
          "Developed Java financial apps under MVP applying ISO8583 messaging fundamentals and Scrum practices."
        ],
        tags: ["Android POS", "Java", "MVP", "ISO8583", "SourceTree", "Scrum"]
      },
      {
        id: "coopcentral",
        company: "Banco Cooperativo Coopcentral",
        role: "Professional Internship",
        period: "Aug 2019 – Feb 2020",
        location: "Banking · Transactional Portal",
        summary:
          "Technical support and user operations for the bank's Transactional Portal and digital banking services.",
        bullets: [
          "Monitored portal user activity and resolved customer technical requests promptly.",
          "Supported digital banking operations including account statements, PSE invoice uploads, and transaction tracking."
        ],
        tags: ["Digital Banking", "PSE", "Transactional Support"]
      }
    ],

    education: [
      {
        year: "2023 – 2024",
        degree: "Master's Degree in Android Application Development",
        school: "TECH Technological University",
        extra: "Advanced specialization in modern Android architecture, Jetpack, performance, and store publishing."
      },
      {
        year: "2015 – 2020",
        degree: "B.S. in Systems Engineering",
        school: "Universidad El Bosque",
        extra: "Thesis: Android app for crisis & suicide risk detection based on clinical protocols. Certified English B1-B."
      },
      {
        year: "2013 – 2015",
        degree: "Vocational Technician in Musical Instrumental Performance",
        school: "UFPSO University",
        extra: "Clarinetist with the Ocaña School of Fine Arts Symphony Orchestra. Graduated with Best Student honors."
      }
    ],

    stack: [
      {
        title: "Languages & Ecosystems",
        tag: "01 // CORE",
        items: ["Kotlin", "Java", "Swift", "Dart", "Native Android", "Native iOS", "Kotlin Multiplatform (KMP)", "Flutter"]
      },
      {
        title: "Architecture & Quality",
        tag: "02 // ARCHITECTURE",
        items: ["Clean Architecture", "MVVM", "MVP", "DDD", "BLoC", "SOLID Principles", "Dagger Hilt", "Unit & Integration Testing"]
      },
      {
        title: "UI, Networking & Storage",
        tag: "03 // FRAMEWORKS",
        items: ["Jetpack Compose (M2 / M3)", "SwiftUI", "XML Layouts", "AndroidX / Jetpack", "Retrofit", "Dio", "Volley", "Room", "Secure Local Storage"]
      },
      {
        title: "Fintech, Cloud & Release",
        tag: "04 // PRODUCTION",
        items: ["NFC & Tap to Phone", "Apple Pay Provisioning", "Tokenization / MPQR", "ISO8583", "Firebase", "Jenkins CI/CD", "Git / Bitbucket", "Google Play Console", "App Store Connect"]
      }
    ]
  }
};
