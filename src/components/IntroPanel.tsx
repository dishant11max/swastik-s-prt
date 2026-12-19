import Image from "next/image";
import { buildWhatsAppLink } from "@/lib/whatsapp";

interface IntroPanelProps {
  photoSrc?: string;
  photoAlt?: string;
}

export function IntroPanel({
  photoSrc,
  photoAlt = "Swastik Acharya shopfront",
}: IntroPanelProps) {
  const whatsappUrl = buildWhatsAppLink();

  return (
    <section
      aria-label="Introduction"
      className="relative w-full bg-bg text-text overflow-hidden"
    >
      {/* Optional real photo underneath with flat dark overlay at 70% opacity */}
      {photoSrc && (
        <>
          <Image
            src={photoSrc}
            alt={photoAlt}
            fill
            priority
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-bg/70"
          />
        </>
      )}

      {/* Top brand bar */}
      <header className="relative z-10 hairline-b px-[20px] md:px-10">
        <div className="max-w-7xl mx-auto py-4 md:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-6 animate-hero-in">
          <span className="text-[19px] md:text-[20px] font-medium text-text tracking-[-0.01em] shrink-0">
            Swastik Acharya
          </span>
          <span className="font-mono text-[11px] md:text-[12px] text-muted tracking-wide uppercase">
            Dealer &middot; Godrej &middot; Dorset &middot; Hettich &middot; CenturyPly &middot; Greenply &middot; Pidilite
          </span>
        </div>
      </header>

      {/* Hero body */}
      <div className="relative z-10 px-[20px] md:px-10 py-14 sm:py-16 md:py-24 lg:py-28">
        <div className="max-w-7xl mx-auto flex flex-col gap-6 md:gap-8">
          <div className="max-w-4xl">
            <p className="font-mono text-[12px] md:text-[13px] text-muted uppercase tracking-wider mb-3 md:mb-4 animate-hero-in">
              Locks &middot; Timber &middot; Raw materials
            </p>
            <h1 className="font-medium text-text text-[2.25rem] leading-[1.08] md:text-[clamp(44px,5.6vw,84px)] md:leading-[0.98] tracking-[-0.03em] text-left animate-hero-in-delay-1">
              Locks, plywood and fittings, supplied directly.
            </h1>
            <p className="text-[15px] md:text-[17px] text-muted mt-5 leading-relaxed max-w-2xl animate-hero-in-delay-2">
              Direct stockist of Godrej locks, Century &amp; Saburi Scout Gold plywood, Hettich channels, Krivan hardware, and Fevicol adhesives.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 animate-hero-in-delay-2">
            <a
              href="#products"
              className="inline-flex items-center justify-center min-h-[46px] px-6 py-2.5 bg-surface border border-border text-text text-[15px] font-medium hover:bg-bg transition-colors duration-150"
            >
              Browse products
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 bg-accent text-on-accent text-[15px] font-medium hover:opacity-90 active:scale-[0.99] transition-all duration-150"
            >
              <span>Order on WhatsApp</span>
              <span aria-hidden="true">&gt;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
