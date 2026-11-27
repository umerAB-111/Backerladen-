"use client";

import { useEffect, useState } from "react";

export default function DigitalClock() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    // Initial setzen bei Mount
    setTime(new Date());

    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Formatierungen
  const hours = time ? time.getHours().toString().padStart(2, "0") : "--";
  const minutes = time ? time.getMinutes().toString().padStart(2, "0") : "--";
  const seconds = time ? time.getSeconds().toString().padStart(2, "0") : "--";

  const dateString = time
    ? time.toLocaleDateString("de-DE", {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "Lädt...";

  // Status Bäckerei-Öffnungszeiten berechnen
  let isOpen = false;
  let statusText = "Geschlossen · Ofenfrisch ab 06:00";

  if (time) {
    const currentHour = time.getHours();
    const currentMin = time.getMinutes();
    const day = time.getDay(); // 0 = Sonntag, 6 = Samstag

    if (day >= 1 && day <= 5) {
      // Mo - Fr: 06:00 - 18:00
      isOpen = currentHour >= 6 && currentHour < 18;
      statusText = isOpen ? "Jetzt geöffnet · Frisches Brot da" : "Geschlossen · Morgen ab 06:00";
    } else if (day === 6) {
      // Sa: 06:00 - 13:00
      isOpen = currentHour >= 6 && currentHour < 13;
      statusText = isOpen ? "Jetzt geöffnet · Frische Brötchen" : "Geschlossen · Sonntag ab 08:00";
    } else {
      // So: 08:00 - 11:00
      isOpen = currentHour >= 8 && currentHour < 11;
      statusText = isOpen ? "Jetzt geöffnet · Sonntagsfrühstück" : "Geschlossen · Montag ab 06:00";
    }
  }

  return (
    <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white/90 dark:bg-dark/90 backdrop-blur-md px-6 py-3.5 rounded-2xl border border-sand/60 shadow-lg shadow-primary/5">
      {/* Status Indikator (Grün oder Warm-Orange) */}
      <div className="flex items-center gap-2.5">
        <span className="relative flex h-3 w-3">
          {isOpen && (
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-light opacity-75" />
          )}
          <span
            className={`relative inline-flex rounded-full h-3 w-3 ${
              isOpen ? "bg-secondary" : "bg-primary-light"
            }`}
          />
        </span>
        <div className="text-left">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted">
            Backstuben-Status
          </p>
          <p className="text-xs font-semibold text-dark dark:text-white">
            {statusText}
          </p>
        </div>
      </div>

      <div className="hidden sm:block w-px h-8 bg-sand/40" />

      {/* Digitale Zeitanzeige */}
      <div className="flex items-center gap-2">
        <div className="bg-dark text-white dark:bg-black/40 px-3 py-1.5 rounded-xl font-mono text-xl sm:text-2xl font-bold tracking-wider shadow-inner border border-white/10 flex items-center gap-0.5">
          <span>{hours}</span>
          <span className="text-primary-light animate-pulse">:</span>
          <span>{minutes}</span>
          <span className="text-primary-light animate-pulse">:</span>
          <span className="text-sm sm:text-base text-primary-light font-normal">{seconds}</span>
        </div>

        <div className="text-left pl-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-primary block">
            Live Zeit
          </span>
          <span className="text-xs text-muted font-medium">
            {dateString}
          </span>
        </div>
      </div>
    </div>
  );
}
