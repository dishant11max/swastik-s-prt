import Image from "next/image";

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
      className="relative w-full lg:w-[46vw] lg:shrink-0 lg:h-[100svh] min-h-[90svh] lg:min-h-0 snap-start bg-foliage text-bone flex flex-col justify-between p-6 sm:p-10 overflow-hidden"
    >
      {/* Optional real photo underneath with flat foliage overlay at 70% opacity */}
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
            className="absolute inset-0 bg-foliage/70"
          />
        </>
      )}

      {/* Top-left: Wordmark */}
      <div className="relative z-10">
        <span className="text-[20px] font-medium text-bone tracking-[-0.01em]">
          Swastik Acharya
        </span>
      </div>

      {/* Bottom area: label + headline left, Prev/Next controls right */}
      <div className="relative z-10 flex flex-col gap-8 mt-auto">
        <div className="max-w-[38rem]">
          <p className="text-[14px] text-olive mb-4">
            Locks + raw materials
          </p>
          <h1 className="font-medium text-bone text-[clamp(48px,7.2vw,120px)] leading-[0.95] tracking-[-0.03em] text-left">
            Locks and raw materials, supplied directly.
          </h1>
        </div>

        <div className="flex items-center justify-end gap-6 pt-4 hairline-t">
          <button
            type="button"
            onClick={onPrev}
            disabled={!canPrev}
            className="text-[14px] text-bone hover:text-olive disabled:opacity-40 transition-colors duration-150 cursor-pointer disabled:cursor-default py-1"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={!canNext}
            className="text-[14px] text-bone hover:text-olive disabled:opacity-40 transition-colors duration-150 cursor-pointer disabled:cursor-default py-1"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
