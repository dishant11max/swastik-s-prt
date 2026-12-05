export function HowToOrder() {
  const steps = [
    {
      number: "01",
      title: "Find the product",
      body: "Browse categories or the product index and note the item code.",
    },
    {
      number: "02",
      title: "Tap WhatsApp",
      body: "Open a direct message with the product name and code filled in.",
    },
    {
      number: "03",
      title: "Confirm price and delivery with us",
      body: "Verify stock availability, rate, and pickup or dispatch details.",
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="how-to-order-heading"
      className="bg-accent text-on-accent py-12 md:py-24 px-[20px] md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="pb-6 md:pb-8 border-b border-on-accent/30">
          <p className="text-[14px] text-on-accent/80 mb-2">Process</p>
          <h2
            id="how-to-order-heading"
            className="font-medium text-[2rem] md:text-[clamp(44px,5.5vw,96px)] leading-[1.05] md:leading-[1] tracking-[-0.02em]"
          >
            How to order
          </h2>
        </div>

        {/* Compact vertical list on mobile; 3-column grid on desktop */}
        <ol className="grid grid-cols-1 md:grid-cols-3 border-b border-on-accent/30 divide-y divide-on-accent/30 md:divide-y-0">
          {steps.map((step, idx) => (
            <li
              key={step.number}
              className={`py-4 md:py-10 flex items-baseline gap-4 md:block transition-opacity duration-150 hover:opacity-85 ${
                idx > 0 ? "md:pl-8" : ""
              } ${idx < steps.length - 1 ? "md:pr-8 md:border-r md:border-on-accent/30" : ""}`}
            >
              <span className="font-mono text-[14px] text-on-accent/80 shrink-0 md:block md:mb-4">
                {step.number}
              </span>
              <h3 className="text-[16px] md:text-[20px] font-medium leading-[1.3] md:mb-2">
                {step.title}
              </h3>
              <p className="hidden md:block text-[16px] leading-[1.5] text-on-accent/90">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
