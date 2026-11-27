"use client";

import React, { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
  tag?: string;
}

const defaultFaqs: FAQItem[] = [
  {
    question: "Was bedeutet 'echte Vorteig- und Sauerteigführung'?",
    answer: "Unsere Teige reifen zwischen 24 und 48 Stunden. In dieser Zeit bauen natürliche Mikroorganismen die schwer verdaulichen Zuckerstoffe (FODMAPs) ab. Das Brot wird dadurch unvergleichlich aromatisch, saftig und bekömmlich.",
    tag: "Handwerk",
  },
  {
    question: "Kann ich Brot oder Brötchen für das Wochenende vorbestellen?",
    answer: "Ja, sehr gerne! Vorbestellungen nehmen wir telefonisch oder direkt im Laden bis Freitagmittag entgegen. So stellen wir sicher, dass Ihre Lieblingssorten ofenfrisch bereitstehen.",
    tag: "Service",
  },
  {
    question: "Verwendet ihr künstliche Backzusätze oder Enzyme?",
    answer: "Nein, niemals. Unsere Zutatenliste ist transparent und pur: Mehl aus regionalen Mühlen, reines Wasser, Salz, Natursauerteig oder Hefe. Keine Geschmacksverstärker, keine chemischen Emulgatoren.",
    tag: "100% Natürlich",
  },
  {
    question: "Gibt es auch Dinkel- oder Vollkornalternativen?",
    answer: "Ja, wir führen reines 100% Bio-Dinkelbrot, Dinkelbrötchen und rustikales Roggenvollkorn. Alle Produkte sind klar gekennzeichnet.",
    tag: "Sortiment",
  },
];

/**
 * Accessible Accordion (Inspired by Radix UI / shadcn & DaisyUI)
 * High keyboard navigation accessibility (a11y) with smooth transition mechanics.
 */
export default function AccessibleAccordion({ faqs = defaultFaqs }: { faqs?: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="w-full space-y-4">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const headerId = `faq-header-${idx}`;

        return (
          <div
            key={faq.question}
            className={`border rounded-2xl transition-all duration-300 ${
              isOpen
                ? "bg-white border-primary/30 shadow-md shadow-primary/5"
                : "bg-white/70 border-sand/70 hover:border-sand hover:bg-white"
            }`}
          >
            <h3>
              <button
                type="button"
                id={headerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(idx)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary rounded-2xl"
              >
                <div className="flex items-center gap-3">
                  {faq.tag && (
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-cream text-muted shrink-0">
                      {faq.tag}
                    </span>
                  )}
                  <span className="font-serif text-lg sm:text-xl text-dark font-medium">
                    {faq.question}
                  </span>
                </div>
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border border-sand transition-transform duration-300 ${
                    isOpen ? "rotate-180 bg-primary text-white border-primary" : "text-muted bg-cream/50"
                  }`}
                  aria-hidden="true"
                >
                  ↓
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              hidden={!isOpen}
              className={`px-6 pb-6 pt-1 text-sm sm:text-base text-muted leading-relaxed transition-all duration-300 ${
                isOpen ? "block opacity-100" : "hidden opacity-0"
              }`}
            >
              <div className="pt-2 border-t border-cream/70">
                {faq.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
