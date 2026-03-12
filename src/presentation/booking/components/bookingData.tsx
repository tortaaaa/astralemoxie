import type { ElementType } from "react";
import {
  FiCalendar,
  FiClock,
  FiHeart,
  FiMail,
  FiMessageSquare,
  FiPhone,
  FiStar,
  FiSun,
  FiUser,
} from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi2";

export interface BookingService {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  price: number;
  icon: ElementType;
  accent: string;
}

export interface BookingStepItem {
  number: number;
  label: string;
}

export interface ContactData {
  name: string;
  email: string;
  phone: string;
  notes: string;
}

export const bookingSteps: BookingStepItem[] = [
  { number: 1, label: "Servicio" },
  { number: 2, label: "Fecha y Hora" },
  { number: 3, label: "Datos" },
  { number: 4, label: "Confirmar" },
];

export const bookingServices: BookingService[] = [
  {
    id: "carta-natal",
    title: "Carta Natal",
    subtitle: "Para Comenzar",
    duration: "75 minutos",
    price: 85000,
    icon: FiStar,
    accent: "from-[#6d35ff] to-[#8d2cff]",
  },
  {
    id: "revolucion-solar",
    title: "Revolucion Solar",
    subtitle: "Tu ano por adelante",
    duration: "60 minutos",
    price: 70000,
    icon: FiSun,
    accent: "from-[#ff9c00] to-[#ff7b00]",
  },
  {
    id: "compatibilidad",
    title: "Compatibilidad",
    subtitle: "Sinastria",
    duration: "60-80 minutos",
    price: 90000,
    icon: FiHeart,
    accent: "from-[#ff2c7d] to-[#ff0084]",
  },
  {
    id: "lectura-express",
    title: "Lectura Express",
    subtitle: "Rapido y Directo",
    duration: "30-35 minutos",
    price: 45000,
    icon: HiOutlineSparkles,
    accent: "from-[#00c4ff] to-[#2563ff]",
  },
];

export const timeSlots = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
];

export const contactFields = [
  { id: "name", label: "Nombre", icon: FiUser },
  { id: "email", label: "Email", icon: FiMail },
  { id: "phone", label: "Telefono", icon: FiPhone },
  { id: "notes", label: "Mensaje", icon: FiMessageSquare },
] as const;

export const confirmItems = [
  { label: "Fecha", icon: FiCalendar },
  { label: "Hora", icon: FiClock },
  { label: "Nombre", icon: FiUser },
  { label: "Email", icon: FiMail },
] as const;

export function getServiceById(serviceId: string) {
  return bookingServices.find((service) => service.id === serviceId);
}

export function formatBookingPrice(value: number) {
  return new Intl.NumberFormat("es-CL").format(value);
}

export function formatBookingDate(value: Date) {
  return new Intl.DateTimeFormat("es-CL", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(value);
}

export function getCalendarDays() {
  const start = new Date("2026-03-01T00:00:00");
  const days = Array.from({ length: 35 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);

    return {
      date,
      inCurrentMonth: date.getMonth() === 2,
    };
  });

  return days;
}
