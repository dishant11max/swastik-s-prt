import Link from "next/link";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function Footer() {
  const whatsappUrl = buildWhatsAppLink();

  return (
    <footer className="bg-foliage text-bone pt-16 sm:pt-24 pb-12 px-6 sm:px-10 overflow-hidden hairline-t">
      <div className="w-full max-w-7xl mx-auto">
        {/* Wordmark set huge across full width (~12.5vw) */}
        <p className="font-medium text-bone text-[clamp(44px,12.5vw,180px)] leading-[0.88] tracking-[-0.04em] whitespace-nowrap select-none pb-10 hairline-b">
          Swastik Acharya
        </p>

        {/* Brands marquee line */}
        <div className="py-6 hairline-b font-mono text-[12px] text-olive flex flex-wrap items-center gap-x-4 gap-y-2 uppercase tracking-wider">
          <span>Deals in:</span>
          <span>Godrej Locking</span>
          <span>&middot;</span>
          <span>Dorset Hardware</span>
          <span>&middot;</span>
          <span>Hettich Germany</span>
          <span>&middot;</span>
          <span>CenturyPly</span>
          <span>&middot;</span>
          <span>Greenply Marine</span>
          <span>&middot;</span>
          <span>Saburi Scout Gold</span>
          <span>&middot;</span>
          <span>DDMR MR Boards</span>
          <span>&middot;</span>
          <span>Pidilite Fevicol</span>
          <span>&middot;</span>
          <span>Krivan</span>
          <span>&middot;</span>
          <span>Slimline Profiles</span>
          <span>&middot;</span>
          <span>Nami Fittings</span>
        </div>

        {/* Small links and copyright below */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-[14px]">
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            <Link
              href="#products"
              className="hover:text-olive transition-colors duration-150"
            >
              Products Catalogue
            </Link>
            <Link
              href="#about"
              className="hover:text-olive transition-colors duration-150"
            >
              How to Order
            </Link>
            <Link
              href="#contact"
              className="hover:text-olive transition-colors duration-150"
            >
              Contact Desk
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-olive transition-colors duration-150"
            >
              WhatsApp Enquiry
            </a>
          </nav>

          <div className="flex flex-wrap items-center gap-6 text-bone/80 font-mono text-[12px]">
            <span>[GST: Available on counter]</span>
            <span>&copy; 2026 Swastik Acharya. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
