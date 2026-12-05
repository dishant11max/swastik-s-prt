import Image from "next/image";
import { FestiveTreeStar } from "@/components/FestiveStar";

interface IntroPanelProps {
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
  photoSrc?: string;
  photoAlt?: string;
}

export function IntroPanel({
  onPrev,
  onNext,
  canPrev,
  canNext,
  photoSrc,
  photoAlt = "Swastik Acharya shopfront",
}: IntroPanelProps) {
  return (
    <section
      aria-label="Introduction"
      className="relative w-full shrink-0 lg:w-[46vw] lg:h-[100svh] snap-start bg-bg text-text flex flex-col justify-between py-12 px-[20px] md:p-8 lg:px-10 lg:pt-9 lg:pb-16 overflow-hidden"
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

      {/* Top-left: Wordmark & dealer strip (hidden on mobile; sticky header shows wordmark) */}
      <div className="relative z-10 hidden md:flex flex-col gap-1.5 animate-hero-in">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[20px] font-medium text-text tracking-[-0.01em]">
            Swastik Acharya
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-[12px] text-muted">
            <FestiveTreeStar className="w-6 h-8 text-text" />
            <span>Winter &apos;26</span>
          </span>
        </div>
        <span className="font-mono text-[12px] text-muted tracking-wide uppercase">
          Dealer &middot; Godrej &middot; Dorset &middot; Hettich &middot; CenturyPly &middot; Greenply &middot; Pidilite
        </span>
      </div>

      {/* Bottom area: label + headline left, Prev/Next controls right */}
      <div className="relative z-10 flex flex-col gap-5 mt-auto">
        <div className="max-w-[38rem]">
          <div className="flex items-center justify-between gap-3 mb-2 animate-hero-in">
            <p className="text-[14px] text-muted">
              Locks + timber + raw materials
            </p>
            <FestiveTreeStar className="md:hidden w-6 h-8 text-text shrink-0" />
          </div>
          <h1 className="font-medium text-text text-[2.25rem] leading-[1.1] md:text-[clamp(36px,4.8vw,78px)] md:leading-[0.98] tracking-[-0.03em] text-left animate-hero-in-delay-1">
            Locks, plywood and fittings, supplied directly.
          </h1>
          <p className="text-[16px] md:text-[14px] text-muted mt-3 leading-relaxed max-w-md animate-hero-in-delay-2">
            Direct stockist of Godrej locks, Century &amp; Saburi Scout Gold plywood, Hettich channels, Krivan hardware, and Fevicol adhesives.
          </p>
        </div>

        <div className="flex items-center justify-end md:justify-between pt-3 hairline-t animate-hero-in-delay-2">
          <span className="hidden md:inline font-mono text-[13px] text-muted">
            Scroll or swipe &rarr;
          </span>
          <div className="flex items-center gap-4 md:gap-6">
            <button
              type="button"
              onClick={onPrev}
              disabled={!canPrev}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[16px] md:text-[14px] text-text hover:text-muted disabled:opacity-40 transition-colors duration-150 cursor-pointer disabled:cursor-default"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={!canNext}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[16px] md:text-[14px] text-text hover:text-muted disabled:opacity-40 transition-colors duration-150 cursor-pointer disabled:cursor-default"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
