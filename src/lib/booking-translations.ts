import type { Lang } from "./translations";
import type { VehicleTier } from "./types";

/** Sizes customers choose from; "xl" is only used by the operators. */
export type CustomerTier = Exclude<VehicleTier, "xl">;

// Copy for the booking form (BookingFlow + BookingModal). Kept apart from
// TRANSLATIONS because it isn't operator-editable from /admin/website.
export interface BookingText {
  modalTitle: string;
  close: string;
  stepsLabel: string;
  steps: [string, string, string, string, string];
  back: string;
  next: string;
  chooseService: string;
  priceNote: string;
  tbd: string;
  addressLabel: string;
  addressPlaceholder: string;
  requiredLabel: string;
  requiredBody: string;
  accessConfirm: string;
  vehicleHeading: string;
  vehicleSize: string;
  vehicleSizes: Record<CustomerTier, { label: string; hint: string }>;
  vehicleYear: string;
  vehicleMake: string;
  vehicleModel: string;
  vehicleYearPlaceholder: string;
  vehicleMakePlaceholder: string;
  vehicleModelPlaceholder: string;
  vehicle: string;
  requiredNote: string;
  consent: string;
  farNotice: string; // {miles} placeholder
  addressHint: string;
  addressChecking: string;
  addressVerified: string;
  addressNotFound: string;
  addressSuggestions: string;
  showTimes: string;
  refreshTimes: string;
  findingSlots: string;
  noSlots: string;
  yourInfo: string;
  fullName: string;
  mobile: string;
  email: string;
  optional: string;
  when: string;
  where: string;
  total: string;
  notSelected: string;
  notEntered: string;
  requestNote: string;
  sending: string;
  submit: string;
  genericError: string;
  networkError: string;
  thanks: string;
  confirmSoon: string;
  reference: string;
  done: string;
  dateLocale: string;
}

export const BOOKING_TEXT: Record<Lang, BookingText> = {
  en: {
    modalTitle: "Book a detail",
    close: "Close booking form",
    stepsLabel: "Booking steps",
    steps: ["Service", "Vehicle", "Where", "When", "Your info"],
    back: "Back",
    next: "Continue",
    chooseService: "Choose your service",
    priceNote: "Your vehicle's size sets the final price, shown on the next step. Prices effective January 1, 2027. We accept cash only.",
    tbd: "TBD",
    addressLabel: "Service address",
    addressPlaceholder: "Street, city, ZIP",
    requiredLabel: "Required:",
    requiredBody:
      "outdoor water access and a working power outlet at the address. We can't detail without both.",
    accessConfirm:
      "I confirm there is outdoor water access and a working power outlet at this address.",
    vehicleHeading: "Your vehicle",
    vehicleSize: "Vehicle size",
    vehicleSizes: {
      sedan: { label: "Coupe, sedan or 2-door truck", hint: "Camry, Mustang, single-cab F-150" },
      mid_suv: { label: "Mid-size SUV or 4-door truck", hint: "RAV4, Explorer, crew-cab F-150" },
      large_suv: { label: "Full-size SUV", hint: "Tahoe, Suburban, Expedition" },
    },
    vehicleYear: "Year",
    vehicleMake: "Make",
    vehicleModel: "Model",
    vehicleYearPlaceholder: "2020",
    vehicleMakePlaceholder: "Toyota",
    vehicleModelPlaceholder: "Camry",
    vehicle: "Vehicle",
    requiredNote: "* Required",
    consent:
      "By requesting an appointment, you agree to let Dallas Detailz contact you by phone call, text message, or email about your request, scheduling, and service. Message and data rates may apply; reply STOP to opt out of texts. Submitting a request does not guarantee an appointment, which is only confirmed once we confirm it with you. You confirm the information you provided is accurate.",
    farNotice:
      "This address is about {miles} miles from our home base (ZIP 75249), past our usual 10-mile range. You can still send your request, and we'll let you know if we can make it out there.",
    addressHint: "Start typing your street address and pick it from the list.",
    addressChecking: "Checking address…",
    addressVerified: "Address found",
    addressNotFound:
      "We couldn't find that address. Enter the full street address (number, street, city and ZIP) or pick one from the suggestions.",
    addressSuggestions: "Address suggestions",
    showTimes: "Show open times",
    refreshTimes: "Refresh times",
    findingSlots: "Finding open slots…",
    noSlots:
      "No open times in the next few weeks. Leave your info on the next step and we'll text you a time.",
    yourInfo: "Your info",
    fullName: "Full name",
    mobile: "Mobile number",
    email: "Email",
    optional: "(optional)",
    when: "When",
    where: "Where",
    total: "Total",
    notSelected: "Not selected",
    notEntered: "Not entered",
    requestNote: "Cash in person. This is a request, not a confirmed booking.",
    sending: "Sending…",
    submit: "Request to Book",
    genericError: "Something went wrong.",
    networkError: "Network error. Please try again.",
    thanks: "Thank you for requesting service!",
    confirmSoon: "We will confirm your appointment shortly.",
    reference: "Reference",
    done: "Done",
    dateLocale: "en-US",
  },
  es: {
    modalTitle: "Reserva un detallado",
    close: "Cerrar formulario de reserva",
    stepsLabel: "Pasos de la reserva",
    steps: ["Servicio", "Vehículo", "Dónde", "Cuándo", "Tus datos"],
    back: "Atrás",
    next: "Continuar",
    chooseService: "Elige tu servicio",
    priceNote: "El tamaño de tu vehículo define el precio final, que verás en el siguiente paso. Precios vigentes desde el 1 de enero de 2027. Solo aceptamos efectivo.",
    tbd: "Por definir",
    addressLabel: "Dirección del servicio",
    addressPlaceholder: "Calle, ciudad, código postal",
    requiredLabel: "Requerido:",
    requiredBody:
      "acceso a agua en el exterior y un tomacorriente que funcione en la dirección. No podemos hacer el detallado sin ambos.",
    accessConfirm:
      "Confirmo que hay acceso a agua en el exterior y un tomacorriente que funciona en esta dirección.",
    vehicleHeading: "Tu vehículo",
    vehicleSize: "Tamaño del vehículo",
    vehicleSizes: {
      sedan: { label: "Cupé, sedán o pickup de 2 puertas", hint: "Camry, Mustang, F-150 de cabina sencilla" },
      mid_suv: { label: "SUV mediana o pickup de 4 puertas", hint: "RAV4, Explorer, F-150 de doble cabina" },
      large_suv: { label: "SUV grande", hint: "Tahoe, Suburban, Expedition" },
    },
    vehicleYear: "Año",
    vehicleMake: "Marca",
    vehicleModel: "Modelo",
    vehicleYearPlaceholder: "2020",
    vehicleMakePlaceholder: "Toyota",
    vehicleModelPlaceholder: "Camry",
    vehicle: "Vehículo",
    requiredNote: "* Requerido",
    consent:
      "Al solicitar una cita, aceptas que Dallas Detailz te contacte por llamada, mensaje de texto o correo electrónico sobre tu solicitud, la programación y el servicio. Pueden aplicar tarifas de mensajes y datos; responde STOP para dejar de recibir mensajes de texto. Enviar una solicitud no garantiza una cita, que solo queda confirmada cuando la confirmemos contigo. Confirmas que la información que proporcionaste es correcta.",
    farNotice:
      "Esta dirección está a unas {miles} millas de nuestra base (código postal 75249), más allá de nuestro rango habitual de 10 millas. Aún puedes enviar tu solicitud y te avisaremos si podemos llegar hasta allá.",
    addressHint: "Empieza a escribir tu dirección y elígela de la lista.",
    addressChecking: "Verificando dirección…",
    addressVerified: "Dirección encontrada",
    addressNotFound:
      "No pudimos encontrar esa dirección. Escribe la dirección completa (número, calle, ciudad y código postal) o elige una de las sugerencias.",
    addressSuggestions: "Sugerencias de dirección",
    showTimes: "Ver horarios disponibles",
    refreshTimes: "Actualizar horarios",
    findingSlots: "Buscando horarios disponibles…",
    noSlots:
      "No hay horarios disponibles en las próximas semanas. Deja tus datos en el siguiente paso y te enviaremos un mensaje con un horario.",
    yourInfo: "Tus datos",
    fullName: "Nombre completo",
    mobile: "Número de celular",
    email: "Correo electrónico",
    optional: "(opcional)",
    when: "Cuándo",
    where: "Dónde",
    total: "Total",
    notSelected: "Sin seleccionar",
    notEntered: "Sin ingresar",
    requestNote: "Efectivo en persona. Esto es una solicitud, no una reserva confirmada.",
    sending: "Enviando…",
    submit: "Solicitar reserva",
    genericError: "Algo salió mal.",
    networkError: "Error de red. Inténtalo de nuevo.",
    thanks: "¡Gracias por solicitar el servicio!",
    confirmSoon: "Confirmaremos tu cita en breve.",
    reference: "Referencia",
    done: "Listo",
    dateLocale: "es-US",
  },
};
