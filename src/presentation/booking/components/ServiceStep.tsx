import { FiClock } from "react-icons/fi";
import {
  formatBookingPrice,
  type BookingService,
} from "./bookingData";

export default function ServiceStep({
  services,
  selectedServiceId,
  onSelect,
}: {
  services: BookingService[];
  selectedServiceId: string | null;
  onSelect: (service: BookingService) => void;
}) {
  return (
    <div className="space-y-4">
      {services.map((service) => {
        const selected = selectedServiceId === service.id;
        const Icon = service.icon;

        return (
          <button
            key={service.id}
            type="button"
            onClick={() => onSelect(service)}
            className={`flex w-full items-center justify-between gap-4 rounded-[1.75rem] border px-5 py-5 text-left transition-all duration-300 ${
              selected
                ? "border-secondary bg-white/[0.03] shadow-[0_0_0_1px_rgba(212,168,67,0.2)]"
                : "border-white/10 bg-[#04112d] hover:border-secondary/30"
            }`}
          >
            <div className="flex items-center gap-4">
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${service.accent} text-white`}
              >
                <Icon size={24} />
              </div>

              <div>
                <h3 className="text-2xl font-light text-accent-cream">
                  {service.title}
                </h3>
                <p className="mt-1 text-lg text-white/55">({service.subtitle})</p>
                <p className="mt-2 inline-flex items-center gap-2 text-base text-white/45">
                  <FiClock size={15} />
                  {service.duration}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <p className="text-2xl font-semibold text-secondary">
                ${formatBookingPrice(service.price)} CLP
              </p>
              <span
                className={`h-6 w-6 rounded-full border ${
                  selected ? "border-secondary bg-secondary" : "border-white/25"
                }`}
              />
            </div>
          </button>
        );
      })}
    </div>
  );
}
