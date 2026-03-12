import { FiCalendar, FiClock } from "react-icons/fi";

export default function ScheduleStep({
  days,
  selectedDate,
  selectedTime,
  onSelectDate,
  onSelectTime,
  timeSlots,
}: {
  days: Array<{ date: Date; inCurrentMonth: boolean }>;
  selectedDate: Date | null;
  selectedTime: string | null;
  onSelectDate: (value: Date) => void;
  onSelectTime: (value: string) => void;
  timeSlots: string[];
}) {
  const isSelectedDay = (date: Date) =>
    selectedDate?.toDateString() === date.toDateString();

  const isAvailableDay = (date: Date) => date.getMonth() === 2 && date.getDate() >= 12;

  return (
    <div>
      <div className="flex items-center gap-3 text-2xl font-semibold text-accent-cream">
        <FiCalendar className="text-secondary" size={20} />
        <h2>Selecciona una fecha</h2>
      </div>

      <div className="mt-8 flex justify-center">
        <div className="rounded-[1.8rem] border border-white/10 bg-[#04112d] px-6 py-5">
          <div className="flex items-center justify-between gap-10 text-white">
            <button type="button" className="text-2xl text-white/70">‹</button>
            <p className="text-2xl font-semibold">March 2026</p>
            <button type="button" className="text-2xl text-white/70">›</button>
          </div>

          <div className="mt-6 grid grid-cols-7 gap-3 text-center text-sm text-white/45">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-7 gap-3">
            {days.map((item) => {
              const selected = isSelectedDay(item.date);
              const available = isAvailableDay(item.date);

              return (
                <button
                  key={item.date.toISOString()}
                  type="button"
                  disabled={!available}
                  onClick={() => onSelectDate(item.date)}
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl text-lg transition-all duration-300 ${
                    selected
                      ? "bg-secondary font-semibold text-primary-dark"
                      : available
                        ? "text-white hover:bg-white/5"
                        : "text-white/20"
                  } ${item.inCurrentMonth ? "" : "opacity-60"}`}
                >
                  {item.date.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {selectedDate ? (
        <div className="mt-10">
          <div className="flex items-center gap-3 text-2xl font-semibold text-accent-cream">
            <FiClock className="text-secondary" size={20} />
            <h3>Horarios disponibles</h3>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {timeSlots.map((slot) => {
              const selected = selectedTime === slot;

              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => onSelectTime(slot)}
                  className={`rounded-2xl border px-6 py-4 text-xl font-semibold transition-all duration-300 ${
                    selected
                      ? "border-secondary bg-secondary text-primary-dark"
                      : "border-white/10 bg-[#06152f] text-white/80 hover:border-secondary/40"
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
