"use client";

import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi2";
import { detailPreviewIcons, serviceDetails } from "./servicesData";
import useReveal from "./useReveal";

function DetailAccordion({
  question,
  answer,
  open,
  onToggle,
}: {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="overflow-hidden rounded-[1.4rem] border border-white/10 bg-white/5">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-lg font-semibold text-white transition-colors duration-300 hover:text-secondary-light"
      >
        <span>{question}</span>
        <FiChevronDown
          size={22}
          className={`shrink-0 transition-transform duration-300 ${
            open ? "rotate-180 text-secondary" : "text-white/60"
          }`}
        />
      </button>

      <div
        className={`grid transition-all duration-300 ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-base leading-8 text-white/65">{answer}</p>
        </div>
      </div>
    </div>
  );
}

function DetailVisual({
  gradient,
  title,
}: {
  gradient: string;
  title: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#07122d] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.2)]">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-95`} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_32%)]" />

      <div className="relative flex h-full min-h-[420px] flex-col justify-between rounded-[1.5rem] border border-white/15 bg-black/10 p-6 backdrop-blur-[2px]">
        <div className="flex items-center justify-between text-secondary">
          <span className="text-xs uppercase tracking-[0.35em]">Preview</span>
          <HiOutlineSparkles size={18} />
        </div>

        <div className="space-y-5">
          <div className="rounded-[1.5rem] border border-white/10 bg-[#f3e7c3] px-6 py-7 text-left text-primary-dark shadow-lg">
            <p className="text-sm uppercase tracking-[0.28em] text-primary-dark/70">
              Experiencia
            </p>
            <h4 className="mt-3 text-3xl font-semibold">{title}</h4>
            <p className="mt-4 text-base leading-7 text-primary-dark/75">
              Una guia clara para leer tu energia, entender procesos actuales y
              tomar decisiones con mas conciencia.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {detailPreviewIcons.map((Icon, index) => (
              <div
                key={index}
                className="flex h-24 items-center justify-center rounded-[1.25rem] border border-white/10 bg-white/10 text-secondary backdrop-blur-sm"
              >
                <Icon size={30} />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[1.5rem] border border-white/10 bg-[#07122d]/70 px-5 py-4 text-sm leading-7 text-white/70">
          Sesion online, mirada personalizada y acompanamiento simbolico para
          integrar lo que el cielo te esta mostrando hoy.
        </div>
      </div>
    </div>
  );
}

function DetailSection({
  detail,
  index,
}: {
  detail: (typeof serviceDetails)[number];
  index: number;
}) {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.15);
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <article
      ref={ref}
      className={`grid gap-10 rounded-[2.5rem] border border-white/8 px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-[1.1fr_0.9fr] ${
        isVisible ? "animate-fade-in-up" : "opacity-0"
      }`}
      style={{
        animationDelay: `${index * 120}ms`,
        background:
          index % 2 === 0
            ? "linear-gradient(135deg, rgba(4,12,35,0.96), rgba(6,14,38,0.92))"
            : "linear-gradient(135deg, rgba(110,42,130,0.96), rgba(181,63,180,0.92))",
      }}
    >
      <div className="flex flex-col justify-center">
        <div className="mb-4 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.28em] text-secondary">
          <HiOutlineSparkles size={16} />
          {detail.label}
        </div>

        <h3 className="text-4xl font-light leading-tight text-accent-cream">
          {detail.title}
        </h3>

        <div className="mt-8 space-y-6 text-lg leading-9 text-white/70">
          {detail.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-10 space-y-4">
          {detail.faqs.map((faq, faqIndex) => (
            <DetailAccordion
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
              open={openIndex === faqIndex}
              onToggle={() =>
                setOpenIndex((current) => (current === faqIndex ? -1 : faqIndex))
              }
            />
          ))}
        </div>
      </div>

      <DetailVisual gradient={detail.gradient} title={detail.title} />
    </article>
  );
}

export default function ServicesDetails() {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.15);

  return (
    <section
      id="detalle-servicios"
      className="relative overflow-hidden bg-[#02091d] py-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,168,67,0.08),transparent_34%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`mx-auto mb-16 max-w-3xl text-center ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <h2 className="text-4xl font-light text-accent-cream sm:text-5xl">
            Detalles de nuestros <span className="text-secondary">servicios</span>
          </h2>
          <p className="mt-5 text-lg leading-8 text-white/60">
            Conoce en profundidad como trabajamos cada lectura y que necesitas
            para vivir la experiencia completa.
          </p>
        </div>

        <div className="space-y-10">
          {serviceDetails.map((detail, index) => (
            <DetailSection key={detail.title} detail={detail} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
