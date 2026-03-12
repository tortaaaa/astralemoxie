import { contactFields, type ContactData } from "./bookingData";

export default function ContactStep({
  value,
  onChange,
}: {
  value: ContactData;
  onChange: (value: ContactData) => void;
}) {
  return (
    <div>
      <h2 className="text-3xl font-semibold text-accent-cream">
        Tus datos de contacto
      </h2>

      <div className="mt-8 space-y-4">
        {contactFields.map((field) => {
          const Icon = field.icon;

          if (field.id === "notes") {
            return (
              <div
                key={field.id}
                className="flex items-start gap-4 rounded-[1.5rem] border-2 border-secondary bg-transparent px-4 py-4"
              >
                <Icon className="mt-1 text-white/60" size={18} />
                <textarea
                  value={value.notes}
                  onChange={(event) =>
                    onChange({ ...value, notes: event.target.value })
                  }
                  placeholder="Cuentanos si necesitas algo especial para tu sesion"
                  className="min-h-28 w-full resize-none bg-transparent text-lg text-white outline-none placeholder:text-white/35"
                />
              </div>
            );
          }

          return (
            <label
              key={field.id}
              className="flex items-center gap-4 rounded-[1.25rem] border border-white/10 bg-[#04112d] px-4 py-4"
            >
              <Icon className="text-white/60" size={18} />
              <input
                type={field.id === "email" ? "email" : field.id === "phone" ? "tel" : "text"}
                value={value[field.id]}
                onChange={(event) =>
                  onChange({ ...value, [field.id]: event.target.value })
                }
                placeholder={field.label}
                className="w-full bg-transparent text-lg text-white outline-none placeholder:text-white/35"
              />
            </label>
          );
        })}
      </div>
    </div>
  );
}
