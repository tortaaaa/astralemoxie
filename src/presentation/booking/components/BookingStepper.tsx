import { FiCheck } from "react-icons/fi";

import type { BookingStepItem } from "./bookingData";

export default function BookingStepper({
  currentStep,
  steps,
}: {
  currentStep: number;
  steps: BookingStepItem[];
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-4">
      {steps.map((step, index) => {
        const isComplete = currentStep > step.number;
        const isCurrent = currentStep === step.number;
        const isUpcoming = currentStep < step.number;

        return (
          <div key={step.number} className="relative">
            {index < steps.length - 1 ? (
              <div
                className={`absolute left-[3.25rem] right-[-1.5rem] top-5 hidden h-[2px] sm:block ${
                  isComplete ? "bg-secondary" : "bg-[#173057]"
                }`}
              />
            ) : null}

            <div className="flex items-center gap-4">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full border text-base font-semibold ${
                  isComplete
                    ? "border-secondary bg-secondary text-primary-dark"
                    : isCurrent
                      ? "border-secondary text-secondary"
                      : "border-[#173057] bg-[#0d2040] text-white/70"
                }`}
              >
                {isComplete ? <FiCheck size={16} /> : step.number}
              </div>
              <div>
                <p
                  className={`text-lg font-medium ${
                    isCurrent || isComplete ? "text-white" : "text-white/50"
                  }`}
                >
                  {step.label}
                </p>
                <p className="text-sm text-white/35">
                  {isUpcoming ? "Pendiente" : isCurrent ? "Actual" : "Listo"}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
