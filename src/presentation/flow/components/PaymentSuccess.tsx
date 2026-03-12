"use client";

import Link from "next/link";
import { FiCalendar, FiCheck, FiClock, FiDownload, FiMail } from "react-icons/fi";
import { formatBookingPrice } from "@/presentation/booking/components/bookingData";

export default function PaymentSuccess({
  mode,
  title,
  dateLabel,
  timeLabel,
  email,
  total,
}: {
  mode: "booking" | "cart";
  title: string;
  dateLabel: string;
  timeLabel: string;
  email: string;
  total: number;
}) {
  return (
    <section className="min-h-screen bg-[#02091d] px-4 pb-24 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-secondary/40 bg-[#020c24] shadow-[0_30px_120px_rgba(0,0,0,0.3)]">
        <div className="relative overflow-hidden border-b border-white/10 bg-[linear-gradient(135deg,rgba(15,15,34,0.98),rgba(28,18,60,0.96),rgba(18,18,34,0.96))] px-6 pb-6 pt-5 sm:px-8">
          <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(212,168,67,0.3)_2px,transparent_2px)] [background-size:64px_64px]" />
          <div className="relative">
            <h1 className="text-3xl font-light text-accent-cream sm:text-4xl">
              * {mode === "booking" ? "Agendar Sesion" : "Proceso de Pago"}
            </h1>
            <p className="mt-2 text-lg text-white/55">
              {mode === "booking"
                ? "Reserva tu sesion astrologica personalizada"
                : "Tu pago fue procesado de forma segura"}
            </p>
          </div>
        </div>

        <div className="px-6 py-16 text-center sm:px-8">
          <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-secondary/20 text-secondary">
            <FiCheck size={48} />
          </div>

          <h2 className="mt-8 text-5xl font-light text-accent-cream">
            ¡Pago Exitoso!
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-2xl leading-10 text-white/60">
            {mode === "booking" ? (
              <>
                Tu sesion de <span className="text-secondary">{title}</span> ha
                sido confirmada con exito.
              </>
            ) : (
              <>
                Tu compra de <span className="text-secondary">{title}</span> fue
                procesada correctamente.
              </>
            )}
          </p>

          <div className="mx-auto mt-10 max-w-md rounded-[1.75rem] border border-white/10 bg-[#08152f] px-6 py-5 text-left">
            {dateLabel ? (
              <div className="flex items-center justify-between gap-4 py-3 text-lg">
                <span className="inline-flex items-center gap-3 text-white/55">
                  <FiCalendar size={18} className="text-secondary" />
                  Fecha
                </span>
                <span className="font-semibold text-white">{dateLabel}</span>
              </div>
            ) : null}
            {timeLabel ? (
              <div className="flex items-center justify-between gap-4 py-3 text-lg">
                <span className="inline-flex items-center gap-3 text-white/55">
                  <FiClock size={18} className="text-secondary" />
                  Hora
                </span>
                <span className="font-semibold text-white">{timeLabel}</span>
              </div>
            ) : null}
            <div className="flex items-center justify-between gap-4 py-3 text-lg">
              <span className="text-white/55">Total</span>
              <span className="font-semibold text-secondary">
                ${formatBookingPrice(total)} CLP
              </span>
            </div>
          </div>

          <div className="mt-8 inline-flex items-center gap-3 text-white/55">
            <FiMail className="text-secondary" size={18} />
            Te enviamos un correo con los detalles
            {email ? ` a ${email}` : ""}
          </div>

          <button
            type="button"
            className="mx-auto mt-10 inline-flex w-full max-w-md items-center justify-center gap-3 rounded-[1.5rem] border border-white/10 px-6 py-4 text-lg text-white/70 transition-colors duration-300 hover:border-secondary hover:text-secondary"
          >
            <FiDownload size={18} />
            Descargar comprobante
          </button>

          <Link
            href={mode === "booking" ? "/" : "/collections"}
            className="mx-auto mt-6 inline-flex w-full max-w-md items-center justify-center rounded-[1.5rem] bg-secondary px-6 py-4 text-lg font-semibold text-primary-dark transition-all duration-300 hover:scale-[1.01] hover:bg-secondary-light"
          >
            Cerrar
          </Link>
        </div>
      </div>
    </section>
  );
}
