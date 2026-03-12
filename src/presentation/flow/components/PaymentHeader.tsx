import { FiX } from "react-icons/fi";

export default function PaymentHeader({
  mode,
}: {
  mode: "booking" | "cart";
}) {
  return (
    <div className="relative overflow-hidden border-b border-white/10 bg-[linear-gradient(135deg,rgba(15,15,34,0.98),rgba(28,18,60,0.96),rgba(18,18,34,0.96))] px-6 pb-6 pt-5 sm:px-8">
      <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(212,168,67,0.3)_2px,transparent_2px)] [background-size:64px_64px]" />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-light text-accent-cream sm:text-4xl">
            * {mode === "booking" ? "Agendar Sesion" : "Proceso de Pago"}
          </h1>
          <p className="mt-2 text-lg text-white/55">
            {mode === "booking"
              ? "Reserva tu sesion astrologica personalizada"
              : "Completa tu compra o reserva de forma segura"}
          </p>
        </div>
        <FiX className="text-white/55" size={22} />
      </div>
    </div>
  );
}
