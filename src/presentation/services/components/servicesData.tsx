import type { ElementType } from "react";
import {
  FiArrowRight,
  FiCalendar,
  FiClock,
  FiEdit3,
  FiHeart,
  FiMoon,
  FiSend,
  FiStar,
  FiSun,
  FiVideo,
} from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi2";

export interface ServiceCardData {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  description: string;
  gradient: string;
  icon: ElementType;
}

export interface ServiceDetailData {
  label: string;
  title: string;
  paragraphs: string[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  gradient: string;
}

export interface ProcessStepData {
  title: string;
  description: string;
  icon: ElementType;
}

export const serviceCards: ServiceCardData[] = [
  {
    id: "carta-natal",
    title: "Carta Natal",
    subtitle: "Para comenzar",
    duration: "Duracion 75 minutos",
    description:
      "El mapa del cielo en el momento que naciste. Descubre tus talentos, desafios y proposito con una lectura profunda.",
    gradient: "from-[#5125a7] via-[#6c25b8] to-[#28114f]",
    icon: FiStar,
  },
  {
    id: "revolucion-solar",
    title: "Revolucion Solar",
    subtitle: "Tu ano por delante",
    duration: "Duracion 60 minutos",
    description:
      "Tu cumpleanos abre un nuevo ciclo. Exploramos aprendizajes, oportunidades y energia disponible para tu nuevo ano.",
    gradient: "from-[#9f4300] via-[#b3530b] to-[#512200]",
    icon: FiSun,
  },
  {
    id: "compatibilidad",
    title: "Compatibilidad",
    subtitle: "Pareja y amigos",
    duration: "Duracion 60 - 80 minutos",
    description:
      "Observa dos cartas astrales juntas para entender dinamicas, afinidades y puntos de crecimiento compartido.",
    gradient: "from-[#af014e] via-[#ca0c63] to-[#630028]",
    icon: FiHeart,
  },
  {
    id: "lectura-express",
    title: "Lectura Express",
    subtitle: "Rapido y directo",
    duration: "Duracion 30 - 35 minutos",
    description:
      "Una sesion enfocada para resolver dudas especificas, revisar un momento puntual y entregarte claridad inmediata.",
    gradient: "from-[#18548a] via-[#1d66aa] to-[#123457]",
    icon: HiOutlineSparkles,
  },
];

export const processSteps: ProcessStepData[] = [
  {
    title: "Elige un Servicio",
    description: "Selecciona la lectura que mejor se adapte a tus necesidades.",
    icon: FiSend,
  },
  {
    title: "Escribe",
    description: "Cuentanos tu fecha, hora y lugar de nacimiento.",
    icon: FiEdit3,
  },
  {
    title: "Confirmamos fecha",
    description: "Coordinamos el mejor horario para tu sesion.",
    icon: FiCalendar,
  },
  {
    title: "Pago",
    description: "Realiza el pago de forma segura y recibe tu confirmacion.",
    icon: FiClock,
  },
  {
    title: "Realizar tu Sesion",
    description: "Conectate y disfruta tu lectura astrologica online.",
    icon: FiVideo,
  },
];

export const serviceDetails: ServiceDetailData[] = [
  {
    label: "Servicio",
    title: "Por que leer la Carta Astral?",
    paragraphs: [
      "La carta astral es una fotografia energetica del cielo en el momento exacto de tu nacimiento. Nos ayuda a comprender talentos, desafios y posibilidades con mas profundidad.",
      "No busca definirte ni encasillarte. Su valor esta en mostrarte con claridad que patrones se repiten, donde esta tu potencia y como puedes habitar tu proceso con mas conciencia.",
      "Es una lectura ideal para comenzar un camino de autoconocimiento con una guia simbolica, sensible y directa.",
    ],
    faqs: [
      {
        question: "Que se necesita para conocer tu carta astral?",
        answer:
          "Necesitamos tu fecha, hora y lugar de nacimiento. Si no conoces la hora exacta, podemos orientarte sobre alternativas antes de reservar.",
      },
      {
        question: "En que consiste el servicio?",
        answer:
          "Recibes una sesion online 1:1 donde exploramos tu energia base, talentos, desafios y el momento vital que estas atravesando.",
      },
    ],
    gradient: "from-[#0d1630] via-[#0d1630] to-[#132a5a]",
  },
  {
    label: "Servicio",
    title: "Revolucion Solar",
    paragraphs: [
      "La revolucion solar ocurre cuando el Sol regresa al mismo grado del dia en que naciste y abre energeticamente un nuevo ciclo para ti.",
      "Analizamos que areas de vida toman protagonismo, donde se activan aprendizajes y que oportunidades podrian marcar tu ano personal.",
      "Es una lectura perfecta para ordenar intenciones, decisiones y enfoque durante el ano que comienza.",
    ],
    faqs: [
      {
        question: "Que se necesita para conocer tu Revolucion Solar?",
        answer:
          "Necesitamos tu fecha, hora y lugar de nacimiento, ademas de la ciudad donde pasaras tu proximo cumpleanos si ya la conoces.",
      },
      {
        question: "En que consiste el servicio?",
        answer:
          "La sesion revisa la tematica principal del ano, relaciones, trabajo, energia emocional y recomendaciones para aprovechar mejor el ciclo.",
      },
    ],
    gradient: "from-[#7d2aa3] via-[#a437bb] to-[#bf46bf]",
  },
  {
    label: "Servicio",
    title: "Sinastria y Compatibilidad",
    paragraphs: [
      "Observar dos cartas astrales juntas permite abrir un espacio profundo de comprension entre dos personas, ya sea en pareja, amistad o vinculos familiares.",
      "La sinastria muestra como dialogan ambas energias, donde aparece apoyo mutuo, que tensiones requieren consciencia y que aprendizajes trae el encuentro.",
      "No se trata de medir si una relacion funciona o no, sino de comprender mejor el proposito y dinamica del vinculo.",
    ],
    faqs: [
      {
        question: "Que se necesita para conocer tu compatibilidad?",
        answer:
          "Necesitamos los datos de nacimiento de ambas personas: fecha, hora y lugar. Mientras mas precisos sean, mas rica sera la lectura.",
      },
      {
        question: "En que consiste el servicio?",
        answer:
          "Revisamos puntos de encuentro, desafios, comunicacion, emocionalidad y potencial evolutivo del vinculo en una sesion online guiada.",
      },
    ],
    gradient: "from-[#28124e] via-[#351561] to-[#461466]",
  },
];

export const heroHighlights = [
  "Lecturas profundas, directas y con intencion",
  "Online para Chile y Latinoamerica",
  "Acompanamiento personalizado en cada sesion",
];

export const primaryServiceAction = {
  label: "Agendar Hora",
  href: "/booking",
  icon: FiCalendar,
};

export const secondaryServiceAction = {
  label: "Ver Servicios",
  href: "#nuestros-servicios",
  icon: FiArrowRight,
};

export const detailPreviewIcons = [FiMoon, FiSun, FiHeart];
