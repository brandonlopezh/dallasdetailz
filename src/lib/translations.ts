// English/Spanish copy for the public homepage. Everything a visitor reads
// on "/" lives here so the language toggle (see LanguageProvider.tsx) only
// has to swap one object. Scope: the homepage only — /book
// and JSON-LD structured data stay English for now.

export type Lang = "en" | "es";

export const LANGUAGE_STORAGE_KEY = "dd-lang";

interface FaqItem {
  q: string;
  a: string;
}

export interface Translations {
  nav: { services: string; area: string };
  common: { bookNow: string };
  hero: {
    title: string;
    titleAccent: string;
    summary: string;
    seePricing: string;
    from: string;
    trust: string[];
    blogText: string;
    blogMore: string;
    blogLink: string;
    reelLabel: string;
    reelWatch: string;
    soundOn: string;
    soundOff: string;
  };
  services: {
    heading: string;
    startingAt: string;
    sizeHeading: string;
    newPricing: string;
    vehicle: string;
    disclaimer: string;
    swipeHint: string;
    bookThis: string;
    wantThis: string;
    bestDeal: string;
    included: string;
    close: string;
    smsBody: string;
    smsBodyFull: string;
    smsLabels: { exterior: string; interior: string; full: string };
  };
  instagram: { visit: string; followBody: string };
  area: { heading: string; description: string; cities: string[] };
  fundraiser: { heading: string; body: string };
  faq: { heading: string; items: FaqItem[] };
  finalCta: { heading: string };
  footer: { tagline: string; call: string; instagram: string; book: string };
  mobileBar: { callLabel: string; instagramTooltip: string; bookNowSmsBody: string };
  leaving: { title: string; subtitle: string; tapHere: string };
  languageToggle: { label: string };
  share: { label: string; copied: string; title: string; text: string };
}

export const TRANSLATIONS: Record<Lang, Translations> = {
  en: {
    nav: { services: "Services", area: "Area" },
    common: { bookNow: "Book Now" },
    hero: {
      title: "A Showroom Shine",
      titleAccent: "Right in your driveway",
      summary:
        "Providing exterior, interior, and full details across Duncanville, Dallas, and Cedar Hill.",
      seePricing: "See Pricing",
      from: "from",
      trust: ["We come to you", "Budget friendly", "Hablamos Español"],
      blogText: "We got published in a blog!",
      blogMore: "Read more about us",
      blogLink: "here",
      reelLabel: "Dallas Detailz reel showing a truck interior detail",
      reelWatch: "Watch on Instagram",
      soundOn: "Turn sound on",
      soundOff: "Mute",
    },
    services: {
      heading: "Service you can trust",
      startingAt: "Starting at",
      sizeHeading: "Price by vehicle size",
      newPricing: "New pricing",
      vehicle: "Vehicle",
      disclaimer:
        "Prices effective January 1, 2027. We accept cash only.",
      swipeHint: "Swipe to compare →",
      bookThis: "Book this",
      wantThis: "I want this service",
      bestDeal: "Best Value Deal",
      included: "What's included",
      close: "Close",
      smsBody: "Hello, I am interested in booking the {service} service! Let me know when there is availability.",
      smsBodyFull:
        "Hello, I am interested in your best deal, the {service} service! Let me know when there is availability.",
      smsLabels: { exterior: "Exterior", interior: "Interior", full: "Full Detail" },
    },
    instagram: {
      visit: "Visit →",
      followBody: "See our latest jobs and behind-the-scenes on Instagram.",
    },
    area: {
      heading: "Where we bring the shine ✨",
      description: "Based in Dallas, serving DFW and areas near 75249.",
      cities: ["Duncanville", "Cedar Hill", "DeSoto", "Grand Prairie", "Dallas", "Greater DFW"],
    },
    fundraiser: {
      heading: "We could use your help",
      body: "Our dad is facing surgery and a long recovery. Any support, big or small, means the world to us. Sharing the link helps too.",
    },
    faq: {
      heading: "Questions",
      items: [
        {
          q: "Do you really come to me?",
          a: "Yes, we're fully mobile. We bring everything to your home or office anywhere in DFW. Just tell us where to park.",
        },
        {
          q: "Do you need water and power access?",
          a: "Yes, this is required. We need an outdoor water spigot and a standard power outlet at the address to detail your vehicle. If you're not sure you have both, let us know before booking.",
        },
        {
          q: "How long does a detail take?",
          a: "Depends on the vehicle and package. An exterior on a mid-size truck runs about 75 minutes; a full detail on a large SUV can take 3-4 hours. Your exact time shows before you confirm.",
        },
        {
          q: "What if it rains?",
          a: "We watch the forecast and flag rain risk on your booking. If the weather won't cooperate, we'll reach out to reschedule. No charge, no hassle.",
        },
        {
          q: "How do I pay?",
          a: "We accept cash only. Your price depends on the package and vehicle size, and you see it before you send your request. No deposit required to book.",
        },
        {
          q: "What areas do you serve?",
          a: "Duncanville, Cedar Hill, DeSoto, Grand Prairie, Dallas, and the greater DFW metro, including areas near 75249.",
        },
        {
          q: "How fast do we reply?",
          a: "We're still in high school, so we'll ideally reply before 8 AM and after 4 PM. Please bear with us!",
        },
      ],
    },
    finalCta: { heading: "Ready for that\nnew-car feeling?" },
    footer: {
      tagline: "Mobile detailing DFW",
      call: "Call",
      instagram: "Instagram",
      book: "Book",
    },
    mobileBar: {
      callLabel: "Call Dallas Detailz",
      instagramTooltip: "Follow Dallas Detailz on Instagram",
      bookNowSmsBody: "Hello, I am interested in a service, what do you recommend?",
    },
    leaving: {
      title: "Taking you to Instagram…",
      subtitle: "Opening in a new tab",
      tapHere: "Tap here if it doesn't open",
    },
    languageToggle: { label: "Español" },
    share: {
      label: "Refer a friend",
      copied: "Link copied!",
      title: "Dallas Detailz",
      text: "Check out Dallas Detailz, mobile car detailing that comes to your driveway!",
    },
  },
  es: {
    nav: { services: "Servicios", area: "Zona" },
    common: { bookNow: "Reservar" },
    hero: {
      title: "Brillo de agencia",
      titleAccent: "En la entrada de tu casa",
      summary:
        "Ofrecemos limpieza exterior, interior y detallado completo en Duncanville, Dallas y Cedar Hill.",
      seePricing: "Ver precios",
      from: "desde",
      trust: ["Vamos a ti", "Precios accesibles", "Hablamos inglés y español"],
      blogText: "¡Nos publicaron en un blog!",
      blogMore: "Lee más sobre nosotros",
      blogLink: "aquí",
      reelLabel: "Reel de Dallas Detailz mostrando el detallado interior de una camioneta",
      reelWatch: "Ver en Instagram",
      soundOn: "Activar sonido",
      soundOff: "Silenciar",
    },
    services: {
      heading: "Servicio en el que puedes confiar",
      startingAt: "Desde",
      sizeHeading: "Precio según el tamaño del vehículo",
      newPricing: "Nuevos precios",
      vehicle: "Vehículo",
      disclaimer:
        "Precios vigentes desde el 1 de enero de 2027. Aceptamos solo efectivo.",
      swipeHint: "Desliza para comparar →",
      bookThis: "Reservar esto",
      wantThis: "Quiero este servicio",
      bestDeal: "Mejor oferta",
      included: "Qué incluye",
      close: "Cerrar",
      smsBody: "Hola, me interesa reservar el servicio de {service}. Avísame cuándo hay disponibilidad.",
      smsBodyFull:
        "Hola, me interesa su mejor oferta, el servicio de {service}. Avísame cuándo hay disponibilidad.",
      smsLabels: { exterior: "Exterior", interior: "Interior", full: "Detallado Completo" },
    },
    instagram: {
      visit: "Visitar →",
      followBody: "Mira nuestros trabajos más recientes y detrás de cámaras en Instagram.",
    },
    area: {
      heading: "Donde llevamos el brillo ✨",
      description: "Con base en Dallas, damos servicio en DFW y zonas cerca del 75249.",
      cities: ["Duncanville", "Cedar Hill", "DeSoto", "Grand Prairie", "Dallas", "DFW y alrededores"],
    },
    fundraiser: {
      heading: "Necesitamos tu ayuda",
      body: "Nuestro papá se enfrenta a una cirugía y una larga recuperación. Cualquier apoyo, grande o pequeño, significa muchísimo para nosotros. Compartir el enlace también ayuda.",
    },
    faq: {
      heading: "Preguntas",
      items: [
        {
          q: "¿De verdad vienen hasta donde estoy?",
          a: "Sí, somos totalmente móviles. Llevamos todo a tu casa u oficina en cualquier parte de DFW. Solo dinos dónde estacionarnos.",
        },
        {
          q: "¿Necesitan acceso a agua y electricidad?",
          a: "Sí, es necesario. Necesitamos una llave de agua exterior y un enchufe estándar en la dirección para detallar tu vehículo. Si no estás seguro de tener ambos, avísanos antes de reservar.",
        },
        {
          q: "¿Cuánto tiempo toma un detallado?",
          a: "Depende del vehículo y el paquete. Un exterior en una camioneta mediana toma unos 75 minutos; un detallado completo en una SUV grande puede tomar de 3 a 4 horas. Tu tiempo exacto se muestra antes de confirmar.",
        },
        {
          q: "¿Qué pasa si llueve?",
          a: "Estamos al pendiente del pronóstico y avisamos si hay riesgo de lluvia en tu reserva. Si el clima no coopera, te contactaremos para reprogramar. Sin cargo, sin complicaciones.",
        },
        {
          q: "¿Cómo pago?",
          a: "Aceptamos solo efectivo. El precio depende del paquete y del tamaño de tu vehículo, y lo ves antes de enviar tu solicitud. No se requiere depósito para reservar.",
        },
        {
          q: "¿Qué zonas cubren?",
          a: "Duncanville, Cedar Hill, DeSoto, Grand Prairie, Dallas y el área metropolitana de DFW, incluyendo zonas cerca del 75249.",
        },
        {
          q: "¿Qué tan rápido respondemos?",
          a: "Todavía estamos en la prepa (high school), así que lo ideal es responder antes de las 8 AM y después de las 4 PM. ¡Gracias por tu paciencia!",
        },
      ],
    },
    finalCta: { heading: "¿Listo para esa\nsensación de auto nuevo?" },
    footer: {
      tagline: "Detailing móvil en DFW",
      call: "Llamar",
      instagram: "Instagram",
      book: "Reservar",
    },
    mobileBar: {
      callLabel: "Llamar a Dallas Detailz",
      instagramTooltip: "Síguenos en Instagram",
      bookNowSmsBody: "Hola, me interesa un servicio, ¿qué me recomienda?",
    },
    leaving: {
      title: "Te llevamos a Instagram…",
      subtitle: "Se abre en una pestaña nueva",
      tapHere: "Toca aquí si no se abre",
    },
    languageToggle: { label: "English" },
    share: {
      label: "Recomienda a un amigo",
      copied: "¡Enlace copiado!",
      title: "Dallas Detailz",
      text: "¡Mira Dallas Detailz, detallado de autos a domicilio en tu entrada!",
    },
  },
};

// The 3 seed services (src/lib/catalog.ts FALLBACK_SERVICES / the Supabase
// seed migration) have fixed UUIDs, so their name/description translate via
// this lookup. A 4th+ service added later through /admin has no entry here
// and simply falls back to its DB-stored (English) name/description in
// Spanish mode until someone adds one.
export const SERVICE_TRANSLATIONS: Record<string, { name: string; description: string }> = {
  "11111111-1111-1111-1111-111111111111": {
    name: "Detallado Exterior",
    description:
      "Lavado a espuma, llantas y rines, remoción de insectos/alquitrán, ventanas impecables, secado a mano, brillo para llantas.",
  },
  "22222222-2222-2222-2222-222222222222": {
    name: "Detallado Interior",
    description:
      "Aspirado completo, limpieza de piel/plástico, limpieza de ventanas.",
  },
  "33333333-3333-3333-3333-333333333333": {
    name: "Detallado Completo",
    description:
      "Todo lo incluido en Exterior + Interior. Nuestro paquete más reservado para camionetas y SUVs.",
  },
};

// One-sentence pitch shown on a service card above "What's included". A
// service with no entry falls back to its description.
export const SERVICE_PITCH: Record<string, Record<Lang, string>> = {
  "11111111-1111-1111-1111-111111111111": {
    en: "A hand wash that lifts off road grime, bugs, and tar and leaves your paint turning heads.",
    es: "Un lavado a mano que quita la mugre del camino, insectos y alquitrán, y deja tu pintura luciendo increíble.",
  },
  "22222222-2222-2222-2222-222222222222": {
    en: "A deep clean for your cabin that makes every ride feel brand new again.",
    es: "Una limpieza profunda de tu cabina que hace que cada viaje se sienta como nuevo.",
  },
};

// Checklist shown in the expander on a service card. Same fixed UUIDs as
// SERVICE_TRANSLATIONS; a service with no entry simply has no expander.
export const SERVICE_DETAILS: Record<string, Record<Lang, string[]>> = {
  "11111111-1111-1111-1111-111111111111": {
    en: [
      "Foam wash",
      "Wheels & tires",
      "Bug/tar removal",
      "Spotless windows",
      "Hand dry",
      "Tire shine",
    ],
    es: [
      "Lavado a espuma",
      "Llantas y rines",
      "Remoción de insectos/alquitrán",
      "Ventanas impecables",
      "Secado a mano",
      "Brillo para llantas",
    ],
  },
  "22222222-2222-2222-2222-222222222222": {
    en: [
      "Vacuum interior",
      "Wipe down surfaces (leather/plastic)",
      "Remove light stains",
      "Clean door panels",
      "Dashboard cleaning",
      "Cup holders & center console",
      "Floor mats cleaned",
      "Window cleaning",
    ],
    es: [
      "Aspirado del interior",
      "Limpieza de superficies (piel/plástico)",
      "Eliminación de manchas leves",
      "Limpieza de paneles de las puertas",
      "Limpieza del tablero",
      "Portavasos y consola central",
      "Tapetes limpios",
      "Limpieza de ventanas",
    ],
  },
};

export const CATEGORY_ES: Record<string, string> = {
  exterior: "exterior",
  interior: "interior",
  full: "completo",
};
