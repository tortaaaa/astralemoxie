"use client";

import Link from "next/link";
import { FiCheck } from "react-icons/fi";
import { type BookingService } from "./bookingData";

export default function BookingSuccess({
  service,
  dateLabel,
  timeLabel,
}: {
  service: BookingService;
  dateLabel: string;
  timeLabel: string;
}) {
  return (
    <section className="min-h-screen bg-[#02091d] px-4 pb-24 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-secondary/60 bg-[#020c24] shadow-[0_30px_120px_rgba(0,0,0,0.3)]">
        <div className="relative overflow-hidden border-b border-white/10 bg-[linear-gradient(135deg,rgba(52,39,28,0.95),rgba(62,24,86,0.95),rgba(36,34,52,0.95))] px-6 pb-6 pt-5 sm:px-8">
          <div className="absolute inset-0 opacity-35 [background-image:radial-gradient(rgba(212,168,67,0.35)_2px,transparent_2px)] [background-size:64px_64px]" />
          <div className="relative">
            <h1 className="text-3xl font-light text-accent-cream sm:text-4xl">
              * Agendar Sesion
            </h1>
            <p className="mt-2 text-lg text-white/55">
              Reserva tu sesion astrologica personalizada
            </p>
          </div>
        </div>

        <div className="px-6 py-16 text-center sm:px-8">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-secondary/20 text-5xl text-secondary">
            <FiCheck size={44} />
          </div>
          <h2 className="mt-8 text-5xl font-light text-accent-cream">
            ¡Solicitud Enviada!
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-2xl leading-10 text-white/60">
            Confirmaremos tu sesion de{" "}
            <span className="font-semibold text-secondary">{service.title}</span> a la
            brevedad por correo electronico.
          </p>

          <div className="mx-auto mt-10 max-w-md rounded-[1.75rem] bg-[#08152f] px-6 py-5 text-left">
            <div className="flex items-center justify-between gap-4 py-2 text-lg">
              <span className="text-white/55">Fecha</span>
              <span className="font-semibold text-white">{dateLabel}</span>
            </div>
            <div className="flex items-center justify-between gap-4 py-2 text-lg">
              <span className="text-white/55">Hora</span>
              <span className="font-semibold text-white">{timeLabel}</span>
            </div>
          </div>

          <Link
            href="/booking"
            className="mt-12 inline-flex rounded-2xl bg-secondary px-8 py-4 text-lg font-semibold text-primary-dark transition-all duration-300 hover:scale-105 hover:bg-secondary-light"
          >
            Cerrar
          </Link>
        </div>
      </div>
    </section>
  );
}
