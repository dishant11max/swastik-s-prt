"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Category } from "@/data/categories";
import { IntroPanel } from "@/components/IntroPanel";
import { CategoryPanel } from "@/components/CategoryPanel";

interface HorizontalStripProps {
  categories: Category[];
  totalCategories: number;
}

export function HorizontalStrip({
  categories,
  totalCategories,
}: HorizontalStripProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrolledDown, setScrolledDown] = useState(false);

  const totalPanels = 1 + categories.length;

  const scrollToPanel = useCallback(
    (targetIdx: number) => {
      const container = containerRef.current;
      if (!container) return;

      const clamped = Math.max(0, Math.min(targetIdx, totalPanels - 1));
      if (clamped === 0) {
        container.scrollTo({ left: 0, behavior: "smooth" });
        setActiveIndex(0);
        return;
      }

      const panelEl = panelRefs.current[clamped - 1];
      if (panelEl) {
        container.scrollTo({ left: panelEl.offsetLeft, behavior: "smooth" });
        setActiveIndex(clamped);
      }
    },
    [totalPanels]
  );

  // Hide Folio badge when user scrolls down past the hero strip
  useEffect(() => {
    const handleScroll = () => {
      setScrolledDown(window.scrollY > 80);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // IntersectionObserver updates the active panel counter as panels scroll into view
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            const idxAttr = entry.target.getAttribute("data-panel-index");
            if (idxAttr) {
              setActiveIndex(Number(idxAttr));
            }
          }
        }
      },
      {
        root: container,
        threshold: 0.5,
      }
    );

    panelRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [categories.length]);

  // Arrow keys navigate horizontally when on desktop
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (window.innerWidth < 1024) return;
      if (e.key === "ArrowRight") {
        scrollToPanel(activeIndex + 1);
      } else if (e.key === "ArrowLeft") {
        scrollToPanel(activeIndex - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, scrollToPanel]);

  return (
    <div className="relative w-full">
      {/* Desktop Horizontal Scroll Progress Indicator — hidden on mobile and fades out on vertical scroll */}
      <div
        className={`hidden md:block absolute bottom-5 left-10 z-40 font-mono text-[13px] text-text bg-surface border border-border px-3 py-1.5 rounded-[1px] transition-opacity duration-200 pointer-events-none ${
          scrolledDown ? "opacity-0" : "opacity-100"
        }`}
      >
        <span>Folio {activeIndex === 0 ? "Intro" : `${activeIndex} / ${totalCategories}`}</span>
      </div>

      <div
        ref={containerRef}
        aria-label="Catalogue strip"
        className="w-full flex flex-row overflow-x-auto snap-x snap-mandatory lg:h-[100svh] strip-scroll scroll-smooth"
      >
        <IntroPanel
          onPrev={() => scrollToPanel(activeIndex - 1)}
          onNext={() => scrollToPanel(activeIndex + 1)}
          canPrev={activeIndex > 0}
          canNext={activeIndex < totalPanels - 1}
        />

        {categories.map((category, idx) => (
          <CategoryPanel
            key={category.id}
            category={category}
            index={idx}
            total={totalCategories}
            activeIndex={activeIndex}
            panelRef={(el) => {
              panelRefs.current[idx] = el;
            }}
          />
        ))}
      </div>
    </div>
  );
}
