import Link from "next/link";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { FestiveTreeStar } from "@/components/FestiveStar";

export function Footer() {
  const whatsappUrl = buildWhatsAppLink();

  return (
    <footer className="bg-bg text-text pt-12 md:pt-24 pb-10 px-[20px] md:px-10 overflow-hidden hairline-t">
      <div className="w-full max-w-7xl mx-auto">
        {/* Wordmark scaled with clamp so it never wraps or overflows on 360px */}
        <p className="font-medium text-text text-[clamp(2rem,10.5vw,180px)] leading-[0.88] tracking-[-0.04em] whitespace-nowrap select-none pb-8 md:pb-10 hairline-b">
          Swastik Acharya
        </p>

        {/* Brands marquee line (hidden on mobile) */}
        <div className="hidden md:flex py-6 hairline-b font-mono text-[13px] text-muted flex-wrap items-center gap-x-4 gap-y-2 uppercase tracking-wider">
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

        {/* Links (2-column grid on mobile) and copyright below */}
        <div className="pt-6 md:pt-8 flex flex-col md:flex-row md:items-center justify-between gap-6 text-[16px] md:text-[14px]">
          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-4 gap-y-1 md:flex md:flex-wrap md:items-center md:gap-6">
            <Link
              href="#products"
              className="min-h-[44px] md:min-h-0 flex items-center hover:text-muted transition-colors duration-150"
            >
              Products Catalogue
            </Link>
            <Link
              href="#about"
              className="min-h-[44px] md:min-h-0 flex items-center hover:text-muted transition-colors duration-150"
            >
              How to Order
            </Link>
            <Link
              href="#contact"
              className="min-h-[44px] md:min-h-0 flex items-center hover:text-muted transition-colors duration-150"
            >
              Contact Desk
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] md:min-h-0 flex items-center hover:text-muted transition-colors duration-150"
            >
              WhatsApp Enquiry
            </a>
          </nav>

          <div className="flex flex-wrap items-center gap-6 text-muted font-mono text-[13px]">
            <span className="hidden md:inline">GST: Available on counter</span>
            <span className="inline-flex items-center gap-2">
              <FestiveTreeStar className="w-5 h-6 text-text" />
              <span>Season&apos;s Greetings</span>
            </span>
            <span>&copy; 2026 Swastik Acharya. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
