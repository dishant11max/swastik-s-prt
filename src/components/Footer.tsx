import Link from "next/link";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function Footer() {
  const whatsappUrl = buildWhatsAppLink();

  return (
    <footer className="bg-foliage text-bone pt-16 sm:pt-24 pb-10 px-6 sm:px-10 overflow-hidden">
      <div className="w-full">
        {/* Wordmark set huge across full width (~14vw) */}
        <p className="font-medium text-bone text-[12.5vw] leading-[0.88] tracking-[-0.04em] whitespace-nowrap select-none pb-10 hairline-b">
          Swastik Acharya
        </p>

        {/* Small links and copyright below */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-[14px]">
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            <Link
              href="#products"
              className="hover:text-olive transition-colors duration-150"
            >
              Products
            </Link>
            <Link
              href="#about"
              className="hover:text-olive transition-colors duration-150"
            >
              About
            </Link>
            <Link
              href="#contact"
              className="hover:text-olive transition-colors duration-150"
            >
              Contact
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-olive transition-colors duration-150"
            >
              WhatsApp
            </a>
          </nav>

          <div className="flex flex-wrap items-center gap-6 text-bone/80">
            <span>[GST number]</span>
            <span>&copy; 2026 Swastik Acharya</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
