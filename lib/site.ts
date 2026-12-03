// Datos de la clínica compartidos por todas las plantillas.
// Edita este archivo para actualizar el contenido en todo el sitio.
//
// TODO(clínica): confirmar los campos marcados con "TODO" antes de publicar.

export const site = {
  name: "Goldent",
  tagline: "Odontología estética y familiar en Chorrillos",
  description:
    "Clínica dental en Chorrillos, Lima. Endodoncia, ortodoncia, estética dental, implantes, rehabilitación oral y odontopediatría con más de 10 años de experiencia.",
  doctor: {
    // TODO: nombre completo y número de colegiatura (COP) de la doctora.
    name: "Dra. Escudero",
    title: "Cirujano Dentista · Directora clínica",
    bio: "Con más de 10 años de experiencia, la Dra. Escudero y su equipo combinan técnica, calidez y tecnología para que cada paciente se sienta en confianza desde la primera cita. Creemos en una odontología honesta: te explicamos tu diagnóstico, tus opciones y el plan de tratamiento antes de empezar.",
  },
  yearsExperience: 10,
  phone: {
    display: "997 275 986",
    href: "tel:+51997275986",
    whatsapp: "51997275986",
  },
  address: {
    // TODO: dirección exacta (calle, número, referencia).
    street: "Chorrillos",
    district: "Chorrillos",
    city: "Lima",
    country: "Perú",
    countryCode: "PE",
    mapsQuery: "Chorrillos, Lima, Perú",
  },
  // TODO: confirmar horario de atención.
  hours: [
    { days: "Lunes a viernes", time: "9:00 a. m. – 8:00 p. m." },
    { days: "Sábados", time: "9:00 a. m. – 2:00 p. m." },
    { days: "Domingos", time: "Cerrado" },
  ],
  url: "https://www.goldent.us",
} as const;

export const nav = [
  { href: "#inicio", label: "Inicio" },
  { href: "#tratamientos", label: "Tratamientos" },
  { href: "#nosotros", label: "Dra. Escudero y equipo" },
  { href: "#preguntas", label: "Preguntas" },
  { href: "#contacto", label: "Contáctanos" },
] as const;

export type TreatmentSlug =
  | "endodoncia"
  | "ortodoncia"
  | "estetica"
  | "implantes"
  | "rehabilitacion"
  | "odontopediatria";

export type Treatment = {
  slug: TreatmentSlug;
  name: string;
  short: string;
  description: string;
  highlights: string[];
};

export const treatments: Treatment[] = [
  {
    slug: "endodoncia",
    name: "Endodoncia",
    short: "Tratamiento de conducto rápido y sin dolor.",
    description:
      "Ofrecemos un tratamiento sin dolor, rápido y seguro para las raíces dentales, con la extracción completa del nervio, garantizando tu comodidad y bienestar.",
    highlights: ["Anestesia y procedimiento sin dolor", "Conserva tu diente natural", "Control radiográfico"],
  },
  {
    slug: "ortodoncia",
    name: "Ortodoncia",
    short: "Dientes alineados y una mordida saludable.",
    description:
      "¿Te molestan los dientes desalineados? Nuestra especialidad en ortodoncia está diseñada para corregir la posición de tus dientes, brindándote una sonrisa alineada y saludable. ¡Empieza hoy tu transformación!",
    highlights: ["Brackets metálicos y estéticos", "Para niños, jóvenes y adultos", "Controles periódicos"],
  },
  {
    slug: "estetica",
    name: "Estética dental",
    short: "Blanqueamiento LED, carillas y coronas libres de metal.",
    description:
      "¡Haz brillar tu sonrisa como nunca antes! Recupera tu confianza con nuestros innovadores tratamientos: blanqueamiento LED, carillas, coronas libres de metal y mucho más.",
    highlights: ["Blanqueamiento LED", "Carillas", "Coronas libres de metal"],
  },
  {
    slug: "implantes",
    name: "Implantes dentales",
    short: "Recupera piezas perdidas con soluciones fijas.",
    description:
      "Especialidad dedicada a recuperar la función masticatoria y restaurar dientes perdidos a través de prótesis fijas, removibles e implantes, brindando soluciones eficaces para una sonrisa completa y funcional.",
    highlights: ["Implantes dentales", "Prótesis fijas y removibles", "Recupera tu función masticatoria"],
  },
  {
    slug: "rehabilitacion",
    name: "Rehabilitación oral completa",
    short: "Un plan integral para devolverte salud y estética.",
    description:
      "Obtén una solución integral para problemas dentales extensos con nuestra rehabilitación oral completa. Combinamos varios tratamientos para restaurar la funcionalidad, la estética y la salud de tu boca, con un enfoque personalizado.",
    highlights: ["Diagnóstico integral", "Plan de tratamiento por etapas", "Función y estética"],
  },
  {
    slug: "odontopediatria",
    name: "Odontopediatría",
    short: "Cuidado dental para los más pequeños de la casa.",
    description:
      "Nos dedicamos a la prevención del cuidado oral infantil a través de métodos personalizados que promueven la responsabilidad y el entusiasmo en los niños, ayudándolos a desarrollar hábitos saludables y duraderos.",
    highlights: ["Atención amable y paciente", "Prevención y educación", "Hábitos para toda la vida"],
  },
];

export const reasons = [
  {
    title: `Más de ${site.yearsExperience} años de experiencia`,
    text: "Una trayectoria dedicada a crear sonrisas sanas y bonitas en Chorrillos y todo Lima.",
  },
  {
    title: "Tratamientos sin dolor",
    text: "Priorizamos tu comodidad en cada procedimiento, desde una limpieza hasta una endodoncia.",
  },
  {
    title: "Atención personalizada",
    text: "Te explicamos tu diagnóstico y diseñamos un plan a tu medida, sin sorpresas.",
  },
  {
    title: "Para toda la familia",
    text: "Atendemos a niños, jóvenes y adultos en un mismo lugar, con el mismo cuidado.",
  },
] as const;

export const steps = [
  { title: "Agenda tu cita", text: "Escríbenos por WhatsApp o llámanos y elige el horario que mejor te acomode." },
  { title: "Evaluación", text: "Revisamos tu salud bucal y resolvemos todas tus dudas." },
  { title: "Plan a tu medida", text: "Te presentamos opciones claras de tratamiento y sus tiempos." },
  { title: "Tu nueva sonrisa", text: "Realizamos el tratamiento y te acompañamos con controles." },
] as const;

export const faqs = [
  {
    q: "¿Cómo agendo una cita?",
    a: `Puedes escribirnos por WhatsApp o llamarnos al ${site.phone.display}. Te confirmaremos el día y la hora de tu cita.`,
  },
  {
    q: "¿Atienden a niños?",
    a: "Sí. Contamos con odontopediatría para que los más pequeños tengan una experiencia tranquila y aprendan hábitos saludables.",
  },
  {
    q: "¿La endodoncia duele?",
    a: "Realizamos el tratamiento con anestesia y técnicas actuales para que sea un procedimiento cómodo, rápido y seguro.",
  },
  {
    q: "¿Qué incluye la estética dental?",
    a: "Blanqueamiento LED, carillas, coronas libres de metal y otros tratamientos para mejorar el color, la forma y la armonía de tu sonrisa.",
  },
  {
    q: "¿Dónde están ubicados?",
    a: `Estamos en ${site.address.district}, ${site.address.city}. Escríbenos y te enviamos la ubicación exacta.`,
  },
] as const;
