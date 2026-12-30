/* ============================================================
   ALAN MUÑOZ CABELLO — PORTFOLIO MAIN SCRIPT
   ============================================================ */

const I18N = {
  es: {
    'nav.projects': 'Proyectos',
    'nav.about': 'Sobre mí',
    'nav.now': 'En curso',
    'nav.stack': 'Stack',
    'nav.contact': 'Contacto',
    'hero.eyebrow': '[00] CURICÓ, CL — BACKEND & SYSTEMS',
    'hero.tagline': 'Estudiante de Ing. Civil en Computación @ Universidad de Talca',
    'hero.desc': 'Diseño y desarrollo software backend, sistemas integrados y automatización con inteligencia artificial aplicada a problemas reales. Enfoque pragmático en arquitectura limpia, rendimiento y escalabilidad.',
    'hero.cv': 'Descargar CV',
    'hero.status': 'STATUS: ABIERTO A COLABORAR',
    'projects.title': 'Proyectos Destacados',
    'projects.meta': '06 ARCHIVOS / CLIC PARA INSPECCIONAR',
    'projects.inspect': 'Ver detalles',
    'about.title': 'Sobre mí',
    'about.meta': 'PERFIL & TRAYECTORIA',
    'about.specsTitle': 'FICHA TÉCNICA',
    'spec.locKey': 'Ubicación',
    'spec.eduKey': 'Formación',
    'spec.eduVal': 'UTalca, 4to año',
    'spec.focusKey': 'Enfoque',
    'spec.focusVal': 'Backend & Sistemas',
    'spec.langKey': 'Idiomas',
    'spec.langVal': 'ES Nativo / EN C1',
    'about.p1': 'Soy un desarrollador backend apasionado por la planificación y el desarrollo de sistemas integrados, la automatización y la arquitectura de software. Me entusiasma explorar la intersección entre la tecnología y la innovación práctica, especialmente en áreas como la <strong>inteligencia artificial aplicada a la agricultura y la medicina</strong>.',
    'about.p2': 'Actualmente curso el cuarto año de <strong>Ingeniería Civil en Computación</strong> en la Universidad de Talca. A lo largo de mi formación he consolidado mis habilidades técnicas y metodológicas liderando proyectos como <strong>Scrum Master</strong> y desarrollando el backend de plataformas como <em>AtmosphericLettuce</em>, además de proyectos algorítmicos y sistemas self-hosted.',
    'about.p3': 'Fuera del código dedico mi tiempo libre a explorar la vida silvestre local, entrenar en el gimnasio, jugar videojuegos y, sobre todo, compartir tiempo de calidad con mi familia.',
    'now.title': 'Actualmente Construyendo & Aprendiendo',
    'now.meta': 'LOG ACTIVO / 2026',
    'now.buildingTitle': 'Construyendo',
    'now.learningTitle': 'Aprendiendo',
    'now.fma': 'Desarrollo de plataforma y soluciones tecnológicas para Fundación Mundo Agrícola.',
    'now.bitacora': 'Servicio web y móvil para asesores agrícolas: gestión de clientes, predios, cuarteles, visitas de asesoría y exportación a PDF de fichas.',
    'now.aws': 'Preparación de arquitectura cloud, redes VPC, alta disponibilidad y despliegue de servicios gestionados.',
    'now.finnishTitle': 'Finés básico',
    'now.finnish': 'Fundamentos del idioma preparando mi intercambio académico en Tampere University.',
    'stack.title': 'Tecnologías & Herramientas',
    'stack.meta': 'INVENTARIO TÉCNICO',
    'stack.langs': 'Lenguajes',
    'stack.backend': 'Backend & Datos',
    'stack.infra': 'Infraestructura & Tools',
    'contact.title': 'Hablemos.',
    'contact.sub': '¿Tienes una propuesta técnica, proyecto de colaboración o consulta? Escríbeme directamente o revisa mi código en GitHub.',
    'contact.email': 'Enviar correo',
    'footer.copy': '© 2026 Alan Muñoz Cabello — Construido con HTML, CSS & JS',
    'modal.role': 'Rol',
    'modal.arch': 'Arquitectura & Notas',
    'modal.highlights': 'Aspectos clave',
    'modal.gallery': 'Capturas',
    'modal.stack': 'Herramientas, Tecnologías & Metodologías',
    'modal.contributors': 'Contribuidores',
    'modal.web': 'Ver sitio web ↗',
    'modal.repo': 'Ver en GitHub ↗'
  },
  en: {
    'nav.projects': 'Projects',
    'nav.about': 'About Me',
    'nav.now': 'Now',
    'nav.stack': 'Stack',
    'nav.contact': 'Contact',
    'hero.eyebrow': '[00] CURICÓ, CL — BACKEND & SYSTEMS',
    'hero.tagline': 'B.Sc. Computer Engineering Student @ Universidad de Talca',
    'hero.desc': 'I design and build backend software and integrated systems powered by applied AI for real-world problems. Pragmatic focus on clean architecture, performance, and scalability.',
    'hero.cv': 'Download CV',
    'hero.status': 'STATUS: OPEN TO COLLAB',
    'projects.title': 'Featured Projects',
    'projects.meta': '06 ARCHIVES / CLICK TO INSPECT',
    'projects.inspect': 'Inspect',
    'about.title': 'About Me',
    'about.meta': 'PROFILE & BACKGROUND',
    'about.specsTitle': 'QUICK SPECS',
    'spec.locKey': 'Location',
    'spec.eduKey': 'Education',
    'spec.eduVal': 'UTalca, 4th year',
    'spec.focusKey': 'Focus',
    'spec.focusVal': 'Backend & Systems',
    'spec.langKey': 'Languages',
    'spec.langVal': 'ES Native / EN C1',
    'about.p1': 'I am a backend developer passionate about planning and building integrated systems, automation, and software architecture. I enjoy exploring the intersection of technology and practical innovation, especially <strong>AI applied to agriculture and medicine</strong>.',
    'about.p2': 'I am currently a fourth-year <strong>Computer Engineering</strong> student at Universidad de Talca. Through academic and real-world projects I have sharpened my skills as a <strong>Scrum Master</strong> and backend developer on platforms like <em>AtmosphericLettuce</em>, alongside algorithmic and self-hosted systems.',
    'about.p3': 'Outside coding, I spend my free time exploring local wildlife, training at the gym, playing video games, and enjoying quality time with my family.',
    'now.title': 'Currently Building & Learning',
    'now.meta': 'ACTIVE LOG / 2026',
    'now.buildingTitle': 'Building',
    'now.learningTitle': 'Learning',
    'now.fma': 'Platform and technology solutions development for Fundación Mundo Agrícola.',
    'now.bitacora': 'Web and mobile service for agricultural advisors: client, estate, and plot management, advisory visits, and PDF report exports.',
    'now.aws': 'Cloud architecture prep covering VPC networking, high availability, and managed services.',
    'now.finnishTitle': 'Finnish basics',
    'now.finnish': 'Language fundamentals preparing for my academic exchange at Tampere University.',
    'stack.title': 'Tech Stack & Tools',
    'stack.meta': 'TECHNICAL INVENTORY',
    'stack.langs': 'Languages',
    'stack.backend': 'Backend & Data',
    'stack.infra': 'Infra & Tools',
    'contact.title': "Let's Talk.",
    'contact.sub': 'Have a technical proposal, collaboration idea, or question? Reach out directly or explore my code on GitHub.',
    'contact.email': 'Send Email',
    'footer.copy': '© 2026 Alan Muñoz Cabello — Built with HTML, CSS & JS',
    'modal.role': 'Role',
    'modal.arch': 'Architecture & Notes',
    'modal.highlights': 'Key Highlights',
    'modal.gallery': 'Screenshots',
    'modal.stack': 'Tools, Technologies & Methodologies',
    'modal.contributors': 'Contributors',
    'modal.web': 'Live Website ↗',
    'modal.repo': 'View on GitHub ↗'
  }
};

const PROJECTS = [
  {
    num: '01',
    id: 'bitacora-agricola',
    featured: true,
    statusType: 'dev',
    title: 'Bitácora Agrícola',
    status: { es: 'Destacado / En desarrollo', en: 'Featured / In Development' },
    desc: {
      es: 'Servicio web y móvil para asesores agrícolas que permite gestionar clientes, predios y cuarteles, registrar visitas de asesoría en terreno y exportar fichas técnicas a PDF.',
      en: 'Web and mobile service for agricultural advisors to manage clients, estates, and plots, log field advisory visits, and export technical reports to PDF.'
    },
    role: { es: 'Arquitectura, UI & Full-Stack', en: 'Architecture, UI & Full-Stack' },
    tags: ['Web + Móvil', 'HTML5', 'CSS3', 'JavaScript', 'PDF Export'],
    images: ['bitacora_dashboard.png', 'bitacora_cliente.png', 'bitacora_login.png'],
    arch: {
      es: 'Plataforma web y móvil orientada a terreno, con estructura de ficha técnica por productor, predio y cuartel, registro de observaciones y generación directa de reportes PDF.',
      en: 'Field-ready web and mobile platform structured around producer, estate, and plot records, visit observations, and direct PDF report generation.'
    },
    highlights: {
      es: [
        'Gestión integral de clientes, predios y cuarteles agrícolas.',
        'Registro y seguimiento de visitas de asesoría desde web y móvil.',
        'Exportación directa de fichas y reportes de visita a PDF.'
      ],
      en: [
        'End-to-end management of agricultural clients, estates, and plots.',
        'Field advisory visit logging and tracking across web and mobile.',
        'Direct PDF export for advisory records and visit reports.'
      ]
    },
    contributors: [
      { name: 'Alan Muñoz', role: { es: 'Arquitectura, UI & Full-Stack', en: 'Architecture, UI & Full-Stack' }, initials: 'AM' }
    ],
    web: '',
    repo: 'https://github.com/alanmunozcabello'
  },
  {
    num: '02',
    id: 'viaagro',
    statusType: 'cancelled',
    title: 'Viaagro',
    status: { es: 'Cancelado / Presupuesto', en: 'Cancelled / Budget' },
    desc: {
      es: 'Plataforma e-commerce agrícola full-stack para GoyaService SpA (FastAPI + PostgreSQL en Supabase). Quedó pendiente el módulo de facturas/boletas con SII y portal de pagos, cancelándose por presupuesto.',
      en: 'Full-stack agricultural e-commerce platform for GoyaService SpA (FastAPI + Supabase PostgreSQL). SII invoicing/receipts and payment gateway integration remained pending; cancelled due to budget constraints.'
    },
    role: { es: 'Full-Stack / Backend Lead', en: 'Full-Stack / Backend Lead' },
    tags: ['FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Supabase', 'Cloud Run', 'Cloudflare Pages'],
    images: ['viaagro_0.png', 'viaagro_1.jpeg', 'viaagro_2.jpeg', 'viaagro_3.jpeg'],
    arch: {
      es: 'API REST stateless containerizada en Google Cloud Run conectada a Supabase PostgreSQL mediante SQLAlchemy, con frontend en Cloudflare Pages. Faltó integrar facturación electrónica SII y pasarela de pagos.',
      en: 'Stateless REST API containerized on Google Cloud Run connected to Supabase PostgreSQL via SQLAlchemy, with Cloudflare Pages frontend. SII electronic invoicing and payment portal were not integrated.'
    },
    highlights: {
      es: [
        'Catálogo de insumos agrícolas, gestión de pedidos y panel administrativo.',
        'Separación limpia de capas (routers, schemas, modelos y servicios).',
        'Pendiente por alcance/presupuesto: módulo de facturas y boletas (SII) y portal de pagos.'
      ],
      en: [
        'Agricultural supplies catalog, order management, and admin panel.',
        'Clean layered architecture (routers, schemas, models, and services).',
        'Left pending before cancellation: SII invoicing/receipts module and payment portal.'
      ]
    },
    contributors: [
      { name: 'Alan Muñoz', role: { es: 'Full-Stack / Backend Lead', en: 'Full-Stack / Backend Lead' }, initials: 'AM' }
    ],
    web: '',
    repo: 'https://github.com/alanmunozcabello'
  },
  {
    num: '03',
    id: 'atmospheric-lettuce',
    statusType: 'prod',
    title: 'AtmosphericLettuce',
    status: { es: 'Completado / 7.0', en: 'Completed / 7.0' },
    desc: {
      es: 'Webapp full-stack de gestión agrícola e IA para detección temprana de enfermedades en cultivos, datos de sensores IoT, clima y chatbot multimodal.',
      en: 'Full-stack AI crop management & plant disease detection web app connecting IoT sensor data, live weather, and a multimodal chatbot.'
    },
    role: { es: 'Backend & Chatbot Multimodal', en: 'Backend & Multimodal Chatbot' },
    tags: ['Python', 'FastAPI', 'SQLite', 'OpenWeatherMap', 'KindWise', 'DeepSeek', 'HTML/CSS/JS'],
    images: ['project_lettuce.png', 'project_lettuce_crops.png', 'project_lettuce_login.png', 'project_lettuce_chat.png'],
    arch: {
      es: 'Backend en FastAPI que orquesta almacenamiento local en SQLite, telemetría de sensores y consumo de APIs externas de clima, visión artificial y LLM.',
      en: 'FastAPI backend orchestrating local SQLite persistence, sensor telemetry, and external weather, computer vision, and LLM APIs.'
    },
    highlights: {
      es: [
        'Integración de KindWise crop.health para diagnóstico visual de patologías.',
        'Datos meteorológicos vía OpenWeatherMap para alertas preventivas.',
        'Chatbot contextual con DeepSeek integrado al historial del cultivo.'
      ],
      en: [
        'KindWise crop.health integration for visual plant pathology diagnosis.',
        'Weather telemetry via OpenWeatherMap for preventive alerts.',
        'Context-aware DeepSeek chatbot connected to crop history.'
      ]
    },
    contributors: [
      { name: 'Alan Muñoz', role: { es: 'Backend Developer', en: 'Backend Developer' }, initials: 'AM' },
      { name: 'Nicolás Urbina', role: { es: 'Backend Developer', en: 'Backend Developer' }, initials: 'NU' },
      { name: 'Cristian Aliaga', role: { es: 'Frontend Developer', en: 'Frontend Developer' }, initials: 'CA' },
      { name: 'John Rojas', role: { es: 'Frontend Developer', en: 'Frontend Developer' }, initials: 'JR' }
    ],
    web: 'https://atmosphericlettuce-61jw.onrender.com',
    repo: ''
  },
  {
    num: '04',
    id: 'redcicla',
    statusType: 'prod',
    title: 'RedCicla',
    status: { es: 'Completado / 6.8', en: 'Completed / 6.8' },
    desc: {
      es: 'Aplicación multiplataforma (iOS, Android y Web) para digitalizar procesos de reciclaje: gestión de empleados, camiones, puntos y rutas óptimas.',
      en: 'Cross-platform app (iOS, Android & Web) digitalizing recycling operations: employee, truck, collection point, and optimal route management.'
    },
    role: { es: 'Scrum Master', en: 'Scrum Master' },
    tags: ['Dart', 'Python', 'FastAPI', 'Firebase', 'JWT', 'Scrum', 'HTML/CSS/JS'],
    images: ['project_redcicla.png', 'project_redcicla_map.png', 'project_redcicla_route.png', 'project_redcicla_dashboard.png'],
    arch: {
      es: 'Desarrollo ágil iterativo en equipo de 6 personas con ceremonias Scrum, backend en FastAPI con autenticación JWT y persistencia en Firebase.',
      en: 'Iterative agile development in a 6-person team with Scrum ceremonies, FastAPI backend with JWT authentication, and Firebase persistence.'
    },
    highlights: {
      es: [
        'Liderazgo de sprints, organización de tareas y desbloqueo técnico.',
        'Optimización de rutas para choferes reduciendo huella de carbono.',
        'Experiencia unificada para dispositivos móviles y navegadores.'
      ],
      en: [
        'Led sprints, task planning, and technical unblocking as Scrum Master.',
        'Route optimization for drivers to reduce carbon footprint.',
        'Unified experience across mobile devices and web browsers.'
      ]
    },
    contributors: [
      { name: 'Alan Muñoz', role: { es: 'Scrum Master', en: 'Scrum Master' }, initials: 'AM' },
      { name: 'Nicolás Urbina', role: { es: 'Product Owner', en: 'Product Owner' }, initials: 'NU' },
      { name: 'Cristian Aliaga', role: { es: 'Desarrollador', en: 'Developer' }, initials: 'CA' },
      { name: 'John Rojas', role: { es: 'Desarrollador', en: 'Developer' }, initials: 'JR' },
      { name: 'Danilo Ponce', role: { es: 'Desarrollador', en: 'Developer' }, initials: 'DP' },
      { name: 'Sebastian Ruiz', role: { es: 'Desarrollador', en: 'Developer' }, initials: 'SR' }
    ],
    web: '',
    repo: 'https://github.com/Sebiita/Proyecto-RedCicla'
  },
  {
    num: '05',
    id: 'homereel',
    statusType: 'prod',
    title: 'HomeReel',
    status: { es: 'Self-Hosted / Activo', en: 'Self-Hosted / Active' },
    desc: {
      es: 'Servidor ligero de streaming multimedia doméstico escrito en Go, ejecutándose en Raspberry Pi 3B con canales de TV en vivo sincronizados y VOD.',
      en: 'Lightweight home media streaming server written in Go, running on a Raspberry Pi 3B with synchronized live TV channels and VOD.'
    },
    role: { es: 'Creador & Systems Dev', en: 'Creator & Systems Dev' },
    tags: ['Go', 'SQLite', 'ffprobe', 'Raspberry Pi 3B', 'Linux'],
    images: ['project_homereel_marketing.png', 'project_homereel_biblioteca.png', 'project_homereel_tvvivo.png', 'project_homereel_consola.png'],
    arch: {
      es: 'Binario único en Go con SQLite embebido (modernc.org/sqlite sin CGO) e inspección de metadatos multimedia mediante ffprobe.',
      en: 'Single Go binary with embedded pure-Go SQLite (modernc.org/sqlite) and media metadata inspection via ffprobe.'
    },
    highlights: {
      es: [
        'Bajo consumo de memoria optimizado para hardware limitado (Pi 3B).',
        'Reproducción sincronizada tipo canal de TV en vivo entre clientes.',
        'Indexación automática de biblioteca local sin dependencias pesadas.'
      ],
      en: [
        'Low memory footprint optimized for constrained hardware (Pi 3B).',
        'Synchronized live TV-style playback across connected clients.',
        'Automated local library indexing without heavy dependencies.'
      ]
    },
    contributors: [
      { name: 'Alan Muñoz', role: { es: 'Creador & Systems Dev', en: 'Creator & Systems Dev' }, initials: 'AM' }
    ],
    web: '',
    repo: 'https://github.com/alanmunozcabello'
  },
  {
    num: '06',
    id: 'gato-de-gatos',
    span2: true,
    statusType: 'prod',
    title: 'Gato de Gatos',
    status: { es: 'Completado', en: 'Completed' },
    desc: {
      es: 'Juego de Super Tic-Tac-Toe con interfaz JavaFX y bot basado en algoritmo Minimax adaptado al cuadrante activo.',
      en: 'Super Tic-Tac-Toe desktop game built with JavaFX featuring a Minimax-based AI bot scoped to the active quadrant.'
    },
    role: { es: 'Desarrollador', en: 'Developer' },
    tags: ['Java', 'JavaFX', 'Minimax', 'Algoritmos'],
    images: ['project_minimax_home.png', 'project_minimax_player.png', 'project_minimax_gamemode.png', 'project_minimax.png'],
    arch: {
      es: 'Aplicación de escritorio en JavaFX con motor de juego por turnos y evaluación heurística Minimax en entorno modificado por cuadrante.',
      en: 'JavaFX desktop application with turn-based game engine and Minimax heuristic evaluation in a quadrant-scoped environment.'
    },
    highlights: {
      es: [
        'Bot con algoritmo Minimax buscando la jugada óptima en su cuadrante.',
        'Múltiples modos de juego y selección de jugadores en JavaFX.',
        'Comportamiento emergente estratégico al ignorar cuadrantes externos.'
      ],
      en: [
        'Minimax AI bot evaluating optimal moves within its active quadrant.',
        'Multiple game modes and player selection UI in JavaFX.',
        'Emergent strategic gameplay from quadrant-scoped heuristic search.'
      ]
    },
    contributors: [
      { name: 'Alan Muñoz', role: { es: 'Desarrollador', en: 'Developer' }, initials: 'AM' },
      { name: 'Cristian Aliaga', role: { es: 'Desarrollador', en: 'Developer' }, initials: 'CA' }
    ],
    web: '',
    repo: 'https://github.com/alanmunozcabello/gato_de_gatos_javafx.git'
  }
];

/* ============================================================
   STATE & DOM ELEMENTS
   ============================================================ */
let currentLang = localStorage.getItem('portfolio_lang') || 'es';
let currentTheme = localStorage.getItem('portfolio_theme') || 'dark';

const projectsGrid = document.getElementById('projects-grid');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalBody = document.getElementById('modal-body');
const modalIndex = document.getElementById('modal-index');
const modalClose = document.getElementById('modal-close');

const lightboxBackdrop = document.getElementById('lightbox-backdrop');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const themeLabel = document.getElementById('theme-label');
const langToggle = document.getElementById('lang-toggle');
const langLabel = document.getElementById('lang-label');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

/* ============================================================
   THEME & LANGUAGE
   ============================================================ */
function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('portfolio_theme', theme);
  themeIcon.textContent = theme === 'dark' ? '☀' : '☾';
  themeLabel.textContent = theme === 'dark' ? 'LIGHT' : 'DARK';
}

function applyTranslations() {
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang;
  localStorage.setItem('portfolio_lang', currentLang);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });
  langLabel.textContent = currentLang === 'es' ? 'ES / en' : 'es / EN';
  renderProjects();
}

/* ============================================================
   PROJECTS RENDERING
   ============================================================ */
function getStatusBadgeClass(statusType) {
  if (statusType === 'prod') return 'status-prod';
  if (statusType === 'cancelled') return 'status-cancelled';
  return 'status-dev';
}

function renderProjects() {
  const t = I18N[currentLang];
  projectsGrid.innerHTML = PROJECTS.map((p, idx) => {
    const badgeClass = getStatusBadgeClass(p.statusType);
    const cardClasses = ['project-card'];
    if (p.featured) cardClasses.push('featured');
    if (p.span2) cardClasses.push('span-2');
    const tagsHtml = p.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
    const hasImages = p.images && p.images.length > 0;
    const thumbHtml = hasImages ? `
      <div class="project-thumb">
        <img src="${p.images[0]}" alt="${p.title}" loading="lazy" />
        ${p.images.length > 1 ? `<span class="project-thumb-count">${p.images.length} IMG</span>` : ''}
      </div>
    ` : '';

    const asideHtml = p.featured ? `
      <div class="featured-aside">
        <div class="featured-aside-title">${t['modal.highlights']}</div>
        <ul>
          ${p.highlights[currentLang].map(h => `<li>▸ ${h}</li>`).join('')}
        </ul>
      </div>
    ` : '';

    return `
      <article class="${cardClasses.join(' ')}" data-idx="${idx}" tabindex="0" role="button" aria-label="${p.title}">
        <div>
          <div class="project-top">
            <span class="project-num">[${p.num}]</span>
            <span class="status-badge ${badgeClass}">${p.status[currentLang]}</span>
          </div>
          ${thumbHtml}
          <h3 class="project-title">${p.title}</h3>
          <p class="project-desc">${p.desc[currentLang]}</p>
          <div class="tag-list">${tagsHtml}</div>
          <div class="project-footer">
            <span class="project-role">${p.role[currentLang]}</span>
            <button class="btn btn-outline btn-sm" type="button" data-open-modal="${idx}">
              ${t['projects.inspect']} →
            </button>
          </div>
        </div>
        ${asideHtml}
      </article>
    `;
  }).join('');
}

/* ============================================================
   MODAL & LIGHTBOX
   ============================================================ */
function openModal(idx) {
  const p = PROJECTS[idx];
  if (!p) return;

  const t = I18N[currentLang];
  const badgeClass = getStatusBadgeClass(p.statusType);

  const galleryHtml = p.images && p.images.length > 0 ? `
    <div>
      <div class="modal-section-label">${t['modal.gallery']}</div>
      <div class="modal-gallery">
        ${p.images.map((src, i) => `
          <button type="button" class="modal-gallery-item" data-lightbox-src="${src}" data-lightbox-alt="${p.title} (${i + 1})">
            <img src="${src}" alt="${p.title} screenshot ${i + 1}" loading="lazy" />
          </button>
        `).join('')}
      </div>
    </div>
  ` : '';

  const contributorsHtml = p.contributors && p.contributors.length > 0 ? `
    <div>
      <div class="modal-section-label">${t['modal.contributors']}</div>
      <div class="modal-contributors">
        ${p.contributors.map(c => `
          <div class="contributor-chip">
            <div class="contributor-avatar">${c.initials}</div>
            <div>
              <div class="contributor-name">${c.name}</div>
              <div class="contributor-role">${typeof c.role === 'string' ? c.role : c.role[currentLang]}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  ` : '';

  const linksHtml = [
    p.web ? `<a href="${p.web}" target="_blank" rel="noopener" class="btn btn-accent">${t['modal.web']}</a>` : '',
    p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener" class="btn ${p.web ? 'btn-outline' : 'btn-accent'}">${t['modal.repo']}</a>` : ''
  ].filter(Boolean).join('');

  modalIndex.textContent = `[${p.num}] ${p.title.toUpperCase()}`;
  modalBody.innerHTML = `
    <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.5rem;">
      <h3 class="modal-title" id="modal-title">${p.title}</h3>
      <span class="status-badge ${badgeClass}">${p.status[currentLang]}</span>
    </div>
    <p style="color:var(--text-secondary); font-size:1rem;">${p.desc[currentLang]}</p>
    ${galleryHtml}
    <div>
      <div class="modal-section-label">${t['modal.role']}</div>
      <div class="mono" style="font-size:0.88rem; font-weight:600;">${p.role[currentLang]}</div>
    </div>
    <div>
      <div class="modal-section-label">${t['modal.arch']}</div>
      <p style="color:var(--text-secondary); font-size:0.94rem;">${p.arch[currentLang]}</p>
    </div>
    <div>
      <div class="modal-section-label">${t['modal.highlights']}</div>
      <ul class="modal-highlights">
        ${p.highlights[currentLang].map(h => `<li>${h}</li>`).join('')}
      </ul>
    </div>
    <div>
      <div class="modal-section-label">${t['modal.stack']}</div>
      <div class="tag-list" style="margin-bottom:0;">
        ${p.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
      </div>
    </div>
    ${contributorsHtml}
    ${linksHtml ? `<div class="modal-links-row">${linksHtml}</div>` : ''}
  `;

  modalBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => modalClose.focus(), 40);
}

function closeModal() {
  modalBackdrop.classList.remove('open');
  if (!lightboxBackdrop.classList.contains('open')) {
    document.body.style.overflow = '';
  }
}

function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt || '';
  lightboxBackdrop.classList.add('open');
  setTimeout(() => lightboxClose.focus(), 40);
}

function closeLightbox() {
  lightboxBackdrop.classList.remove('open');
  lightboxImg.src = '';
  if (!modalBackdrop.classList.contains('open')) {
    document.body.style.overflow = '';
  }
}

/* ============================================================
   EVENT LISTENERS
   ============================================================ */
projectsGrid.addEventListener('click', (e) => {
  const card = e.target.closest('.project-card');
  if (!card) return;
  openModal(Number(card.dataset.idx));
});

projectsGrid.addEventListener('keydown', (e) => {
  const card = e.target.closest('.project-card');
  if (!card) return;
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openModal(Number(card.dataset.idx));
  }
});

modalBody.addEventListener('click', (e) => {
  const galleryItem = e.target.closest('[data-lightbox-src]');
  if (galleryItem) {
    openLightbox(galleryItem.dataset.lightboxSrc, galleryItem.dataset.lightboxAlt);
  }
});

themeToggle.addEventListener('click', () => {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

langToggle.addEventListener('click', () => {
  currentLang = currentLang === 'es' ? 'en' : 'es';
  applyTranslations();
});

hamburger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxBackdrop.addEventListener('click', (e) => {
  if (e.target === lightboxBackdrop) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (lightboxBackdrop.classList.contains('open')) {
      closeLightbox();
    } else if (modalBackdrop.classList.contains('open')) {
      closeModal();
    }
  }
});

// Active nav link highlight on scroll
function updateActiveNav() {
  const sections = ['proyectos', 'sobre-mi', 'en-curso', 'stack', 'contacto'];
  const offset = 140;
  let activeId = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY + offset >= el.offsetTop) {
      activeId = id;
    }
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${activeId}`);
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

// Initial render
applyTheme(currentTheme);
applyTranslations();
updateActiveNav();
