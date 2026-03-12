import { FiStar, FiTrash2 } from "react-icons/fi";
import { formatBookingPrice } from "@/presentation/booking/components/bookingData";
import type { FlowItem } from "../FlowScreen";

export default function PaymentSummary({
  items,
  total,
  mode,
  onRemove,
}: {
  items: FlowItem[];
  total: number;
  mode: "booking" | "cart";
  onRemove?: (item: FlowItem) => void;
}) {
  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-5">
      <h3 className="text-xl font-semibold text-secondary">
        Resumen de tu compra
      </h3>

      <div className="mt-5 space-y-4">
        {items.map((item) => (
          <div
            key={`${item.id}-${item.size}-${item.color}`}
            className="flex items-center justify-between gap-4 rounded-[1.25rem] border border-white/10 bg-[#0a122f] px-4 py-4"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                <FiStar size={18} />
              </div>
              <div>
                <h4 className="text-2xl font-light text-accent-cream">
                  {item.title}
                </h4>
                <p className="mt-1 text-base text-white/45">{item.subtitle}</p>
                {item.quantity ? (
                  <p className="mt-1 text-sm text-white/35">Cantidad: {item.quantity}</p>
                ) : null}
              </div>
            </div>

            <div className="text-right">
              <p className="text-2xl font-semibold text-secondary">
                ${formatBookingPrice(item.price * (item.quantity ?? 1))}
              </p>
              {mode === "cart" && onRemove ? (
                <button
                  type="button"
                  onClick={() => onRemove(item)}
                  className="mt-2 inline-flex items-center gap-2 text-sm text-white/45 transition-colors duration-300 hover:text-secondary"
                >
                  <FiTrash2 size={14} />
                  Quitar
                </button>
              ) : (
                <p className="text-sm text-white/35">CLP</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
        <p className="text-2xl font-semibold text-accent-cream">Total a pagar</p>
        <p className="text-4xl font-semibold text-secondary">
          ${formatBookingPrice(total)} CLP
        </p>
      </div>
    </div>
  );
}
