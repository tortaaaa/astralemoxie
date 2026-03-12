"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { FiChevronLeft } from "react-icons/fi";
import { useCart } from "@/components/cart/CartProvider";
import { bookingSteps, bookingServices, formatBookingPrice } from "@/presentation/booking/components/bookingData";
import BookingStepper from "@/presentation/booking/components/BookingStepper";
import PaymentHeader from "./components/PaymentHeader";
import PaymentMethods from "./components/PaymentMethods";
import PaymentSuccess from "./components/PaymentSuccess";
import PaymentSummary from "./components/PaymentSummary";

export interface FlowItem {
  id: string;
  title: string;
  subtitle?: string;
  price: number;
  quantity?: number;
  size?: string;
  color?: string;
}

export default function FlowScreen() {
  const searchParams = useSearchParams();
  const type = searchParams.get("type") ?? "cart";
  const { items, total, clearCart, removeItem } = useCart();
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [paid, setPaid] = useState(false);

  const bookingServiceId = searchParams.get("service");
  const bookingDate = searchParams.get("date");
  const bookingTime = searchParams.get("time");
  const bookingName = searchParams.get("name");
  const bookingEmail = searchParams.get("email");

  const bookingService = bookingServices.find(
    (service) => service.id === bookingServiceId
  );

  const mode = type === "booking" && bookingService ? "booking" : "cart";

  const summaryItems = useMemo<FlowItem[]>(() => {
    if (mode === "booking" && bookingService) {
      return [
        {
          id: bookingService.id,
          title: bookingService.title,
          subtitle:
            bookingDate && bookingTime ? `${bookingDate} - ${bookingTime}` : bookingService.duration,
          price: bookingService.price,
        },
      ];
    }

    return items.map((item) => ({
      id: item.id,
      title: item.title,
      subtitle: [item.category, item.size, item.color]
        .filter(Boolean)
        .join(" / "),
      price: item.price,
      quantity: item.quantity,
      size: item.size,
      color: item.color,
    }));
  }, [mode, bookingService, bookingDate, bookingTime, items]);

  const totalToPay =
    mode === "booking" && bookingService ? bookingService.price : total;

  const handlePay = () => {
    if (!selectedMethod || !acceptedTerms) return;

    if (mode === "cart") {
      clearCart();
    }

    setPaid(true);
  };

  if (paid) {
    return (
      <PaymentSuccess
        mode={mode}
        title={mode === "booking" ? bookingService?.title ?? "" : "tu compra"}
        dateLabel={bookingDate ?? ""}
        timeLabel={bookingTime ?? ""}
        email={bookingEmail ?? ""}
        total={totalToPay}
      />
    );
  }

  if (summaryItems.length === 0) {
    return (
      <section className="min-h-screen bg-[#02091d] px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-[#020c24] px-8 py-16 text-center">
          <h1 className="text-4xl font-light text-accent-cream">
            Tu carrito esta vacio
          </h1>
          <p className="mt-4 text-lg text-white/55">
            Agrega productos o completa una reserva antes de continuar al pago.
          </p>
          <Link
            href="/collections"
            className="mt-10 inline-flex rounded-2xl bg-secondary px-8 py-4 font-semibold text-primary-dark transition-all duration-300 hover:scale-105 hover:bg-secondary-light"
          >
            Ir a colecciones
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#02091d] px-4 pb-24 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-secondary/40 bg-[#020c24] shadow-[0_30px_120px_rgba(0,0,0,0.3)]">
        <PaymentHeader mode={mode} />

        {mode === "booking" ? (
          <div className="border-b border-white/10 px-6 py-6 sm:px-8">
            <BookingStepper currentStep={4} steps={bookingSteps} />
          </div>
        ) : null}

        <div className="px-6 py-8 sm:px-8">
          <div className="text-center">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-secondary/10 text-secondary">
              <span className="text-4xl">$</span>
            </div>
            <h2 className="mt-6 text-5xl font-light text-accent-cream">
              Proceso de Pago
            </h2>
            <p className="mt-4 text-xl text-white/55">
              {mode === "booking"
                ? "Completa tu reserva de forma segura"
                : "Completa tu compra de forma segura"}
            </p>
          </div>

          <div className="mt-10 space-y-10">
            <PaymentSummary
              items={summaryItems}
              total={totalToPay}
              mode={mode}
              onRemove={
                mode === "cart"
                  ? (item) => removeItem(item.id, item.size, item.color)
                  : undefined
              }
            />

            <PaymentMethods
              selectedMethod={selectedMethod}
              onSelectMethod={setSelectedMethod}
              acceptedTerms={acceptedTerms}
              onToggleTerms={() => setAcceptedTerms((value) => !value)}
              total={totalToPay}
              buyerName={bookingName ?? ""}
              onPay={handlePay}
            />
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 px-6 py-5 text-lg sm:px-8">
          <Link
            href={mode === "booking" ? "/booking" : "/collections"}
            className="inline-flex items-center gap-2 text-white/50 transition-colors duration-300 hover:text-secondary"
          >
            <FiChevronLeft size={16} />
            Atras
          </Link>
          <p className="text-white/40">
            Total:{" "}
            <span className="font-semibold text-secondary">
              ${formatBookingPrice(totalToPay)} CLP
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
