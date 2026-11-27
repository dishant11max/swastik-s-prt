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
      className="bg-olive text-foliage py-16 sm:py-24 px-6 sm:px-10 section-enter"
    >
      <div className="max-w-7xl mx-auto">
        <div className="pb-8 hairline-b">
          <p className="text-[14px] text-foliage/80 mb-2">Process</p>
          <h2
            id="how-to-order-heading"
            className="font-medium text-[clamp(44px,5.5vw,96px)] leading-[1] tracking-[-0.02em]"
          >
            How to order
          </h2>
        </div>

        {/* Three numbered steps in one row separated by hairlines, text only, no icons */}
        <ol className="grid grid-cols-1 md:grid-cols-3 hairline-b">
          {steps.map((step, idx) => (
            <li
              key={step.number}
              className={`py-8 md:py-10 ${
                idx > 0 ? "hairline-t md:border-t-0 md:pl-8" : ""
              } ${idx < steps.length - 1 ? "md:pr-8 md:hairline-r" : ""}`}
            >
              <span className="font-mono text-[14px] text-foliage/80 block mb-4">
                {step.number}
              </span>
              <h3 className="text-[20px] font-medium leading-[1.3] mb-2">
                {step.title}
              </h3>
              <p className="text-[16px] leading-[1.5] text-foliage/90">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
