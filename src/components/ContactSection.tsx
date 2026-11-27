import { buildWhatsAppLink } from "@/lib/whatsapp";

export function ContactSection() {
  const whatsappUrl = buildWhatsAppLink();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-bone text-foliage py-16 sm:py-24 px-6 sm:px-10 section-enter"
    >
      <div className="max-w-7xl mx-auto">
        <div className="pb-8 hairline-b">
          <p className="text-[14px] text-foliage/80 mb-2">Shop</p>
          <h2
            id="contact-heading"
            className="font-medium text-[clamp(44px,5.5vw,96px)] leading-[1] tracking-[-0.02em]"
          >
            Contact
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-10 hairline-b">
          <div>
            <p className="text-[14px] text-foliage/80 mb-2">Address</p>
            <p className="text-[16px] leading-[1.5]">[address]</p>
          </div>

          <div>
            <p className="text-[14px] text-foliage/80 mb-2">Hours</p>
            <p className="text-[16px] leading-[1.5]">[hours]</p>
          </div>

          <div>
            <p className="text-[14px] text-foliage/80 mb-2">Phone</p>
            <p className="font-mono text-[16px] leading-[1.5]">[phone]</p>
          </div>

          <div className="flex flex-col items-start gap-3">
            <a
              href="[map link]"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 pb-1 hairline-b hover:border-foliage transition-colors duration-150 text-[16px]"
            >
              <span>[Map link]</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-[4px]"
              >
                &gt;
              </span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 pb-1 hairline-b hover:border-foliage transition-colors duration-150 text-[16px]"
            >
              <span>Message on WhatsApp</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-[4px]"
              >
                &gt;
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
