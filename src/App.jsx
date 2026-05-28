import { useState, useEffect, useRef } from 'react';
import { 
  Droplet, 
  Wind, 
  Layers, 
  Compass, 
  Activity, 
  Cpu, 
  ChevronRight, 
  ArrowUpRight, 
  MapPin, 
  Calendar, 
  Maximize2, 
  X, 
  CheckCircle2, 
  Phone, 
  Mail, 
  Map, 
  ArrowRight,
  Shield,
  Leaf,
  MessageCircle,
  ChevronLeft,
  Moon,
  Sun
} from 'lucide-react';

// --- DATOS DEL PORTAFOLIO ---
const PROJECTS = [
  {
    id: 'aquatic-ring',
    title: 'The Aquatic Ring',
    location: 'Singapur',
    year: '2025',
    category: 'Infraestructura Urbana',
    tag: 'urban',
    image: '/galeria/arquitectura hidraulica urbana.jpg',
    blueprint: '/galeria/arquitectura hidraulica urbana 2.webp',
    metrics: { efficiency: '94%', reuse: '800k L/día', energy: '-30%' },
    description: 'Un sistema circular de canales flotantes y paisajismo hidrodinámico que actúa como el corazón de refrigeración pasiva del distrito financiero, purificando las aguas pluviales de manera simbiótica.',
    longDescription: 'The Aquatic Ring redefine el espacio público metropolitano. Diseñado como un anillo cerrado de purificación urbana, la infraestructura utiliza una secuencia de humedales artificiales bio-mórficos y cascadas de aireación para filtrar hasta un millón de litros de agua pluvial al día. Su diseño arquitectónico canaliza las brisas urbanas sobre las superficies húmedas creando microclimas refrescantes que reducen la temperatura de la isla de calor hasta en 4.2°C.',
    techSpecs: [
      'Filtración biológica activa multietapa',
      'Integración de energía fotovoltaica flotante bifacial',
      'Micro-turbinas hidráulicas para iluminación pública autosuficiente',
      'Sensores IoT para medición de pureza de agua en tiempo real'
    ]
  },
  {
    id: 'thalassa-villas',
    title: 'Thalassa Luxury Residences',
    location: 'Mykonos, Grecia',
    year: '2024',
    category: 'Paisajismo Acuático',
    tag: 'landscapes',
    image: '/servicios/piscinasnaturales.avif',
    blueprint: '/seccion nosotros/imagenseccionnosotros2.jpg',
    metrics: { efficiency: '100%', reuse: '120k L/día', energy: '-45%' },
    description: 'Estructuras residenciales integradas orgánicamente con piscinas naturales de circuito cerrado, tratadas completamente por humedales biológicos de grava y flora autóctona.',
    longDescription: 'Ubicado en el árido paisaje de Mykonos, Thalassa representa la cúspide de la integración residencial con el agua de mar desalinizada de forma pasiva. El proyecto despliega piscinas de borde infinito que funcionan como reguladores de calor y filtros naturales, eliminando por completo el uso de cloro. Toda el agua gris es reciclada in situ mediante raíces de juncos y cañas, irrigando el paisajismo endémico de las colinas adyacentes.',
    techSpecs: [
      'Circulación pasiva de bajo consumo con bombas solares',
      'Desalinización térmica solar de baja temperatura integrada',
      'Humedales modulares verticales empotrados en piedra caliza',
      'Control de flujo digital centralizado'
    ]
  },
  {
    id: 'hydropolis-park',
    title: 'Parque Esponja Hydropolis',
    location: 'Copenhague, Dinamarca',
    year: '2025',
    category: 'Ingeniería Hidráulica',
    tag: 'hydraulic',
    image: '/galeria/ing hidraulica.jpg',
    blueprint: '/galeria/arquitectura hidraulica urbana.jpg',
    metrics: { efficiency: '98%', reuse: '2.4M L/día', energy: '-20%' },
    description: 'Infraestructura de mitigación de inundaciones de última generación reconvertida en un parque público interactivo con arquitectura que responde dinámicamente al nivel del agua.',
    longDescription: 'Hydropolis responde a las mareas de tormenta de Copenhague. En lugar de levantar barreras rígidas de hormigón, se diseñó una cuenca de inundación dinámica y escalonada. Cuando ocurren lluvias torrenciales, el parque canaliza los excesos hacia lagunas de retención subterráneas que previenen el colapso del alcantarillado municipal. En periodos secos, estas mismas lagunas nutren un ecosistema interactivo de fuentes y canales recreativos.',
    techSpecs: [
      'Comuertas hidráulicas automatizadas basadas en predicciones climáticas de IA',
      'Pavimento poroso monolítico de alta resistencia',
      'Sistemas de retención de carga pesada integrados bajo áreas deportivas',
      'Arquitectura de puentes flotantes inteligentes autoajustables'
    ]
  },
  {
    id: 'oceanus-barrier',
    title: 'Barrera Costera Oceanus',
    location: 'Róterdam, Países Bajos',
    year: '2026',
    category: 'Infraestructura Costera',
    tag: 'coastal',
    image: '/galeria/costero2.jpg',
    blueprint: '/galeria/costero.jpg',
    metrics: { efficiency: '95%', reuse: 'N/A', energy: '+15% (Gen)' },
    description: 'Estructura biomimética de protección marina que utiliza dinámicas de oleaje para generar energía limpia a la vez que restaura el arrecife ecológico local.',
    longDescription: 'La Barrera Oceanus representa una nueva era para la defensa costera. Co-diseñada con biólogos marinos, la estructura posee canales geométricos que disipan la energía destructiva del oleaje imitando las formaciones de coral natural. El flujo de agua es redirigido hacia cámaras internas equipadas con turbinas de columna de agua oscilante (OWC), convirtiendo la marea en energía limpia integrada directamente al tendido eléctrico de la costa.',
    techSpecs: [
      'Hormigón ecológico neutro en carbono activador de biodiversidad',
      'Generadores piezoeléctricos marinos de respuesta sensible',
      'Cámaras de amortiguación de resonancia armónica',
      'Monitoreo acústico submarino para protección de cetáceos'
    ]
  },
  {
    id: 'helix-irrigation',
    title: 'Riego Inteligente Helix',
    location: 'Mendoza, Argentina',
    year: '2024',
    category: 'Sistemas de Circulación',
    tag: 'circ',
    image: '/galeria/riego inteligente.jpeg',
    blueprint: '/galeria/ing hidraulica.jpeg',
    metrics: { efficiency: '99%', reuse: '500k L/día', energy: '-60%' },
    description: 'Sistema micro-hidráulico de distribución de agua agrícola con precisión de mililitro, impulsado por algoritmos predictivos y gravedad pasiva.',
    longDescription: 'En los viñedos de Mendoza, diseñamos un sistema de hidroarquitectura agrícola que minimiza por completo las pérdidas por evaporación. Utilizando canales escultóricos con geometría de vórtex helicoidal, el agua se oxigena de forma natural sin requerir químicos pesados ni maquinaria eléctrica de alta potencia. La distribución es gestionada por un cerebro de microcontroladores que cruza variables meteorológicas previas con la transpiración real del follaje.',
    techSpecs: [
      'Conductos de flujo basados en vórtices pasivos de Schauberger',
      'Válvulas termo-mecánicas autónomas operadas por temperatura',
      'Sensores piezométricos inalámbricos autoalimentados',
      'Bucle cerrado de evaporación zero'
    ]
  },
  {
    id: 'aurora-zen',
    title: 'Pabellón Aurora Zen',
    location: 'Kioto, Japón',
    year: '2023',
    category: 'Diseño Arquitectónico',
    tag: 'landscapes',
    image: '/seccion nosotros/imagenseccionnosotros3.jpg',
    blueprint: '/seccion nosotros/imagenseccionnosotros1.png',
    metrics: { efficiency: '97%', reuse: '50k L/día', energy: '-80%' },
    description: 'Un espacio de contemplación y meditación donde el sonido y la vibración del agua están afinados acústicamente con la estructura de madera flotante.',
    longDescription: 'El Pabellón Aurora Zen es un experimento sónico-arquitectónico. Utilizando los principios tradicionales de los jardines japoneses y combinándolos con la ingeniería acústica moderna, el goteo y deslizamiento del agua por los paneles de roca pizarra y madera de cedro quemado (shou sugi ban) resuena en frecuencias Alfa idóneas para la relajación profunda del cerebro humano.',
    techSpecs: [
      'Afinamiento acústico de conductos con resonancia Helmholtz',
      'Vidrios de ultra-claridad hidrofóbicos que impiden marcas de cal',
      'Cascadas laminares sin turbulencia controladas digitalmente',
      'Materiales acústicos absorbentes de espectro selectivo'
    ]
  }
];

// --- SECCIONES DE MENÚ ---
const NAVIGATION = [
  { name: 'Inicio', href: '#inicio' },
  { name: 'Nosotros', href: '#nosotros' },
  { name: 'Servicios', href: '#servicios' },
  { name: 'Portafolio', href: '#portafolio' },
  { name: 'Metodología', href: '#metodologia' },
  { name: 'Ecosistema', href: '#ecosistema' },
  { name: 'Contacto', href: '#contacto' }
];

// --- IMÁGENES CARRUSEL NOSOTROS ---
const NOSOTROS_SLIDES = [
  {
    src: '/seccion nosotros/imagenseccionnosotros1.png',
    caption: 'Monitoreo térmico tridimensional y simulación de flujos laminares por computadora.'
  },
  {
    src: '/seccion nosotros/imagenseccionnosotros2.jpg',
    caption: 'Diseño paramétrico de sistemas de circulación pasiva de alta eficiencia.'
  },
  {
    src: '/seccion nosotros/imagenseccionnosotros3.jpg',
    caption: 'Ingeniería hidráulica integrada con arquitectura bioclimática de vanguardia.'
  },
  {
    src: '/galeria/ing hidraulica.jpg',
    caption: 'Coordinación técnica especializada en proyectos de infraestructura global.'
  }
];

// --- DETALLES POPUP SERVICIOS ---
const SERVICES_DETAIL = [
  {
    id: 'hidraulica',
    title: 'Ingeniería Hidráulica',
    icon: 'layers',
    image: '/servicios/Ingenieriahidraulica.jpeg',
    color: 'cyan',
    fullDescription: 'Nuestro equipo de ingenieros hidráulicos combina modelado CFD avanzado con cálculo paramétrico para diseñar redes de transporte de agua de máxima eficiencia. Reducimos el rozamiento interno hasta en un 70%, eliminamos la turbulencia no deseada y optimizamos la presurización pasiva por gravedad, reduciendo drásticamente el consumo energético de cualquier sistema hídrico.',
    highlights: [
      'Modelado CFD 2D y 3D con Ansys/SolidWorks',
      'Optimización energética paramétrica multicritério',
      'Cálculo de redes de presurización pasiva',
      'Auditoría de sistemas hidráulicos existentes',
      'Certificación de eficiencia hidrodinámica'
    ]
  },
  {
    id: 'piscinas',
    title: 'Piscinas Naturales & Lagos',
    icon: 'leaf',
    image: '/servicios/piscinasnaturales.avif',
    color: 'teal',
    fullDescription: 'Diseñamos biotopos acuáticos de alto refinamiento estético que prescinden completamente de tratamientos químicos agresivos. Nuestras piscinas naturales utilizan zonas de regeneración plantadas con macrófitas seleccionadas que filtran y purifican el agua de forma continua, creando ecosistemas equilibrados de mantenimiento mínimo con una calidad de agua superior a la tratada con cloro.',
    highlights: [
      'Filtración por macrófitas y microfitas seleccionadas',
      'Autolimpieza orgánica regenerativa certificada',
      'Diseño de zonas de baño y regeneración integradas',
      'Circulación pasiva de bajo consumo con bombas solares',
      'Plan de mantenimiento biológico anual incluido'
    ]
  },
  {
    id: 'urbana',
    title: 'Hidroarquitectura Urbana',
    icon: 'compass',
    image: '/servicios/Hidroarquitecturaurbana.jpg',
    color: 'emerald',
    fullDescription: 'Creamos instalaciones hídricas urbanas que trascienden lo funcional para convertirse en hitos arquitectónicos. Fuentes interactivas con efectos laminares de precisión milimétrica, canales termorreguladores integrados en fachadas y esculturas de agua que enfrían activamente los microclimas urbanos, reduciendo el efecto isla de calor y mejorando la habitabilidad de los distritos.',
    highlights: [
      'Estructuras de refrigeración adiabática certificadas',
      'Efectos laminares aerodinámicos de precisión',
      'Integración en fachadas ventiladas e interiores',
      'Diseño lumínico nocturno integrado al agua',
      'Simulación de impacto microclimático urbano'
    ]
  },
  {
    id: 'circulacion',
    title: 'Sistemas de Circulación Pasiva',
    icon: 'activity',
    image: '/servicios/pasivahidrica.png',
    color: 'cyan',
    fullDescription: 'Implementamos sistemas de transporte de fluidos que operan principalmente por gravedad y geometría helicoidal interna, inspirados en los vórtices naturales de Schauberger. Estos sistemas eliminan la dependencia de motores eléctricos convencionales, reducen el consumo de bombeo hasta un 70% y aumentan la vida útil de las infraestructuras al minimizar la fricción y la cavitación.',
    highlights: [
      'Geometría helicoidal interna de flujo continuo (vórtex)',
      'Reducción de consumo de bombeo hasta un 70%',
      'Válvulas termo-mecánicas autónomas por temperatura',
      'Sensores piezométricos inalámbricos autoalimentados',
      'Bucle cerrado de evaporación zero'
    ]
  },
  {
    id: 'costera',
    title: 'Infraestructura Costera Resiliente',
    icon: 'shield',
    image: '/servicios/infraestructuracostera.jpeg',
    color: 'teal',
    fullDescription: 'Diseñamos estructuras de protección marina que trabajan en armonía con el ecosistema costero, no en su contra. Nuestros malecones biomiméticos disipan la energía destructiva del oleaje imitando formaciones de coral, mientras generan energía limpia mediante turbinas OWC integradas. El hormigón ecológico utilizado actúa como sustrato activo para la colonización de arrecifes artificiales.',
    highlights: [
      'Atenuación de energía de marea por turbulencia controlada',
      'Hormigón inerte no degradable en agua de mar salada',
      'Generación energética mediante turbinas OWC',
      'Hormigón activador de biodiversidad marina',
      'Monitoreo acústico submarino para protección de cetáceos'
    ]
  },
  {
    id: 'iot',
    title: 'Automatización & IoT Hídrico',
    icon: 'zap',
    image: '/servicios/automatizacionIOT.jpg',
    color: 'emerald',
    fullDescription: 'Integramos cerebros digitales en cada instalación hídrica que diseñamos. Redes de sensores inalámbricos autoalimentados monitorean en tiempo real la calidad del agua, los caudales y las presiones, enviando datos a paneles de control en la nube accesibles desde cualquier dispositivo. Los algoritmos de IA predicen fallos antes de que ocurran y optimizan automáticamente el rendimiento del sistema.',
    highlights: [
      'Monitoreo automatizado con actuadores neumáticos',
      'Algoritmos predictivos climatológicos con IA',
      'Panel de control cloud accesible desde móvil',
      'Análisis de pureza de agua en tiempo real',
      'Mantenimiento predictivo con alertas automáticas'
    ]
  }
];

const METHODOLOGY_PHASES = [
  {
    phase: '01',
    title: 'Análisis Paramétrico y Clima',
    description: 'Estudio exhaustivo de asoleamiento, vientos urbanos e hidrología local para determinar el potencial bioclimático pasivo.',
    techDetails: [
      'Simulación térmica multianual de isla de calor',
      'Modelado de sombras y radiación solar acumulada',
      'Caracterización químico-física del agua pluvial local'
    ]
  },
  {
    phase: '02',
    title: 'Modelado CFD y Simulación de Fluidos',
    description: 'Pruebas virtuales de flujo laminar, rozamiento y refrigeración por evaporación convectiva en túneles de viento digitales.',
    techDetails: [
      'Modelado paramétrico de canales con SolidWorks/Ansys',
      'Optimización de rozamiento hidráulico de conductos',
      'Cálculo de tasas de refrigeración por evaporación pasiva'
    ]
  },
  {
    phase: '03',
    title: 'Integración Ecológica & Fitodepuración',
    description: 'Selección botánica de macrófitas y capas de sustrato de grava para filtración natural sin aditivos químicos.',
    techDetails: [
      'Fitodepuración especializada por tipo de contaminante',
      'Cálculo de lechos filtrantes de desgasificación natural',
      'Equilibrio ecológico de circuito cerrado'
    ]
  },
  {
    phase: '04',
    title: 'Monitoreo Digital & Control IoT',
    description: 'Instalación de sensores inalámbricos conectados a la nube para monitorizar caudales, presiones y pureza en tiempo real.',
    techDetails: [
      'Sensores piezométricos autoalimentados',
      'Algoritmos de mantenimiento predictivo mediante IA',
      'Panel de control de flujo digital integrado'
    ]
  }
];

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('all');
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [activeMethodologyPhase, setActiveMethodologyPhase] = useState('01');
  const [introVisible, setIntroVisible] = useState(true);
  const [introPhase, setIntroPhase] = useState('enter'); // 'enter' | 'hold' | 'exit'
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [selectedService, setSelectedService] = useState(null);
  const [heroVideoIndex, setHeroVideoIndex] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    const stored = window.localStorage.getItem('theme');
    if (stored) return stored === 'dark';
    return false; // Por defecto modo claro (el modo oscuro es opcional)
  });
  const heroVideoRefs = useRef([]);
  
  // Estado de telemetría dinámica para el Ecosistema
  const [telemetry, setTelemetry] = useState({
    waterRecycled: 1280450,
    temperatureReduction: 3.8,
    systemIntegrity: 99.8,
    activeSensors: 42
  });

  // Estado para el formulario de contacto
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '', projectType: 'Urban' });
  
  useEffect(() => {
    // Configurar tipografías
    const linkFont = document.createElement('link');
    linkFont.href = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap';
    linkFont.rel = 'stylesheet';
    document.head.appendChild(linkFont);

    // Cinematic intro sequence
    const t1 = setTimeout(() => setIntroPhase('hold'), 600);
    const t2 = setTimeout(() => setIntroPhase('exit'), 2400);
    const t3 = setTimeout(() => setIntroVisible(false), 3200);

    // Scroll nav
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);

    // Telemetría
    const interval = setInterval(() => {
      setTelemetry(prev => ({
        ...prev,
        waterRecycled: prev.waterRecycled + Math.floor(Math.random() * 5) + 1,
        temperatureReduction: (3.8 + (Math.random() * 0.4 - 0.2)).toFixed(1),
        systemIntegrity: (99.8 + (Math.random() * 0.08 - 0.04)).toFixed(2)
      }));
    }, 3000);

    // Carrusel autoplay
    const carouselInterval = setInterval(() => {
      setCarouselIndex(prev => (prev + 1) % NOSOTROS_SLIDES.length);
    }, 3800);

    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3);
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
      clearInterval(carouselInterval);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    window.localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '', projectType: 'Urban' });
    }, 8000);
  };

  const filteredProjects = filter === 'all' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.tag === filter);

  const WPP_NUMBER = '5491100000000'; // Reemplaza con el número real
  const WPP_MSG = encodeURIComponent('Hola, me interesa saber más sobre los servicios de HYDROA. ¿Podrían contactarme?');
  const wppLink = `https://wa.me/${WPP_NUMBER}?text=${WPP_MSG}`;

  return (
    <div className={`min-h-screen text-neutral-900 selection:bg-cyan-100 selection:text-cyan-900 transition-colors duration-500 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-stone-50'}`} style={{ fontFamily: 'Inter, sans-serif' }}>

      <button
        onClick={() => setIsDarkMode((prev) => !prev)}
        aria-label={isDarkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
        className="fixed top-24 right-6 z-[1200] w-11 h-11 rounded-full border border-white/70 bg-white/80 dark:bg-slate-900/85 dark:border-slate-700/80 shadow-lg backdrop-blur-md flex items-center justify-center text-cyan-700 dark:text-cyan-300 hover:scale-105 transition-all duration-300"
      >
        {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </button>

      {/* ── CINEMATIC INTRO ── */}
      {introVisible && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            background: 'linear-gradient(135deg, #ecfeff 0%, #cffafe 38%, #99f6e4 72%, #ecfeff 100%)',
            transition: 'opacity 0.8s cubic-bezier(0.4,0,0.2,1), transform 0.8s cubic-bezier(0.4,0,0.2,1)',
            opacity: introPhase === 'exit' ? 0 : 1,
            transform: introPhase === 'exit' ? 'scale(1.04)' : 'scale(1)',
            pointerEvents: introPhase === 'exit' ? 'none' : 'all',
          }}
        >
          {/* Radial glow */}
          <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(6,182,212,0.16) 0%, transparent 70%)', pointerEvents:'none' }} />
          {/* Grid overlay */}
          <div style={{ position:'absolute', inset:0, backgroundImage:'linear-gradient(rgba(6,182,212,0.08) 1px,transparent 1px),linear-gradient(90deg,rgba(20,184,166,0.08) 1px,transparent 1px)', backgroundSize:'48px 48px', pointerEvents:'none' }} />

          <div style={{
            display:'flex', flexDirection:'column', alignItems:'center', gap:'24px',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
            opacity: introPhase === 'enter' ? 0 : 1,
            transform: introPhase === 'enter' ? 'translateY(18px)' : 'translateY(0)',
          }}>
            {/* Logo icon */}
            <img
              src="/Logo,favicon.png"
              alt="HYDROA logo"
              style={{
                width: 98,
                height: 98,
                objectFit: 'contain',
                filter: 'drop-shadow(0 10px 24px rgba(6,182,212,0.22))',
              }}
            />

            {/* Brand name */}
            <div style={{ textAlign:'center' }}>
              <div style={{
                fontSize: 52,
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 300,
                letterSpacing: '0.28em',
                background: 'linear-gradient(90deg, #22d3ee 0%, #2dd4bf 50%, #34d399 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>HYDROA</div>
              <div style={{
                fontSize: 10,
                letterSpacing: '0.45em',
                color: 'rgba(8,145,178,0.65)',
                fontFamily: 'monospace',
                textTransform: 'uppercase',
                marginTop: 6,
              }}>Hydroarchitecture Studio</div>
            </div>

            {/* Gradient line */}
            <div style={{
              width: 120,
              height: 1.5,
              background: 'linear-gradient(90deg, transparent, #22d3ee, #2dd4bf, transparent)',
              borderRadius: 9999,
              opacity: 0.85,
            }} />
          </div>

          {/* Copyright overlay in cinematic reveal */}
          <div style={{
            position: 'absolute',
            bottom: '24px',
            fontSize: '10px',
            letterSpacing: '0.15em',
            color: 'rgba(8,145,178,0.6)',
            fontFamily: "'Inter', sans-serif",
            textTransform: 'uppercase',
            textAlign: 'center',
            transition: 'opacity 0.7s ease',
            opacity: introPhase === 'enter' ? 0 : 0.85,
          }}>
            &copy; Desarrollado por BroadcastWeb
          </div>
        </div>
      )}

      {/* ── FLOATING WHATSAPP BUTTON ── */}
      <a
        href={wppLink}
        target="_blank"
        rel="noopener noreferrer"
        id="wpp-float-btn"
        style={{
          position:'fixed', bottom:28, right:24, zIndex:1000,
          display:'flex', alignItems:'center', gap:10,
          padding:'12px 20px',
          borderRadius:9999,
          background:'linear-gradient(135deg,#22d3ee 0%,#2dd4bf 60%,#34d399 100%)',
          boxShadow:'0 8px 28px rgba(6,182,212,0.35), 0 2px 8px rgba(0,0,0,0.1)',
          textDecoration:'none',
          color:'#fff',
          fontFamily:"'Inter',sans-serif",
          fontSize:11,
          fontWeight:600,
          letterSpacing:'0.08em',
          textTransform:'uppercase',
          transition:'transform 0.2s ease, box-shadow 0.2s ease',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform='scale(1.06)'; e.currentTarget.style.boxShadow='0 12px 36px rgba(6,182,212,0.45)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform='scale(1)'; e.currentTarget.style.boxShadow='0 8px 28px rgba(6,182,212,0.35), 0 2px 8px rgba(0,0,0,0.1)'; }}
      >
        <MessageCircle style={{ width:18, height:18, flexShrink:0 }} />
        <span>Consúltenos</span>
      </a>

      {/* ── SERVICE DETAIL POPUP ── */}
      {selectedService && (
        <div
          style={{ position:'fixed', inset:0, zIndex:800, display:'flex', alignItems:'center', justifyContent:'center', padding:'1rem' }}
          onClick={() => setSelectedService(null)}
        >
          <div style={{ position:'absolute', inset:0, background:'rgba(14,26,43,0.55)', backdropFilter:'blur(8px)' }} />
          <div
            onClick={e => e.stopPropagation()}
            style={{
              position:'relative', zIndex:1,
              width:'100%', maxWidth:560,
              background:'rgba(255,255,255,0.92)',
              backdropFilter:'blur(32px) saturate(200%)',
              border:'1px solid rgba(255,255,255,0.95)',
              borderRadius:28,
              boxShadow:'0 24px 64px rgba(6,182,212,0.15), 0 4px 16px rgba(0,0,0,0.08)',
              padding:'2rem',
              maxHeight:'90vh',
              overflowY:'auto',
            }}
          >
            {/* Close */}
            <button onClick={() => setSelectedService(null)} style={{ position:'absolute', top:16, right:16, background:'rgba(0,0,0,0.06)', border:'none', borderRadius:9999, width:32, height:32, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}>
              <X style={{ width:16, height:16, color:'#374151' }} />
            </button>

            {/* Tag */}
            <span style={{ fontSize:9, fontFamily:'monospace', letterSpacing:'0.25em', textTransform:'uppercase', color:'#0891b2', display:'block', marginBottom:8 }}>Detalle del Servicio</span>
            <h3 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:26, fontWeight:300, color:'#0a0a0a', marginBottom:16, lineHeight:1.3 }}>{selectedService.title}</h3>

            <div style={{ marginBottom:16, borderRadius:18, overflow:'hidden', border:'1px solid rgba(255,255,255,0.95)', boxShadow:'0 10px 24px rgba(6,182,212,0.12)' }}>
              <img
                src={selectedService.image}
                alt={selectedService.title}
                style={{ width:'100%', height:180, objectFit:'cover', display:'block' }}
                loading="lazy"
              />
            </div>

            <p style={{ fontSize:13, color:'#4b5563', lineHeight:1.75, marginBottom:20 }}>{selectedService.fullDescription}</p>

            {/* Highlights */}
            <div style={{ marginBottom:24 }}>
              <span style={{ fontSize:9, fontFamily:'monospace', letterSpacing:'0.2em', textTransform:'uppercase', color:'#9ca3af', fontWeight:600, display:'block', marginBottom:10 }}>Capacidades Clave</span>
              <ul style={{ listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column', gap:8 }}>
                {selectedService.highlights.map((h, i) => (
                  <li key={i} style={{ display:'flex', alignItems:'flex-start', gap:10, fontSize:12, color:'#374151' }}>
                    <CheckCircle2 style={{ width:15, height:15, color:'#0891b2', flexShrink:0, marginTop:1 }} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Divider */}
            <div style={{ height:1, background:'linear-gradient(90deg,transparent,rgba(6,182,212,0.2),transparent)', marginBottom:20 }} />

            <p style={{ fontSize:11, color:'#6b7280', marginBottom:16, textAlign:'center' }}>¿Te interesa este servicio? Contáctanos directamente por WhatsApp.</p>

            <a
              href={`https://wa.me/${WPP_NUMBER}?text=${encodeURIComponent('Hola, me interesa el servicio de ' + selectedService.title + '. ¿Podrían darme más información?')}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display:'flex', alignItems:'center', justifyContent:'center', gap:10,
                width:'100%', padding:'14px 0',
                borderRadius:14,
                background:'linear-gradient(135deg,#22d3ee 0%,#2dd4bf 60%,#34d399 100%)',
                color:'#fff', fontWeight:600,
                fontSize:12, letterSpacing:'0.08em',
                textTransform:'uppercase', textDecoration:'none',
                boxShadow:'0 6px 20px rgba(6,182,212,0.3)',
                transition:'box-shadow 0.2s',
              }}
            >
              <MessageCircle style={{ width:18, height:18 }} />
              <span>Contactar por WhatsApp</span>
            </a>
          </div>
        </div>
      )}
      
      {/* HEADER DE NAVEGACIÓN PREMIUM */}
      <header className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${scrolled ? 'liquid-glass border-b border-white/60 py-3 shadow-md backdrop-blur-xl' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <img
              src="/Logo,favicon.png"
              alt="HYDROA logo"
              className="w-12 h-12 object-contain group-hover:scale-105 transition-transform duration-500"
            />
            <div>
              <span className="text-lg tracking-[0.25em] font-semibold text-neutral-950 font-['Space_Grotesk']">HYDROA</span>
              <span className="block text-[8px] tracking-[0.4em] text-neutral-500 uppercase font-mono">Hydroarchitecture</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            {NAVIGATION.map((item) => (
              <a 
                key={item.name} 
                href={item.href}
                className="text-xs uppercase tracking-widest text-neutral-600 hover:text-cyan-600 transition-colors duration-300 font-medium relative py-1 group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-cyan-500 to-emerald-500 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <a 
              href="#contacto" 
              className="hidden sm:inline-flex items-center space-x-2 px-5 py-2.5 rounded-full border border-white bg-white/60 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_4px_12px_rgba(6,182,212,0.05)] hover:border-cyan-500/20 hover:bg-white hover:shadow-[0_4px_20px_rgba(34,211,238,0.12)] text-xs uppercase tracking-wider text-neutral-800 transition-all duration-300 backdrop-blur-sm"
            >
              <span>Consulta Técnica</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-cyan-600" />
            </a>
          </div>
        </div>
      </header>

      {/* 1. HERO SECTION */}
      <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">

        {/* VIDEO BACKGROUND — autoplay + transición suave entre videos */}
        <div style={{ position:'absolute', inset:0, zIndex:0, background:'#0f172a' }}>
          {['/videos/videohero1.mp4', '/videos/videohero2.mp4'].map((videoSrc, idx) => (
            <video
              key={videoSrc}
              ref={(el) => { heroVideoRefs.current[idx] = el; }}
              autoPlay={idx === 0}
              muted
              playsInline
              preload="auto"
              onEnded={() => {
                if (heroVideoIndex !== idx) return;
                const nextIndex = (idx + 1) % 2;
                const nextVideo = heroVideoRefs.current[nextIndex];
                if (nextVideo) {
                  nextVideo.currentTime = 0;
                  const playPromise = nextVideo.play();
                  if (playPromise?.catch) playPromise.catch(() => {});
                }
                setHeroVideoIndex(nextIndex);
              }}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${heroVideoIndex === idx ? 'opacity-100' : 'opacity-0'}`}
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
          ))}
        </div>
        {/* Overlay gradiente sobre el video */}
        <div style={{ position:'absolute', inset:0, zIndex:1, background:'linear-gradient(135deg, rgba(2,6,23,0.84) 0%, rgba(6,182,212,0.20) 48%, rgba(3,23,38,0.78) 100%)' }} />
        {/* Grilla sutil */}
        <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" style={{zIndex:2}}></div>
        {/* Fallback gradiente (visible si no hay video) */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-900/80 via-slate-900 to-teal-900/80 -z-10" />

        <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full" style={{zIndex:3}}>
          <div className="lg:col-span-8 space-y-8 text-left">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border backdrop-blur-md" style={{background:'rgba(255,255,255,0.12)',borderColor:'rgba(255,255,255,0.25)'}}>
              <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></span>
              <span className="text-[10px] tracking-widest uppercase font-mono font-bold" style={{color:'rgba(165,243,252,0.9)'}}>Estudio Tecnológico de Vanguardia</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-[1.15] font-['Space_Grotesk']" style={{color:'#fff'}}>
              Diseñamos infraestructura donde el <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 font-normal">agua y la arquitectura</span> convergen.
            </h1>

            <p className="max-w-xl text-sm sm:text-base leading-relaxed font-light" style={{color:'rgba(186,230,253,0.85)'}}>
              Elevamos la ingeniería hidráulica e infraestructura sustentable al nivel del arte arquitectónico contemporáneo. Creamos hábitats ecológicos, sistemas de circulación pasiva y paisajismo hidrodinámico premium.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
              <a 
                href="#portafolio" 
                className="group relative px-8 py-4 rounded-xl text-white font-medium text-xs uppercase tracking-widest text-center overflow-hidden transition-all duration-300"
                style={{background:'linear-gradient(135deg,#22d3ee,#2dd4bf)',boxShadow:'0 8px 28px rgba(6,182,212,0.4)'}}
              >
                <span className="relative z-10 flex items-center justify-center space-x-2 font-bold">
                  <span>Explorar Proyectos</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </span>
              </a>

              <a 
                href="#nosotros" 
                className="px-8 py-4 rounded-xl font-medium text-xs uppercase tracking-widest text-center transition-all duration-300"
                style={{border:'1.5px solid rgba(255,255,255,0.3)',background:'rgba(255,255,255,0.08)',color:'rgba(255,255,255,0.9)',backdropFilter:'blur(8px)'}}
              >
                Nuestra Filosofía
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 hidden lg:block">
            {/* Widget Futurista en Hero con efecto Liquid Glass */}
            <div className="p-6 rounded-3xl liquid-glass space-y-6 relative overflow-hidden group hover:shadow-[0_12px_40px_rgba(6,182,212,0.12)] transition-all duration-500">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl"></div>
              
              <div className="flex items-center justify-between border-b border-white/60 pb-4">
                <span className="text-xs uppercase tracking-widest text-neutral-500 font-mono">Módulos Activos</span>
                <Activity className="w-4 h-4 text-cyan-600 animate-pulse" />
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded-xl bg-white border border-white/80 text-cyan-600 shadow-sm">
                    <Droplet className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-medium text-neutral-900 block">Hidro-Eficiencia Integral</span>
                    <span className="text-[10px] text-neutral-500 block">Optimización pasiva de caudales</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded-xl bg-white border border-white/80 text-teal-600 shadow-sm">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-medium text-neutral-900 block">Sustentabilidad Autocatalítica</span>
                    <span className="text-[10px] text-neutral-500 block">Purificación con vegetación simbiótica</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded-xl bg-white border border-white/80 text-emerald-600 shadow-sm">
                    <Wind className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-medium text-neutral-900 block">Termorregulación Pasiva</span>
                    <span className="text-[10px] text-neutral-500 block">Reducción del calor por convección</span>
                  </div>
                </div>
              </div>

              <div className="bg-white/80 border border-white p-4 rounded-2xl shadow-sm">
                <div className="flex justify-between items-center text-[10px] text-neutral-500 mb-1.5 font-mono">
                  <span>EFICIENCIA DE FLUJO</span>
                  <span className="text-cyan-600 font-bold">98.2%</span>
                </div>
                <div className="w-full h-1.5 bg-neutral-200/50 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-cyan-500 to-teal-400 rounded-full" style={{ width: '98.2%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>


      </section>

      {/* 2. SOBRE NOSOTROS */}
      <section id="nosotros" className="py-24 relative overflow-hidden bg-cyan-50/45 border-t border-cyan-100/40">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-emerald-100/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Columna Izquierda: Información Institucional */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <span className="text-xs font-mono uppercase tracking-[0.3em] text-cyan-600 block">Sobre Nosotros</span>
                <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-neutral-950 font-['Space_Grotesk']">
                  Lideramos la revolución de la <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-teal-600">Arquitectura Hídrica</span>.
                </h2>
              </div>

              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed font-light">
                Nacimos de la convergencia entre la ingeniería hidráulica de precisión y la audacia estética de la arquitectura contemporánea. No consideramos al agua como un elemento decorativo adicional, sino como la infraestructura fundacional de la construcción del futuro.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl liquid-glass hover:shadow-[0_8px_24px_rgba(6,182,212,0.08)] transition-all duration-300">
                  <div className="text-cyan-600 mb-3">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h3 className="text-xs uppercase tracking-wider text-neutral-900 font-semibold mb-2">Filosofía de Resiliencia</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Diseñamos pensando en los desafíos climáticos del siglo XXI. Desarrollamos infraestructuras capaces de mitigar tormentas e inundaciones mediante sistemas biológicos pasivos y adaptativos.
                  </p>
                </div>

                <div className="p-5 rounded-2xl liquid-glass hover:shadow-[0_8px_24px_rgba(6,182,212,0.08)] transition-all duration-300">
                  <div className="text-emerald-600 mb-3">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <h3 className="text-xs uppercase tracking-wider text-neutral-900 font-semibold mb-2">Tecnología de Fluido Inteligente</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Modelamos cada flujo acuático de forma paramétrica y digital. Optimizamos la termodinámica, la gravedad y la biodecantación para reducir el consumo energético a cero.
                  </p>
                </div>
              </div>
            </div>

            {/* Columna Derecha: Carrusel + Estadísticas */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative rounded-3xl overflow-hidden border border-white/80 aspect-[4/3] shadow-md bg-white">
                {/* Slides */}
                {NOSOTROS_SLIDES.map((slide, idx) => (
                  <div
                    key={idx}
                    className="absolute inset-0 transition-opacity duration-1000"
                    style={{opacity: idx === carouselIndex ? 1 : 0}}
                  >
                    <div className="absolute inset-0 bg-neutral-950/5 z-10" />
                    <img
                      src={slide.src}
                      alt={`Slide ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-4 left-4 right-4 z-20 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-white/90 shadow-lg">
                      <span className="text-[10px] uppercase tracking-wider text-cyan-600 font-mono block mb-1">Tecnología en Detalle</span>
                      <p className="text-xs text-neutral-700">{slide.caption}</p>
                    </div>
                  </div>
                ))}
                {/* Controls */}
                <button onClick={() => setCarouselIndex(p => (p - 1 + NOSOTROS_SLIDES.length) % NOSOTROS_SLIDES.length)} className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-white/80 backdrop-blur flex items-center justify-center shadow hover:bg-white transition">
                  <ChevronLeft className="w-4 h-4 text-neutral-700" />
                </button>
                <button onClick={() => setCarouselIndex(p => (p + 1) % NOSOTROS_SLIDES.length)} className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-white/80 backdrop-blur flex items-center justify-center shadow hover:bg-white transition">
                  <ChevronRight className="w-4 h-4 text-neutral-700" />
                </button>
                {/* Dots */}
                <div className="absolute bottom-16 right-4 z-30 flex gap-1.5">
                  {NOSOTROS_SLIDES.map((_, i) => (
                    <button key={i} onClick={() => setCarouselIndex(i)} className="w-1.5 h-1.5 rounded-full transition-all duration-300" style={{background: i === carouselIndex ? '#0891b2' : 'rgba(255,255,255,0.6)'}} />
                  ))}
                </div>
              </div>

              {/* Estadísticas */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-4 rounded-2xl liquid-glass shadow-sm">
                  <div className="text-2xl sm:text-3xl font-light text-neutral-950 font-['Space_Grotesk'] tracking-tight flex justify-center items-center">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-teal-600 font-bold">+120</span>
                  </div>
                  <span className="text-[9px] uppercase tracking-widest text-neutral-500 block mt-1 font-mono">Proyectos</span>
                </div>

                <div className="p-4 rounded-2xl liquid-glass shadow-sm">
                  <div className="text-2xl sm:text-3xl font-light text-neutral-950 font-['Space_Grotesk'] tracking-tight flex justify-center items-center">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-600 font-bold">+15</span>
                  </div>
                  <span className="text-[9px] uppercase tracking-widest text-neutral-500 block mt-1 font-mono">Años de Exp</span>
                </div>

                <div className="p-4 rounded-2xl liquid-glass shadow-sm">
                  <div className="text-2xl sm:text-3xl font-light text-neutral-950 font-['Space_Grotesk'] tracking-tight flex justify-center items-center">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-emerald-600 font-bold">+40</span>
                  </div>
                  <span className="text-[9px] uppercase tracking-widest text-neutral-500 block mt-1 font-mono">Socios Glob</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. SERVICIOS */}
      <section id="servicios" className="py-24 relative bg-white border-t border-neutral-100">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-100/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-cyan-600 block">Capacidades</span>
            <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-neutral-950 font-['Space_Grotesk']">
              Ingeniería y Diseño de Alto Nivel
            </h2>
            <p className="text-neutral-600 text-sm font-light">
              Desarrollamos soluciones integrales de hidroarquitectura para proyectos gubernamentales, residenciales premium y corporativos comprometidos con la sustentabilidad activa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Servicio 1 */}
            <div className="p-8 rounded-3xl liquid-glass hover:shadow-[0_12px_32px_rgba(6,182,212,0.1)] transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-0 bg-cyan-500 group-hover:h-full transition-all duration-500"></div>
              <div className="w-16 h-16 rounded-2xl bg-white border border-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm overflow-hidden">
                <img
                  src="/servicios/Ingenieriahidraulica.jpeg"
                  alt="Ingeniería Hidráulica"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="text-lg font-medium text-neutral-900 mb-3 font-['Space_Grotesk']">Ingeniería Hidráulica</h3>
              <p className="text-xs text-neutral-600 leading-relaxed mb-4">
                Modelado dinámico de fluidos por computadora, cálculo de redes complejas de transporte y presurización pasiva. Reducción drástica de rozamiento y turbulencia interna.
              </p>
              <ul className="space-y-2 text-[10px] text-neutral-600 font-mono mb-6">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
                  <span>Modelado CFD bidimensional y tridimensional</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
                  <span>Optimización energética paramétrica</span>
                </li>
              </ul>
              <button onClick={() => setSelectedService(SERVICES_DETAIL[0])} className="inline-flex items-center space-x-2 text-xs text-cyan-600 font-medium hover:text-cyan-500 transition-colors">
                <span>Saber más</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Servicio 2 */}
            <div className="p-8 rounded-3xl liquid-glass hover:shadow-[0_12px_32px_rgba(6,182,212,0.1)] transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-0 bg-teal-500 group-hover:h-full transition-all duration-500"></div>
              <div className="w-16 h-16 rounded-2xl bg-white border border-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm overflow-hidden">
                <img
                  src="/servicios/piscinasnaturales.avif"
                  alt="Piscinas Naturales y Lagos"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="text-lg font-medium text-neutral-900 mb-3 font-['Space_Grotesk']">Piscinas Naturales & Lagos</h3>
              <p className="text-xs text-neutral-600 leading-relaxed mb-4">
                Diseño de biotipos acuáticos estéticamente refinados con filtración y purificación 100% natural libre de aditivos químicos nocivos, creando agua perfectamente pura.
              </p>
              <ul className="space-y-2 text-[10px] text-neutral-600 font-mono mb-6">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
                  <span>Filtración por macrófitas y microfitas</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
                  <span>Autolimpieza orgánica regenerativa</span>
                </li>
              </ul>
              <button onClick={() => setSelectedService(SERVICES_DETAIL[1])} className="inline-flex items-center space-x-2 text-xs text-teal-600 font-medium hover:text-teal-500 transition-colors">
                <span>Saber más</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Servicio 3 */}
            <div className="p-8 rounded-3xl liquid-glass hover:shadow-[0_12px_32px_rgba(6,182,212,0.1)] transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-0 bg-emerald-500 group-hover:h-full transition-all duration-500"></div>
              <div className="w-16 h-16 rounded-2xl bg-white border border-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm overflow-hidden">
                <img
                  src="/servicios/Hidroarquitecturaurbana.jpg"
                  alt="Hidroarquitectura Urbana"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="text-lg font-medium text-neutral-900 mb-3 font-['Space_Grotesk']">Hidroarquitectura Urbana</h3>
              <p className="text-xs text-neutral-600 leading-relaxed mb-4">
                Creación de fuentes interactivas, canales termorreguladores integrados a fachadas y esculturas hídricas de alta precisión geométrica para corporativos modernos.
              </p>
              <ul className="space-y-2 text-[10px] text-neutral-600 font-mono mb-6">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  <span>Estructuras de refrigeración adiabática</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  <span>Efectos laminares aerodinámicos</span>
                </li>
              </ul>
              <button onClick={() => setSelectedService(SERVICES_DETAIL[2])} className="inline-flex items-center space-x-2 text-xs text-emerald-600 font-medium hover:text-emerald-500 transition-colors">
                <span>Saber más</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Servicio 4 */}
            <div className="p-8 rounded-3xl liquid-glass hover:shadow-[0_12px_32px_rgba(6,182,212,0.1)] transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-0 bg-cyan-500 group-hover:h-full transition-all duration-500"></div>
              <div className="w-16 h-16 rounded-2xl bg-white border border-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm overflow-hidden">
                <img
                  src="/servicios/pasivahidrica.png"
                  alt="Sistemas de Circulación Pasiva"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="text-lg font-medium text-neutral-900 mb-3 font-['Space_Grotesk']">Sistemas de Circulación Pasiva</h3>
              <p className="text-xs text-neutral-600 leading-relaxed mb-4">
                Implementación de dinámicas por gravedad extrema y conductos vórtex que desplazan el líquido sin depender de motores eléctricos invasivos de alta potencia de consumo.
              </p>
              <ul className="space-y-2 text-[10px] text-neutral-600 font-mono mb-6">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
                  <span>Geometría helicoidal interna de flujo continuo</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
                  <span>Reducción de consumo de bombeo hasta un 70%</span>
                </li>
              </ul>
              <button onClick={() => setSelectedService(SERVICES_DETAIL[3])} className="inline-flex items-center space-x-2 text-xs text-cyan-600 font-medium hover:text-cyan-500 transition-colors">
                <span>Saber más</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Servicio 5 */}
            <div className="p-8 rounded-3xl liquid-glass hover:shadow-[0_12px_32px_rgba(6,182,212,0.1)] transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-0 bg-teal-500 group-hover:h-full transition-all duration-500"></div>
              <div className="w-16 h-16 rounded-2xl bg-white border border-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm overflow-hidden">
                <img
                  src="/servicios/infraestructuracostera.jpeg"
                  alt="Infraestructura Costera Resiliente"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="text-lg font-medium text-neutral-900 mb-3 font-['Space_Grotesk']">Infraestructura Costera Resiliente</h3>
              <p className="text-xs text-neutral-600 leading-relaxed mb-4">
                Protección costera avanzada mediante malecones disipadores ecológicos y muelles flotantes que actúan en armonía con la marea sin alterar los ecosistemas.
              </p>
              <ul className="space-y-2 text-[10px] text-neutral-600 font-mono mb-6">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                  <span>Atenuación de energía de marea por turbulencia</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                  <span>Hormigón inerte no degradable en agua de mar</span>
                </li>
              </ul>
              <button onClick={() => setSelectedService(SERVICES_DETAIL[4])} className="inline-flex items-center space-x-2 text-xs text-teal-600 font-medium hover:text-teal-500 transition-colors">
                <span>Saber más</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Servicio 6 */}
            <div className="p-8 rounded-3xl liquid-glass hover:shadow-[0_12px_32px_rgba(6,182,212,0.1)] transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-0 bg-emerald-500 group-hover:h-full transition-all duration-500"></div>
              <div className="w-16 h-16 rounded-2xl bg-white border border-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm overflow-hidden">
                <img
                  src="/servicios/automatizacionIOT.jpg"
                  alt="Automatización e IoT Hídrico"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="text-lg font-medium text-neutral-900 mb-3 font-['Space_Grotesk']">Automatización & IoT Hídrico</h3>
              <p className="text-xs text-neutral-600 leading-relaxed mb-4">
                Sistemas inteligentes con sensores en tiempo real para optimización de riego, análisis instantáneo de Pureza de Agua y control remoto de presiones vía Cloud.
              </p>
              <ul className="space-y-2 text-[10px] text-neutral-600 font-mono mb-6">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  <span>Monitoreo automatizado con actuadores neumáticos</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  <span>Algoritmos predictivos climatológicos</span>
                </li>
              </ul>
              <button onClick={() => setSelectedService(SERVICES_DETAIL[5])} className="inline-flex items-center space-x-2 text-xs text-emerald-600 font-medium hover:text-emerald-500 transition-colors">
                <span>Saber más</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 4. PORTAFOLIO DE PROYECTOS (CON FILTRO INTERACTIVO Y DETALLE DE PÁGINA INDIVIDUAL SIMULADA) */}
      <section id="portafolio" className="py-24 relative bg-gradient-to-b from-cyan-50/25 via-white to-cyan-50/15 border-t border-cyan-100/30">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="space-y-4 max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-cyan-600 block">Galería</span>
              <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-neutral-950 font-['Space_Grotesk']">
                Obras Hito en el Mundo
              </h2>
              <p className="text-neutral-600 text-sm font-light">
                Selección de nuestras infraestructuras más emblemáticas. Cada proyecto fusiona la elegancia estética con los límites superiores de la física de fluidos.
              </p>
            </div>

            {/* Filtros en estilo liquid-glass */}
            <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white/50 border border-white/60 shadow-sm backdrop-blur-md">
              {[
                { label: 'Todos', value: 'all' },
                { label: 'Urbano', value: 'urban' },
                { label: 'Ing. Hidráulica', value: 'hydraulic' },
                { label: 'Paisajes', value: 'landscapes' },
                { label: 'Costero', value: 'coastal' },
                { label: 'Sistemas', value: 'circ' }
              ].map((tab) => (
                <button
                  key={tab.value}
                  onClick={() => {
                    setFilter(tab.value);
                    setActiveTab(tab.value);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs tracking-wider uppercase transition-all duration-300 border ${activeTab === tab.value ? 'bg-white border-white text-cyan-600 font-semibold shadow-md' : 'border-transparent text-neutral-600 hover:text-neutral-950 hover:bg-white/40'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Grid de Proyectos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div 
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer rounded-3xl overflow-hidden liquid-glass hover:shadow-[0_12px_40px_rgba(6,182,212,0.12)] transition-all duration-500 flex flex-col justify-between"
              >
                <div className="relative aspect-[16/10] overflow-hidden m-2 rounded-2xl">
                  <div className="absolute inset-0 bg-neutral-950/5 z-10 group-hover:bg-neutral-950/0 transition-colors duration-500"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <span className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-white text-[10px] tracking-widest text-neutral-700 font-mono shadow-sm">
                    {project.category}
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-neutral-500 font-mono tracking-wider flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-cyan-600" />
                      <span>{project.location}</span>
                    </span>
                    <span className="text-[11px] text-neutral-500 font-mono tracking-wider">{project.year}</span>
                  </div>

                  <h3 className="text-xl font-light tracking-tight text-neutral-950 font-['Space_Grotesk'] group-hover:text-cyan-600 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-xs text-neutral-600 leading-relaxed line-clamp-2 font-light">
                    {project.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-white/80 text-xs">
                    <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-mono">Explorar Ficha</span>
                    <span className="p-2 rounded-full bg-white border border-white text-cyan-600 group-hover:bg-cyan-500 group-hover:text-white transition-all duration-300 shadow-sm">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* DETALLE INDIVIDUAL DE PROYECTO (MODAL/PÁGINA DENTRO DE LANDING) */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-neutral-900/30 backdrop-blur-md overflow-y-auto">
          <div className="relative max-w-5xl w-full bg-white/95 border border-white rounded-3xl overflow-hidden shadow-2xl my-auto transition-transform duration-300 backdrop-blur-xl">
            
            {/* Cabecera / Botón Cerrar */}
            <div className="absolute top-6 right-6 z-40">
              <button 
                onClick={() => setSelectedProject(null)}
                className="p-3 rounded-full bg-white/90 border border-white text-neutral-500 hover:text-neutral-900 transition-colors shadow-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Contenido */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              
              {/* Mitad Izquierda: Contenido Audiovisual */}
              <div className="lg:col-span-6 relative flex flex-col justify-between bg-stone-100/50">
                <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[350px] xl:h-[450px]">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-100/85 via-transparent to-transparent"></div>
                </div>

                {/* Vista Plano / Blueprint Técnico */}
                <div className="p-6 space-y-4">
                  <div className="flex items-center space-x-2">
                    <Activity className="w-4 h-4 text-cyan-600" />
                    <span className="text-[10px] tracking-widest uppercase text-neutral-500 font-mono">Esquema Técnico de Circulación</span>
                  </div>
                  <div className="rounded-2xl overflow-hidden border border-white relative aspect-[16/9] bg-white shadow-inner">
                    <img 
                      src={selectedProject.blueprint} 
                      alt="Blueprint" 
                      className="w-full h-full object-cover opacity-60 mix-blend-multiply"
                    />
                    <div className="absolute inset-0 bg-cyan-100/10 mix-blend-color"></div>
                    <div className="absolute bottom-3 left-3 px-2 py-1 bg-white/90 rounded border border-neutral-200 text-[8px] font-mono tracking-wider text-cyan-600 shadow-sm">
                      CÓDIGO DE FLUJO: ARCH-H2O-{selectedProject.year}
                    </div>
                  </div>
                </div>
              </div>

              {/* Mitad Derecha: Información Técnica y Especificaciones */}
              <div className="lg:col-span-6 p-8 sm:p-12 space-y-8 max-h-[90vh] lg:max-h-[600px] xl:max-h-[750px] overflow-y-auto">
                <div className="space-y-4">
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-600 block">{selectedProject.category}</span>
                  <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-950 font-['Space_Grotesk']">
                    {selectedProject.title}
                  </h2>
                  <div className="flex flex-wrap gap-4 text-xs font-mono text-neutral-500 pt-1">
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4 text-cyan-600" />
                      <span>{selectedProject.location}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4 text-teal-600" />
                      <span>Año: {selectedProject.year}</span>
                    </span>
                  </div>
                </div>

                {/* Métricas de Sustentabilidad */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 bg-white/80 rounded-2xl border border-white shadow-sm text-center">
                    <span className="block text-[8px] tracking-widest text-neutral-500 font-mono uppercase">EFICIENCIA</span>
                    <span className="block text-sm sm:text-base font-semibold text-cyan-600 mt-1 font-['Space_Grotesk']">{selectedProject.metrics.efficiency}</span>
                  </div>
                  <div className="p-3 bg-white/80 rounded-2xl border border-white shadow-sm text-center">
                    <span className="block text-[8px] tracking-widest text-neutral-500 font-mono uppercase">REUTILIZACIÓN</span>
                    <span className="block text-sm sm:text-base font-semibold text-teal-600 mt-1 font-['Space_Grotesk']">{selectedProject.metrics.reuse}</span>
                  </div>
                  <div className="p-3 bg-white/80 rounded-2xl border border-white shadow-sm text-center">
                    <span className="block text-[8px] tracking-widest text-neutral-500 font-mono uppercase">AHORRO ENER.</span>
                    <span className="block text-sm sm:text-base font-semibold text-emerald-600 mt-1 font-['Space_Grotesk']">{selectedProject.metrics.energy}</span>
                  </div>
                </div>

                {/* Concepto de Diseño */}
                <div className="space-y-3">
                  <h4 className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold font-mono">Concepto de Diseño</h4>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-light">{selectedProject.longDescription}</p>
                </div>

                {/* Especificaciones Técnicas */}
                <div className="space-y-4">
                  <h4 className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold font-mono">Ficha de Ingeniería</h4>
                  <ul className="space-y-2 text-xs text-neutral-600 font-light">
                    {selectedProject.techSpecs.map((spec, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Botones de Acción */}
                <div className="flex space-x-4 pt-4 border-t border-neutral-100">
                  <a 
                    href="#contacto" 
                    onClick={() => setSelectedProject(null)}
                    className="flex-1 py-3 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-medium text-xs uppercase tracking-widest text-center shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    Solicitar Info
                  </a>
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="py-3 px-6 rounded-xl border border-neutral-200 text-neutral-600 hover:text-neutral-950 font-medium text-xs uppercase tracking-widest text-center transition-colors"
                  >
                    Cerrar
                  </button>
                </div>

              </div>

            </div>
          </div>
        </div>
      )}

      {/* 5. METODOLOGÍA SECTION */}
      <section id="metodologia" className="py-24 relative overflow-hidden bg-white border-t border-neutral-100">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-teal-50/30 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Columna Izquierda: Introducción y Selección */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <span className="text-xs font-mono uppercase tracking-[0.3em] text-cyan-600 block">Proceso Científico</span>
                <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-neutral-950 font-['Space_Grotesk']">
                  Nuestra Metodología
                </h2>
                <p className="text-neutral-600 text-sm font-light leading-relaxed">
                  De la termodinámica computacional al modelado paramétrico. Nuestro proceso une el rigor de la ingeniería hidráulica con la intuición formal de la arquitectura premium.
                </p>
              </div>

              {/* Botones Interactivos de Fases */}
              <div className="space-y-3">
                {METHODOLOGY_PHASES.map((p) => (
                  <button
                    key={p.phase}
                    onClick={() => setActiveMethodologyPhase(p.phase)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center space-x-4 ${activeMethodologyPhase === p.phase ? 'bg-cyan-500/5 border-cyan-500/20 shadow-sm' : 'bg-transparent border-transparent hover:bg-neutral-50'}`}
                  >
                    <span className={`text-sm font-mono font-bold ${activeMethodologyPhase === p.phase ? 'text-cyan-600' : 'text-neutral-400'}`}>{p.phase}</span>
                    <span className={`text-xs uppercase tracking-wider font-medium ${activeMethodologyPhase === p.phase ? 'text-neutral-950 font-bold' : 'text-neutral-600'}`}>{p.title}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Columna Derecha: Video del proceso */}
            <div className="lg:col-span-7">
              {METHODOLOGY_PHASES.map((p) => {
                if (p.phase !== activeMethodologyPhase) return null;
                return (
                  <div key={p.phase} className="p-8 sm:p-12 rounded-3xl liquid-glass space-y-8 relative overflow-hidden transition-all duration-500 animate-float">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-tr from-cyan-500/5 to-teal-500/5 rounded-full blur-3xl"></div>
                    
                    <div className="flex items-center justify-between border-b border-white/60 pb-6">
                      <span className="text-xs uppercase tracking-widest text-neutral-400 font-mono">Fase Operativa</span>
                      <span className="text-4xl font-light text-cyan-600 font-['Space_Grotesk']">{p.phase}</span>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-xl sm:text-2xl font-light text-neutral-950 font-['Space_Grotesk']">{p.title}</h3>
                    </div>

                    <div className="space-y-4 pt-2">
                      <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold font-mono block">Video de Metodología</span>
                      <div className="rounded-2xl overflow-hidden border border-white/80 bg-neutral-900/95 shadow-[0_12px_28px_rgba(15,23,42,0.22)]">
                        <video
                          controls
                          playsInline
                          preload="metadata"
                          className="w-full aspect-video object-cover"
                          poster="/seccion nosotros/imagenseccionnosotros1.png"
                        >
                          <source src="/videos/metodologia.mp4" type="video/mp4" />
                        </video>
                      </div>
                      <p className="text-[11px] text-neutral-500 font-light">
                        Placeholder: reemplazaremos este video cuando me compartas el archivo final.
                      </p>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* 6. ECOSISTEMA SECTION (DASHBOARD DINÁMICO IOT SIMULADO) */}
      <section id="ecosistema" className="py-24 relative overflow-hidden bg-cyan-50/45 border-t border-cyan-100/40">
        <div className="absolute top-0 left-10 w-96 h-96 bg-cyan-200/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-cyan-600 block">Red Conectada</span>
            <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-neutral-950 font-['Space_Grotesk']">
              Ecosistema Hídrico Conectado
            </h2>
            <p className="text-neutral-600 text-sm font-light">
              Nuestras obras operan como organismos vivos autónomos. Integramos telemetría IoT en tiempo real para optimizar la purificación, la desalinización pasiva y el control térmico.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Panel Izquierdo: Métricas en Vivo IoT */}
            <div className="lg:col-span-5 p-8 rounded-3xl bg-white border border-neutral-100 shadow-sm flex flex-col justify-between space-y-8">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-widest text-cyan-600 font-mono font-bold flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>Telemetría Global en Vivo</span>
                  </span>
                  <span className="text-[9px] uppercase tracking-widest text-neutral-400 font-mono">Frecuencia: 3s</span>
                </div>
                <h3 className="text-lg font-light text-neutral-950 font-['Space_Grotesk']">Panel de Monitoreo</h3>
              </div>

              {/* Grid de telemetría */}
              <div className="space-y-6 flex-1 justify-center flex flex-col">
                
                <div className="border-b border-neutral-100 pb-4">
                  <div className="flex justify-between items-center text-[10px] text-neutral-500 mb-1 font-mono">
                    <span>AGUA PURIFICADA RECIRCULADA</span>
                    <span className="text-cyan-600 font-bold">ACTIVO</span>
                  </div>
                  <div className="text-3xl font-light font-['Space_Grotesk'] text-neutral-950 tracking-tight">
                    {telemetry.waterRecycled.toLocaleString('es-ES')} <span className="text-sm font-mono text-neutral-500">L</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="block text-[9px] text-neutral-400 font-mono uppercase">RED. TEMPERATURA</span>
                    <span className="text-xl font-light font-['Space_Grotesk'] text-neutral-950">-{telemetry.temperatureReduction}°C</span>
                  </div>
                  <div>
                    <span className="block text-[9px] text-neutral-400 font-mono uppercase">INTEGRIDAD DE RED</span>
                    <span className="text-xl font-light font-['Space_Grotesk'] text-teal-600">{telemetry.systemIntegrity}%</span>
                  </div>
                </div>

                <div className="pt-2">
                  <div className="flex items-center justify-between text-[9px] text-neutral-400 font-mono mb-2">
                    <span>SENSORES EN LÍNEA</span>
                    <span>{telemetry.activeSensors} / 45</span>
                  </div>
                  <div className="w-full h-1 bg-neutral-100 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-500 rounded-full transition-all duration-500" style={{ width: '93%' }}></div>
                  </div>
                </div>

              </div>

              <div className="p-4 rounded-2xl bg-stone-50 border border-neutral-100/80 text-[10px] text-neutral-500 leading-relaxed font-light">
                Los datos se recopilan pasivamente de nuestras unidades en Singapur, Róterdam, Copenhague y Mykonos.
              </div>
            </div>

            {/* Panel Derecho: Diagrama / Explicación del Flujo Circular */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div className="p-6 rounded-3xl liquid-glass hover:shadow-[0_8px_24px_rgba(6,182,212,0.06)] transition-all duration-300 space-y-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-white text-cyan-600 flex items-center justify-center shadow-sm">
                  <Droplet className="w-5 h-5" />
                </div>
                <h4 className="text-sm uppercase tracking-wider text-neutral-900 font-semibold font-['Space_Grotesk']">1. Captación y Retención</h4>
                <p className="text-xs text-neutral-600 leading-relaxed font-light">
                  Captación de aguas pluviales y canalización mediante superficies permeables y humedales urbanos para reducir la carga de drenaje municipal.
                </p>
              </div>

              <div className="p-6 rounded-3xl liquid-glass hover:shadow-[0_8px_24px_rgba(6,182,212,0.06)] transition-all duration-300 space-y-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-white text-teal-600 flex items-center justify-center shadow-sm">
                  <Leaf className="w-5 h-5" />
                </div>
                <h4 className="text-sm uppercase tracking-wider text-neutral-900 font-semibold font-['Space_Grotesk']">2. Fitodepuración</h4>
                <p className="text-xs text-neutral-600 leading-relaxed font-light">
                  El agua captada circula a través de filtros biológicos de raíces y grava seleccionada, eliminando metales pesados y bacterias de manera natural.
                </p>
              </div>

              <div className="p-6 rounded-3xl liquid-glass hover:shadow-[0_8px_24px_rgba(6,182,212,0.06)] transition-all duration-300 space-y-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-white text-emerald-600 flex items-center justify-center shadow-sm">
                  <Wind className="w-5 h-5" />
                </div>
                <h4 className="text-sm uppercase tracking-wider text-neutral-900 font-semibold font-['Space_Grotesk']">3. Climatización Pasiva</h4>
                <p className="text-xs text-neutral-600 leading-relaxed font-light">
                  Flujos laminares abiertos sobre fachadas y distritos regulan de forma evaporativa el aire local, reduciendo el efecto isla de calor hasta en 4°C.
                </p>
              </div>

              <div className="p-6 rounded-3xl liquid-glass hover:shadow-[0_8px_24px_rgba(6,182,212,0.06)] transition-all duration-300 space-y-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-white text-cyan-600 flex items-center justify-center shadow-sm">
                  <ArrowRight className="w-5 h-5" />
                </div>
                <h4 className="text-sm uppercase tracking-wider text-neutral-900 font-semibold font-['Space_Grotesk']">4. Riego y Retorno</h4>
                <p className="text-xs text-neutral-600 leading-relaxed font-light">
                  El agua completamente purificada se utiliza para riego automatizado o es reintegrada en perfectas condiciones físico-químicas al acuífero o al océano.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 7. CONTACTO SECTION */}
      <section id="contacto" className="py-24 relative bg-white border-t border-neutral-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Columna Izquierda: Información de Contacto */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <span className="text-xs font-mono uppercase tracking-[0.3em] text-cyan-600 block">Contacto</span>
                <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-neutral-950 font-['Space_Grotesk']">
                  Diseñemos el futuro del agua.
                </h2>
                <p className="text-neutral-600 text-sm font-light leading-relaxed">
                  ¿Tiene en mente un proyecto de infraestructura sustentable, residencial premium o paisajismo acuático complejo? Póngase en contacto con nuestro equipo técnico especializado.
                </p>
              </div>

              <div className="space-y-6">
                
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-stone-50 border border-neutral-100 rounded-2xl text-cyan-600">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-widest text-neutral-400 font-mono font-bold">Correo de Ingeniería</span>
                    <a href="mailto:proyectos@hydroa.com" className="text-xs text-neutral-800 hover:text-cyan-600 transition-colors">proyectos@hydroa.com</a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-stone-50 border border-neutral-100 rounded-2xl text-cyan-600">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-widest text-neutral-400 font-mono font-bold">Oficina Central</span>
                    <a href="tel:+311028394" className="text-xs text-neutral-800 hover:text-cyan-600 transition-colors">+31 (0) 10 283 9400</a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-stone-50 border border-neutral-100 rounded-2xl text-cyan-600">
                    <Map className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-widest text-neutral-400 font-mono font-bold">Sedes Globales</span>
                    <span className="block text-xs text-neutral-800">Róterdam (Defensa Costera)</span>
                    <span className="block text-xs text-neutral-800">Singapur (Infraestructura Urbana)</span>
                  </div>
                </div>

              </div>

              <div className="p-6 rounded-2xl bg-cyan-50/40 border border-cyan-100/50 flex items-start space-x-3.5">
                <Shield className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="block text-[10px] font-mono font-bold uppercase text-neutral-900">Privacidad Asegurada</span>
                  <p className="text-[10px] text-neutral-500 leading-relaxed font-light">
                    Toda la información del proyecto y planos adjuntos son tratados de acuerdo a estrictos protocolos de confidencialidad industrial y GDPR.
                  </p>
                </div>
              </div>
            </div>

            {/* Columna Derecha: Formulario Premium */}
            <div className="lg:col-span-7">
              <div className="p-8 sm:p-10 rounded-3xl liquid-glass relative overflow-hidden shadow-sm">
                
                {formSubmitted ? (
                  <div className="py-12 space-y-6 text-center animate-fade-in">
                    <div className="w-16 h-16 rounded-full bg-teal-50 border border-teal-100 text-teal-600 flex items-center justify-center mx-auto shadow-sm animate-pulse-ring">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div className="space-y-2 max-w-md mx-auto">
                      <h4 className="text-xl font-light font-['Space_Grotesk'] text-neutral-950">¡Consulta Recibida!</h4>
                      <p className="text-xs text-neutral-600 leading-relaxed font-light">
                        Nuestros ingenieros y especialistas de flujos analizarán la viabilidad técnica de su propuesta. Nos pondremos en contacto con usted en un plazo máximo de 12 horas.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-[9px] uppercase tracking-widest text-neutral-400 font-mono font-bold">Nombre Completo</label>
                        <input 
                          type="text" 
                          required
                          value={formData.name}
                          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl border border-neutral-200/80 bg-white/50 text-xs focus:border-cyan-500 focus:outline-none focus:bg-white transition-all duration-300"
                          placeholder="p. ej. Arq. Sofía Rossi"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <label className="block text-[9px] uppercase tracking-widest text-neutral-400 font-mono font-bold">Correo Corporativo</label>
                        <input 
                          type="email" 
                          required
                          value={formData.email}
                          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl border border-neutral-200/80 bg-white/50 text-xs focus:border-cyan-500 focus:outline-none focus:bg-white transition-all duration-300"
                          placeholder="sofia.rossi@estudio.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-[9px] uppercase tracking-widest text-neutral-400 font-mono font-bold">Teléfono de Contacto</label>
                        <input 
                          type="tel" 
                          value={formData.phone}
                          onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl border border-neutral-200/80 bg-white/50 text-xs focus:border-cyan-500 focus:outline-none focus:bg-white transition-all duration-300"
                          placeholder="+34 600 000 000"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-[9px] uppercase tracking-widest text-neutral-400 font-mono font-bold">Tipología de Proyecto</label>
                        <select 
                          value={formData.projectType}
                          onChange={(e) => setFormData(prev => ({ ...prev, projectType: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl border border-neutral-200/80 bg-white/50 text-xs focus:border-cyan-500 focus:outline-none focus:bg-white transition-all duration-300 appearance-none"
                          style={{ backgroundImage: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none'%3E%3Cpath d='M7 9l3 3 3-3' stroke='%236b7280' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`, backgroundPosition: 'right 1rem center', backgroundSize: '1.25rem', backgroundRepeat: 'no-repeat' }}
                        >
                          <option value="Urban">Infraestructura Urbana</option>
                          <option value="Residential">Residencial Premium</option>
                          <option value="Landscapes">Paisajismo Acuático</option>
                          <option value="Coastal">Infraestructura Costera</option>
                          <option value="Circulation">Sistemas de Circulación</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[9px] uppercase tracking-widest text-neutral-400 font-mono font-bold">Descripción del Requerimiento</label>
                      <textarea 
                        rows="4"
                        required
                        value={formData.message}
                        onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200/80 bg-white/50 text-xs focus:border-cyan-500 focus:outline-none focus:bg-white transition-all duration-300 resize-none"
                        placeholder="Detalle brevemente las dimensiones de la cuenca, caudal estimado y objetivos del proyecto..."
                      />
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-medium text-xs uppercase tracking-widest text-center shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2"
                    >
                      <span>Enviar Consulta de Ingeniería</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                  </form>
                )}

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-neutral-950 text-neutral-400 py-16 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-white">
                <div className="w-8 h-8 flex items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900">
                  <img
                    src="/Logo,favicon.png"
                    alt="HYDROA logo"
                    className="w-5 h-5 object-contain"
                  />
                </div>
                <span className="text-md tracking-[0.25em] font-semibold font-['Space_Grotesk']">HYDROA</span>
              </div>
              <p className="text-xs text-neutral-500 leading-relaxed font-light">
                Estudio Tecnológico de Hidroarquitectura. Elevamos el flujo del agua al rango de la expresión arquitectónica y la sustentabilidad activa.
              </p>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-widest text-white font-mono font-bold mb-4">Secciones</h4>
              <ul className="space-y-2 text-xs">
                {NAVIGATION.map((item) => (
                  <li key={item.name}>
                    <a href={item.href} className="hover:text-cyan-500 transition-colors">{item.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-widest text-white font-mono font-bold mb-4">Especialidades</h4>
              <ul className="space-y-2 text-xs">
                <li><span className="text-neutral-400">Canales de Refrigeración Pasiva</span></li>
                <li><span className="text-neutral-400">Piscinas Naturales Autolimpiantes</span></li>
                <li><span className="text-neutral-400">Defensas Costeras Biomiméticas</span></li>
                <li><span className="text-neutral-400">Riego y Convección Paramétrica</span></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-widest text-white font-mono font-bold mb-4">Investigación</h4>
              <p className="text-xs text-neutral-500 leading-relaxed mb-4 font-light">
                Descargue nuestros últimos artículos de investigación en simulación CFD y biodecantación urbana.
              </p>
              <a href="#contacto" className="inline-flex items-center space-x-2 text-xs text-cyan-500 font-medium hover:text-cyan-400 transition-colors">
                <span>Solicitar Whitepaper</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

          <div className="border-t border-neutral-900 pt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] text-neutral-600 font-mono gap-4">
            <span>&copy; {new Date().getFullYear()} HYDROA Hydroarchitecture. Todos los derechos reservados.</span>
            <div className="flex flex-wrap justify-center sm:justify-end gap-x-4 gap-y-2">
              <span>&copy; Desarrollado por BroadcastWeb</span>
              <span>&bull;</span>
              <span>Construido con React & Tailwind CSS</span>
              <span>&bull;</span>
              <span>Ingeniería Ecológica Certificada</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
