import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/data/categories";
import { buildWhatsAppLink } from "@/lib/whatsapp";

interface CategoryPanelProps {
  category: Category;
  index: number;
  total: number;
  activeIndex: number;
  panelRef?: (el: HTMLElement | null) => void;
}

export function CategoryPanel({
  category,
  index,
  total,
  activeIndex,
  panelRef,
}: CategoryPanelProps) {
  const isOlive = category.theme === "olive";
  const groundClasses = isOlive
    ? "bg-olive text-foliage"
    : "bg-foliage text-bone";
  const photoBoxClasses = isOlive
    ? "bg-foliage-2 text-bone"
    : "bg-olive-deep text-foliage";

  const whatsappUrl = buildWhatsAppLink({
    name: category.name,
    code: category.code,
  });

  const isActive = activeIndex === index + 1;

  return (
    <article
      ref={panelRef}
      data-panel-index={index + 1}
      aria-label={category.name}
      className="w-full lg:w-[42vw] lg:shrink-0 lg:h-[100svh] min-h-[90svh] lg:min-h-0 snap-start flex flex-col"
    >
      {/* Top 58% height: photo (no overlay, no rounded corners) or flat tinted box with code in mono */}
      <div className="relative h-[44svh] lg:h-[58%] w-full overflow-hidden shrink-0">
        {category.image ? (
          <Image
            src={category.image}
            alt={category.imageAlt}
            fill
            className="object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={category.imageAlt}
            className={`w-full h-full flex flex-col items-center justify-center p-6 ${photoBoxClasses}`}
          >
            <span className="font-mono text-[11px] uppercase tracking-wider opacity-70 mb-1">Specification Plate</span>
            <span className="font-mono text-[16px] font-semibold">{category.code}</span>
          </div>
        )}
      </div>

      {/* Lower 42%: solid ground (alternate foliage / olive), padding 40px */}
      <div
        className={`flex-1 lg:h-[42%] p-6 sm:p-8 lg:p-[40px] flex flex-col justify-between ${groundClasses}`}
      >
        {/* Top row: Two-column list of 4 sub-links + Circular WhatsApp button top-right */}
        <div className="flex items-start justify-between gap-4 sm:gap-6">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 flex-1">
            {category.subLinks.map((sub) => (
              <li key={sub.label}>
                <Link
                  href={sub.href}
                  className="group flex items-center justify-between py-2.5 sm:py-[14px] text-[15px] sm:text-[16px] leading-[1.4] hairline-b hover:border-current transition-colors duration-150"
                >
                  <span className="truncate pr-2">{sub.label}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-[4px] shrink-0"
                  >
                    &gt;
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Circular button: 56px, 1px border, monochrome WhatsApp glyph */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Message on WhatsApp about ${category.name}`}
            className="w-[50px] h-[50px] sm:w-[56px] sm:h-[56px] shrink-0 rounded-full border border-current/40 hover:border-current flex items-center justify-center transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-current"
          >
            <svg
              aria-hidden="true"
              className="w-5 h-5 fill-current"
              viewBox="0 0 24 24"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
            </svg>
          </a>
        </div>

        {/* Bottom row: Category title + mono counter left, small descriptor right */}
        <div className="flex items-end justify-between gap-4 pt-4">
          <div>
            <h2 className="font-medium text-[clamp(36px,5.2vw,96px)] leading-[1] tracking-[-0.02em]">
              {category.name}
            </h2>
            <p className="font-mono text-[14px] mt-2" aria-current={isActive ? "step" : undefined}>
              {index + 1} / {total}
            </p>
          </div>
          <p className="text-[13px] sm:text-[14px] text-right font-medium max-w-[140px] sm:max-w-none">{category.descriptor}</p>
        </div>
      </div>
    </article>
  );
}
