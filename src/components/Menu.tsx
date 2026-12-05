"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CATEGORIES } from "@/data/categories";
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
      {/* Mobile sticky header: 56px max, solid --bg, no blur, quick section links + plain Menu button */}
      <header className="md:hidden sticky top-0 z-40 h-[56px] max-h-[56px] bg-bg border-b border-border px-[20px] flex items-center justify-between">
        <a
          href="#"
          className="inline-flex items-center gap-2 text-[17px] font-medium text-text tracking-[-0.01em] min-h-[44px]"
        >
          <span>Swastik Acharya</span>
        </a>
        <div className="flex items-center gap-3">
          <Link
            href="#products"
            className="min-h-[44px] px-1 inline-flex items-center text-[14px] text-muted hover:text-text"
          >
            Products
          </Link>
          <Link
            href="#contact"
            className="min-h-[44px] px-1 inline-flex items-center text-[14px] text-muted hover:text-text"
          >
            Contact
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="site-menu-overlay"
            onClick={() => setOpen(true)}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-end text-[15px] text-text font-medium cursor-pointer"
          >
            Menu
          </button>
        </div>
      </header>

      {/* Desktop fixed Menu pill at top-right */}
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="site-menu-overlay"
        onClick={() => setOpen(true)}
        className="hidden md:inline-flex fixed top-6 right-6 z-50 items-center gap-3 px-4 py-2.5 rounded-[10px] bg-surface text-text border border-border text-[14px] hover:bg-bg transition-colors duration-150 cursor-pointer shadow-none focus-visible:ring-2 focus-visible:ring-text"
      >
        <span>Menu</span>
        <span aria-hidden="true" className="flex flex-col gap-[5px] w-5">
          <span className="block h-[1px] w-full bg-text" />
          <span className="block h-[1px] w-full bg-text" />
        </span>
      </button>

      {/* Full-screen oxblood overlay with bone --on-accent text */}
      {open && (
        <div
          id="site-menu-overlay"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 bg-accent text-on-accent flex flex-col justify-between p-[20px] md:p-10 overflow-y-auto animate-menu-in"
        >
          <div className="flex items-center justify-between pb-4 border-b border-on-accent/30">
            <div>
              <span className="text-[20px] font-medium tracking-[-0.01em] block">
                Swastik Acharya
              </span>
              <span className="font-mono text-[13px] text-on-accent/80">
                Direct Merchant &middot; Counter Despatch
              </span>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-[10px] bg-bg text-text text-[14px] hover:bg-surface transition-colors duration-150 cursor-pointer"
            >
              <span>Close</span>
            </button>
          </div>

          <div className="my-auto py-6 md:py-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start md:items-center">
            {/* Primary Sections */}
            <nav aria-label="Primary" className="md:col-span-6 flex flex-col items-start gap-2">
              <span className="font-mono text-[12px] uppercase tracking-wider text-on-accent/70 mb-1">
                Sections
              </span>
              <Link
                href="#products"
                onClick={() => setOpen(false)}
                className="text-[32px] md:text-[56px] font-medium leading-[1.08] tracking-[-0.03em] hover:opacity-75 transition-opacity duration-150 min-h-[44px] flex items-center"
              >
                Products
              </Link>
              <Link
                href="#about"
                onClick={() => setOpen(false)}
                className="text-[32px] md:text-[56px] font-medium leading-[1.08] tracking-[-0.03em] hover:opacity-75 transition-opacity duration-150 min-h-[44px] flex items-center"
              >
                How to Order
              </Link>
              <Link
                href="#contact"
                onClick={() => setOpen(false)}
                className="text-[32px] md:text-[56px] font-medium leading-[1.08] tracking-[-0.03em] hover:opacity-75 transition-opacity duration-150 min-h-[44px] flex items-center"
              >
                Contact
              </Link>
            </nav>

            {/* Catalogue Categories + Brands index */}
            <div className="md:col-span-6 flex flex-col gap-5">
              <div className="border border-on-accent/30 p-5 bg-bg/10 flex flex-col gap-2">
                <span className="font-mono uppercase text-[12px] tracking-wider text-on-accent/80 font-medium mb-1">
                  Catalogue Departments
                </span>
                {CATEGORIES.map((cat, i) => (
                  <Link
                    key={cat.id}
                    href="#products"
                    onClick={() => {
                      window.dispatchEvent(
                        new CustomEvent("filter-category", {
                          detail: cat.filterCategory,
                        })
                      );
                      setOpen(false);
                    }}
                    className="flex items-center justify-between py-2 border-b border-on-accent/20 last:border-b-0 text-[15px] hover:opacity-75 transition-opacity min-h-[44px] md:min-h-0"
                  >
                    <span>
                      <span className="font-mono text-[12px] opacity-75 mr-2">
                        0{i + 1}
                      </span>
                      {cat.name}
                    </span>
                    <span aria-hidden="true">&gt;</span>
                  </Link>
                ))}
              </div>

              <div className="border border-on-accent/30 p-5 bg-bg/10 flex flex-col gap-2 font-mono text-[13px]">
                <span className="uppercase text-[12px] tracking-wider text-on-accent font-medium">
                  Authorized Brand Lines
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-on-accent/90">
                  <span>&bull; Godrej Locking</span>
                  <span>&bull; Dorset Hardware</span>
                  <span>&bull; Hettich Fittings</span>
                  <span>&bull; CenturyPly BWP/MR</span>
                  <span>&bull; Greenply Marine</span>
                  <span>&bull; Saburi Scout Gold</span>
                  <span>&bull; DDMR Plywood</span>
                  <span>&bull; Pidilite Fevicol</span>
                  <span>&bull; Krivan Hardware</span>
                  <span>&bull; Slimline &amp; Nami</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-on-accent/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[16px]">
            <span className="font-mono text-[13px] text-on-accent/80">
              Season&apos;s Greetings &middot; Winter 2026
            </span>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-bg text-text hover:bg-surface transition-colors duration-150"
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
