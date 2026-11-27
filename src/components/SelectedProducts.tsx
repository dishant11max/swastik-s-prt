import Image from "next/image";
import { PRODUCTS } from "@/data/products";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function SelectedProducts() {
  return (
    <section
      id="products"
      aria-labelledby="selected-products-heading"
      className="bg-foliage text-bone py-16 sm:py-24 px-6 sm:px-10 hairline-t section-enter"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 hairline-b">
          <div>
            <p className="text-[14px] text-olive mb-2">Catalogue index</p>
            <h2
              id="selected-products-heading"
              className="font-medium text-[clamp(44px,5.5vw,96px)] leading-[1] tracking-[-0.02em]"
            >
              Selected products
            </h2>
          </div>
          <p className="font-mono text-[14px] text-bone/80">
            {PRODUCTS.length} items
          </p>
        </div>

        {/* 1px-ruled index list, NOT a card grid */}
        <ul className="divide-y divide-bone/40 hairline-b">
          {PRODUCTS.map((product) => {
            const whatsappUrl = buildWhatsAppLink({
              name: product.name,
              code: product.code,
            });

            return (
              <li
                key={product.id}
                className="flex items-center justify-between gap-4 sm:gap-6 py-4 px-2 sm:px-4 hover:bg-foliage-2 transition-colors duration-150"
              >
                <div className="flex items-center gap-4 sm:gap-6 min-w-0 flex-1">
                  {/* Small 80x80 thumbnail: photo or flat tinted box with code in mono */}
                  <div className="relative w-[80px] h-[80px] shrink-0 bg-foliage-2 overflow-hidden flex items-center justify-center">
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <span className="font-mono text-[12px] text-bone/90 text-center px-1">
                        {product.code}
                      </span>
                    )}
                  </div>

                  {/* Product details */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-1 md:gap-6 items-baseline flex-1 min-w-0">
                    <span className="md:col-span-5 text-[16px] leading-[1.5] text-bone truncate">
                      {product.name}
                    </span>
                    <span className="md:col-span-4 text-[14px] text-olive truncate">
                      {product.brand}
                    </span>
                    <span className="md:col-span-3 font-mono text-[14px] text-bone/80">
                      {product.code}
                    </span>
                  </div>
                </div>

                {/* WhatsApp circle button at far right (min 44x44) */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ask about ${product.name} on WhatsApp`}
                  className="w-[44px] h-[44px] min-w-[44px] min-h-[44px] shrink-0 rounded-full border border-bone/40 hover:border-bone hover:bg-foliage flex items-center justify-center text-bone transition-colors duration-150"
                >
                  <svg
                    aria-hidden="true"
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                  </svg>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
