import {
  FiCreditCard,
  FiLock,
  FiShield,
  FiSmartphone,
} from "react-icons/fi";
import { HiOutlineBuildingLibrary } from "react-icons/hi2";

export const paymentMethods = [
  {
    id: "webpay",
    title: "Webpay",
    subtitle: "Debito o Credito",
    helper: "Transbank",
    icon: FiCreditCard,
  },
  {
    id: "tarjeta",
    title: "Tarjeta",
    subtitle: "Internacional",
    helper: "Visa/MC",
    icon: FiCreditCard,
  },
  {
    id: "mach",
    title: "MACH",
    subtitle: "Prepago",
    helper: "MACH",
    icon: FiSmartphone,
  },
  {
    id: "khipu",
    title: "Khipu",
    subtitle: "Transferencia",
    helper: "Khipu",
    icon: HiOutlineBuildingLibrary,
  },
];

export const paymentTrustPoints = [
  { label: "Pago seguro", icon: FiShield },
  { label: "SSL encriptado", icon: FiLock },
];
