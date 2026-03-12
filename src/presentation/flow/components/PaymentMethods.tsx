import { FiLock } from "react-icons/fi";
import { formatBookingPrice } from "@/presentation/booking/components/bookingData";
import { paymentMethods, paymentTrustPoints } from "./flowData";

export default function PaymentMethods({
  selectedMethod,
  onSelectMethod,
  acceptedTerms,
  onToggleTerms,
  total,
  buyerName,
  onPay,
}: {
  selectedMethod: string | null;
  onSelectMethod: (methodId: string) => void;
  acceptedTerms: boolean;
  onToggleTerms: () => void;
  total: number;
  buyerName: string;
  onPay: () => void;
}) {
  const canPay = !!selectedMethod && acceptedTerms;

  return (
    <div>
      <h3 className="text-2xl font-semibold text-accent-cream">Metodo de pago</h3>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {paymentMethods.map((method) => {
          const selected = selectedMethod === method.id;
          const Icon = method.icon;

          return (
            <button
              key={method.id}
              type="button"
              onClick={() => onSelectMethod(method.id)}
              className={`rounded-[1.5rem] border px-5 py-5 text-left transition-all duration-300 ${
                selected
                  ? "border-secondary bg-gradient-to-br from-secondary/10 to-transparent shadow-[0_0_0_1px_rgba(212,168,67,0.2)]"
                  : "border-white/10 bg-[#07112b] hover:border-secondary/30"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                    <Icon size={18} />
                  </div>
                  <p className="mt-5 text-2xl font-light text-accent-cream">
                    {method.title}
                  </p>
                  <p className="mt-1 text-lg text-white/50">{method.subtitle}</p>
                  <p className="mt-3 text-sm text-secondary">{method.helper}</p>
                </div>
                <span
                  className={`mt-1 h-5 w-5 rounded-full border ${
                    selected ? "border-secondary bg-secondary" : "border-white/20"
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>

      <label className="mt-6 flex items-start gap-3 text-base text-white/55">
        <input
          type="checkbox"
          checked={acceptedTerms}
          onChange={onToggleTerms}
          className="mt-1 h-5 w-5 rounded border-white/20 bg-transparent text-secondary focus:ring-secondary"
        />
        <span>
          Acepto los <span className="text-secondary">terminos y condiciones</span>{" "}
          y la <span className="text-secondary">politica de privacidad</span> de
          Astrale Moxie. {buyerName ? `Entiendo que el pago sera asociado a ${buyerName}.` : "Entiendo que el pago sera procesado por Flow Pagos."}
        </span>
      </label>

      <button
        type="button"
        onClick={onPay}
        disabled={!canPay}
        className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-[1.6rem] bg-secondary px-6 py-5 text-3xl font-semibold text-primary-dark transition-all duration-300 hover:scale-[1.01] hover:bg-secondary-light disabled:cursor-not-allowed disabled:opacity-45"
      >
        <FiLock size={22} />
        Pagar ${formatBookingPrice(total)} CLP
      </button>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-8">
        {paymentTrustPoints.map((point) => {
          const Icon = point.icon;

          return (
            <div key={point.label} className="inline-flex items-center gap-3 text-sm text-white/45">
              <Icon className="text-emerald-400" size={16} />
              {point.label}
            </div>
          );
        })}
      </div>
    </div>
  );
}
