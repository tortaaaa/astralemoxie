"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import BookingStepper from "./components/BookingStepper";
import ConfirmStep from "./components/ConfirmStep";
import ContactStep from "./components/ContactStep";
import {
  bookingServices,
  bookingSteps,
  formatBookingDate,
  getCalendarDays,
  getServiceById,
  timeSlots,
  type BookingService,
  type ContactData,
} from "./components/bookingData";
import ScheduleStep from "./components/ScheduleStep";
import ServiceStep from "./components/ServiceStep";

export default function BookingScreen({
  initialServiceId,
}: {
  initialServiceId?: string;
}) {
  const initialService = initialServiceId
    ? getServiceById(initialServiceId) ?? null
    : null;
  const router = useRouter();

  const [step, setStep] = useState(initialService ? 2 : 1);
  const [selectedService, setSelectedService] = useState<BookingService | null>(
    initialService
  );
  const [selectedDate, setSelectedDate] = useState<Date | null>(
    initialService ? new Date("2026-03-17T00:00:00") : null
  );
  const [selectedTime, setSelectedTime] = useState<string | null>(
    initialService ? "11:00" : null
  );
  const [contactData, setContactData] = useState<ContactData>({
    name: "",
    email: "",
    phone: "",
    notes: "",
  });

  const calendarDays = useMemo(() => getCalendarDays(), []);

  const canContinue =
    (step === 1 && !!selectedService) ||
    (step === 2 && !!selectedDate && !!selectedTime) ||
    (step === 3 &&
      contactData.name.trim() !== "" &&
      contactData.email.trim() !== "" &&
      contactData.phone.trim() !== "") ||
    step === 4;

  const handleNext = () => {
    if (step === 4) {
      if (selectedService && selectedDate && selectedTime) {
        const params = new URLSearchParams({
          type: "booking",
          service: selectedService.id,
          date: formatBookingDate(selectedDate),
          time: `${selectedTime} hrs`,
          name: contactData.name,
          email: contactData.email,
        });

        router.push(`/flow?${params.toString()}`);
      }

      return;
    }

    if (canContinue) {
      setStep((current) => Math.min(current + 1, 4));
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((current) => current - 1);
    }
  };

  return (
    <section className="min-h-screen bg-[#02091d] px-4 pb-24 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-secondary/60 bg-[#020c24] shadow-[0_30px_120px_rgba(0,0,0,0.3)]">
        <div className="relative overflow-hidden border-b border-white/10 bg-[linear-gradient(135deg,rgba(52,39,28,0.95),rgba(62,24,86,0.95),rgba(36,34,52,0.95))] px-6 pb-6 pt-5 sm:px-8">
          <div className="absolute inset-0 opacity-35 [background-image:radial-gradient(rgba(212,168,67,0.35)_2px,transparent_2px)] [background-size:64px_64px]" />

          <div className="relative">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-3xl font-light text-accent-cream sm:text-4xl">
                  * Agendar Sesion
                </h1>
                <p className="mt-2 text-lg text-white/55">
                  Reserva tu sesion astrologica personalizada
                </p>
              </div>
              <FiX className="text-white/55" size={22} />
            </div>

            <div className="mt-8">
              <BookingStepper currentStep={step} steps={bookingSteps} />
            </div>
          </div>
        </div>

        <div className="px-6 py-8 sm:px-8">
          {step === 1 ? (
            <ServiceStep
              services={bookingServices}
              selectedServiceId={selectedService?.id ?? null}
              onSelect={(service) => setSelectedService(service)}
            />
          ) : null}

          {step === 2 ? (
            <ScheduleStep
              days={calendarDays}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              onSelectDate={setSelectedDate}
              onSelectTime={setSelectedTime}
              timeSlots={timeSlots}
            />
          ) : null}

          {step === 3 ? (
            <ContactStep value={contactData} onChange={setContactData} />
          ) : null}

          {step === 4 && selectedService && selectedDate && selectedTime ? (
            <ConfirmStep
              service={selectedService}
              dateLabel={formatBookingDate(selectedDate)}
              timeLabel={`${selectedTime} hrs (Chile)`}
              contact={contactData}
            />
          ) : null}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 px-6 py-5 sm:px-8">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 1}
            className="inline-flex items-center gap-3 text-lg text-white/55 transition-colors duration-300 hover:text-secondary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <FiChevronLeft size={18} />
            Atras
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={!canContinue}
            className="inline-flex items-center gap-3 rounded-2xl bg-secondary px-6 py-3 text-lg font-semibold text-primary-dark transition-all duration-300 hover:scale-105 hover:bg-secondary-light disabled:cursor-not-allowed disabled:opacity-50"
          >
            {step === 4 ? "Confirmar" : "Continuar"}
            <FiChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
