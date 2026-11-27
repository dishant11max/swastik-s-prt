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
        className="fixed top-6 right-6 z-50 inline-flex items-center gap-3 px-4 py-2.5 rounded-[10px] bg-foliage-2 text-bone text-[14px] hover:bg-foliage transition-colors duration-150 cursor-pointer"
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
          className="fixed inset-0 z-50 bg-olive text-foliage flex flex-col justify-between p-6 sm:p-10"
        >
          <div className="flex items-center justify-between">
            <span className="text-[20px] font-medium tracking-[-0.01em]">
              Swastik Acharya
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-foliage text-bone text-[14px] hover:bg-foliage-2 transition-colors duration-150 cursor-pointer"
            >
              <span>Close</span>
            </button>
          </div>

          <nav aria-label="Primary" className="flex flex-col items-start gap-2 my-auto">
            <Link
              href="#products"
              onClick={() => setOpen(false)}
              className="text-[48px] sm:text-[64px] font-medium leading-[1.05] tracking-[-0.03em] hover:text-foliage-2 transition-colors duration-150"
            >
              Products
            </Link>
            <Link
              href="#about"
              onClick={() => setOpen(false)}
              className="text-[48px] sm:text-[64px] font-medium leading-[1.05] tracking-[-0.03em] hover:text-foliage-2 transition-colors duration-150"
            >
              About
            </Link>
            <Link
              href="#contact"
              onClick={() => setOpen(false)}
              className="text-[48px] sm:text-[64px] font-medium leading-[1.05] tracking-[-0.03em] hover:text-foliage-2 transition-colors duration-150"
            >
              Contact
            </Link>
          </nav>

          <div className="pt-6 hairline-t flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-[16px]">
            <div>
              <p className="text-[14px] text-foliage/80">Address</p>
              <p>[address]</p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 pb-1 hairline-b hover:border-foliage transition-colors duration-150"
            >
              <span>Message on WhatsApp</span>
              <span aria-hidden="true">&gt;</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
