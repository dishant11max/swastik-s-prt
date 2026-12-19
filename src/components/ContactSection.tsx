import { buildWhatsAppLink } from "@/lib/whatsapp";

export function ContactSection() {
  const whatsappUrl = buildWhatsAppLink();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-cream text-on-cream py-12 md:py-24 px-[20px] md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="pb-6 md:pb-8 border-b border-on-cream/25">
          <p className="text-[14px] text-muted-on-cream mb-2">Shop</p>
          <h2
            id="contact-heading"
            className="font-medium text-[2rem] md:text-[clamp(44px,5.5vw,96px)] leading-[1.05] md:leading-[1] tracking-[-0.02em]"
          >
            Contact
          </h2>
        </div>

        <div className="py-8 md:py-12 border-b border-on-cream/25 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-md space-y-2">
            <p className="text-[16px] md:text-[20px] leading-[1.45] text-on-cream">
              Message directly on WhatsApp for rates, stock availability, or counter pickup.
            </p>
            <p className="font-mono text-[14px] text-muted-on-cream">
              WhatsApp / Call: +91 99376 44276
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-accent text-on-accent font-medium min-h-[48px] px-7 py-3 text-[16px] hover:opacity-90 active:scale-[0.99] transition-all duration-150 shrink-0"
          >
            <span>Message on WhatsApp</span>
            <span aria-hidden="true">&gt;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
