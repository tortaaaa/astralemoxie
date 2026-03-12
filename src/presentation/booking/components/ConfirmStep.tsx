import { confirmItems, formatBookingPrice, type BookingService, type ContactData } from "./bookingData";

export default function ConfirmStep({
  service,
  dateLabel,
  timeLabel,
  contact,
}: {
  service: BookingService;
  dateLabel: string;
  timeLabel: string;
  contact: ContactData;
}) {
  const values = [dateLabel, timeLabel, contact.name, contact.email];
  const Icon = service.icon;

  return (
    <div>
      <h2 className="text-3xl font-semibold text-accent-cream">
        Confirma tu reserva
      </h2>

      <div className="mt-6 rounded-[1.75rem] border border-white/10 bg-[#04112d] p-6">
        <div className="flex items-center gap-4">
          <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${service.accent} text-white`}>
            <Icon size={24} />
          </div>
          <div>
            <h3 className="text-3xl font-light text-accent-cream">{service.title}</h3>
            <p className="mt-1 text-xl text-white/50">
              {service.duration} - ${formatBookingPrice(service.price)} CLP
            </p>
          </div>
        </div>

        <div className="mt-6 h-px w-full bg-white/10" />

        <div className="mt-6 space-y-4">
          {confirmItems.map((item, index) => {
            const ItemIcon = item.icon;

            return (
              <div
                key={item.label}
                className="flex items-center justify-between gap-4 text-lg"
              >
                <div className="inline-flex items-center gap-3 text-white/55">
                  <ItemIcon className="text-secondary" size={18} />
                  {item.label}:
                </div>
                <span className="text-right font-semibold text-white">
                  {values[index]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <p className="mt-8 text-center text-lg text-white/45">
        Al confirmar, recibirás un correo con los detalles y el enlace de pago.
      </p>
    </div>
  );
}
