"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function Menu() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const whatsappUrl = buildWhatsAppLink();

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }

      if (e.key === "Tab" && overlayRef.current) {
        const focusables = overlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [open]);

  return (
    <>
      {/* Fixed Menu pill at top-right: 10px radius, foliage-2 ground, bone text + two-line hamburger */}
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="site-menu-overlay"
        onClick={() => setOpen(true)}
        className="fixed top-5 right-5 sm:top-6 sm:right-6 z-50 inline-flex items-center gap-3 px-4 py-2.5 rounded-[10px] bg-foliage-2 text-bone text-[14px] hover:bg-foliage transition-colors duration-150 cursor-pointer shadow-none focus-visible:ring-2 focus-visible:ring-bone"
      >
        <span>Menu</span>
        <span aria-hidden="true" className="flex flex-col gap-[5px] w-5">
          <span className="block h-[1px] w-full bg-bone" />
          <span className="block h-[1px] w-full bg-bone" />
        </span>
      </button>

      {/* Full-screen olive overlay */}
      {open && (
        <div
          id="site-menu-overlay"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 bg-olive text-foliage flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
        >
          <div className="flex items-center justify-between pb-4 hairline-b">
            <div>
              <span className="text-[20px] font-medium tracking-[-0.01em] block">
                Swastik Acharya
              </span>
              <span className="font-mono text-[12px] text-foliage/80">
                Direct Merchant &middot; Counter Despatch
              </span>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] bg-foliage text-bone text-[14px] hover:bg-foliage-2 transition-colors duration-150 cursor-pointer"
            >
              <span>Close</span>
            </button>
          </div>

          <div className="my-auto py-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Nav links */}
            <nav aria-label="Primary" className="md:col-span-7 flex flex-col items-start gap-2">
              <Link
                href="#products"
                onClick={() => setOpen(false)}
                className="text-[44px] sm:text-[64px] font-medium leading-[1.05] tracking-[-0.03em] hover:text-foliage-2 transition-colors duration-150"
              >
                Products
              </Link>
              <Link
                href="#about"
                onClick={() => setOpen(false)}
                className="text-[44px] sm:text-[64px] font-medium leading-[1.05] tracking-[-0.03em] hover:text-foliage-2 transition-colors duration-150"
              >
                How to Order
              </Link>
              <Link
                href="#contact"
                onClick={() => setOpen(false)}
                className="text-[44px] sm:text-[64px] font-medium leading-[1.05] tracking-[-0.03em] hover:text-foliage-2 transition-colors duration-150"
              >
                Contact
              </Link>
            </nav>

            {/* Brands index panel inside menu */}
            <div className="md:col-span-5 border border-foliage/30 p-6 bg-olive-deep/20 flex flex-col gap-3 font-mono text-[13px]">
              <span className="uppercase text-[11px] tracking-wider text-foliage/80 font-semibold">
                Authorized Brand Lines
              </span>
              <div className="flex flex-col gap-1.5 text-foliage">
                <span>&bull; Godrej Locking Solutions</span>
                <span>&bull; Dorset Architectural Hardware</span>
                <span>&bull; Hettich German Fittings</span>
                <span>&bull; CenturyPly (Club Prime &amp; MR)</span>
                <span>&bull; Greenply Marine BWP</span>
                <span>&bull; Saburi Scout Gold Calibrated</span>
                <span>&bull; DDMR Commercial Plywood</span>
                <span>&bull; Pidilite Fevicol (Marine, SH, HeatX)</span>
                <span>&bull; Krivan Brass &amp; Hardware</span>
                <span>&bull; Slimline &amp; Nami Profiles</span>
              </div>
            </div>
          </div>

          <div className="pt-6 hairline-t flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-[15px] sm:text-[16px]">
            <div>
              <p className="text-[13px] text-foliage/80 uppercase font-mono">Counter Desk</p>
              <p>[address]</p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 pb-1 hairline-b hover:border-foliage transition-colors duration-150"
            >
              <span>Instant WhatsApp Inquiry</span>
              <span aria-hidden="true">&gt;</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
