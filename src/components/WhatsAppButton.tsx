"use client";

import { useState } from "react";

interface WhatsAppButtonProps {
  phoneNumber?: string;
  defaultMessage?: string;
}

export default function WhatsAppButton({
  phoneNumber = "491234567890",
  defaultMessage = "Hallo Bäckerladen-Team! Ich möchte gerne eine Vorbestellung aufgeben:",
}: WhatsAppButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState(defaultMessage);

  const encodedUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(customMsg)}`;

  return (
    <aside aria-label="WhatsApp Vorbestellung" className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Quick Popup Dialog */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 rounded-3xl bg-white dark:bg-[#1E1510] border border-sand/70 shadow-2xl p-5 text-dark dark:text-white animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center justify-between pb-3 border-b border-cream">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center font-bold text-lg shadow-sm">
                💬
              </span>
              <div>
                <h4 className="font-serif font-bold text-sm leading-tight">Backstuben-Direktkontakt</h4>
                <p className="text-[11px] text-muted dark:text-muted/80">Antwortet in der Regel sofort</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-muted hover:text-dark dark:hover:text-white p-1 rounded-full text-xs font-bold"
              aria-label="Schließen"
            >
              ✕
            </button>
          </div>

          <div className="mt-3">
            <label htmlFor="wa-message-input" className="block text-[11px] font-bold uppercase tracking-wider text-muted mb-1.5">
              Ihre Nachricht / Vorbestellung:
            </label>
            <textarea
              id="wa-message-input"
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              rows={3}
              className="w-full text-xs rounded-xl border border-sand/80 bg-background dark:bg-black/30 p-2.5 focus:outline-none focus:border-primary text-foreground resize-none leading-relaxed"
              placeholder="z.B. 1x Bauernbrot & 5x Laugenbrötchen für morgen 9 Uhr..."
            />
          </div>

          <a
            href={encodedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 w-full py-2.5 px-4 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs uppercase tracking-wider rounded-full flex items-center justify-center gap-2 transition-transform duration-200 hover:scale-[1.02] shadow-md shadow-[#25D366]/20"
          >
            <span>In WhatsApp öffnen</span>
            <span>→</span>
          </a>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-2.5 px-4 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-xl shadow-[#25D366]/30 transition-all duration-300 hover:scale-105 active:scale-95"
        aria-label="WhatsApp Vorbestellung öffnen"
      >
        <span className="text-xl">💬</span>
        <span className="text-xs font-bold tracking-wide hidden sm:inline">
          Vorbestellen per WhatsApp
        </span>
      </button>
    </aside>
  );
}
