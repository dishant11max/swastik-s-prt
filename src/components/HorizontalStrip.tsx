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

  // IntersectionObserver updates the active panel counter as panels scroll into view
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
            const idxAttr = entry.target.getAttribute("data-panel-index");
            if (idxAttr) {
              setActiveIndex(Number(idxAttr));
            }
          }
        }
      },
      {
        root: container,
        threshold: 0.55,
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
    <div
      ref={containerRef}
      aria-label="Catalogue strip"
      className="w-full flex flex-col lg:flex-row lg:overflow-x-auto lg:snap-x lg:snap-mandatory lg:h-[100svh] strip-scroll"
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
  );
}
