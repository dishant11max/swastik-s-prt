"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { PRODUCTS } from "@/data/products";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const CATEGORY_FILTERS = [
  { label: "All Items", value: "ALL" },
  { label: "Locks & Security (Godrej & Dorset)", value: "Locks & Security" },
  { label: "Plywood & Timber (Century, Green, Saburi, DDMR)", value: "Plywood & Timber" },
  { label: "Hardware (Hettich, Krivan)", value: "Hardware & Fittings" },
  { label: "Adhesives (Pidilite Fevicol)", value: "Adhesives & Chemicals" },
  { label: "Profiles (Slimline, Nami)", value: "Profiles & Raw Stock" },
];

export function SelectedProducts() {
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "ALL" || product.category === selectedCategory;

      const query = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.code.toLowerCase().includes(query) ||
        product.specification.toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section
      id="products"
      aria-labelledby="selected-products-heading"
      className="bg-foliage text-bone py-16 sm:py-24 px-6 sm:px-10 hairline-t section-enter"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header with Title and Counter */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 hairline-b">
          <div>
            <p className="text-[14px] text-olive mb-2">Inventory catalogue &middot; Authorized dealer</p>
            <h2
              id="selected-products-heading"
              className="font-medium text-[clamp(44px,5.5vw,96px)] leading-[1] tracking-[-0.02em]"
            >
              Selected products
            </h2>
          </div>
          <p className="font-mono text-[14px] text-bone/80">
            Showing {filteredProducts.length} of {PRODUCTS.length} items
          </p>
        </div>

        {/* Filter Bar & Search: Mobile scrollable & responsive */}
        <div className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hairline-b">
          {/* Category filter pills */}
          <div className="flex items-center gap-2 overflow-x-auto strip-scroll pb-2 md:pb-0">
            {CATEGORY_FILTERS.map((cat) => {
              const isActive = selectedCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`text-[13px] px-3 py-1.5 whitespace-nowrap transition-colors duration-150 rounded-[1px] cursor-pointer ${
                    isActive
                      ? "bg-olive text-foliage font-medium"
                      : "bg-foliage-2 text-bone/80 hover:text-bone hover:bg-foliage-2/80"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Quick search input */}
          <div className="relative w-full md:w-72 shrink-0">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Godrej, Hettich, Century..."
              className="w-full bg-foliage-2 border border-bone/30 text-bone text-[14px] px-3 py-1.5 rounded-[1px] placeholder:text-bone/40 focus:outline-none focus:border-olive transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-bone/60 hover:text-bone text-[12px] font-mono"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* 1px-ruled index list, NOT a card grid */}
        <ul className="divide-y divide-bone/40 hairline-b transition-all duration-300">
          {filteredProducts.map((product) => {
            const whatsappUrl = buildWhatsAppLink({
              name: product.name,
              code: product.code,
            });

            return (
              <li
                key={product.id}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 py-5 px-3 sm:px-4 hover:bg-foliage-2 transition-colors duration-150"
              >
                <div className="flex items-start sm:items-center gap-4 sm:gap-6 min-w-0 flex-1">
                  {/* Small 80x80 thumbnail: photo or flat tinted box with code in mono */}
                  <div className="relative w-[80px] h-[80px] shrink-0 bg-foliage-2 overflow-hidden flex flex-col items-center justify-center border border-bone/20 group-hover:border-olive transition-colors duration-150">
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <>
                        <span className="font-mono text-[10px] text-olive uppercase tracking-wider mb-0.5">
                          {product.brand.split(" ")[0]}
                        </span>
                        <span className="font-mono text-[11px] text-bone font-medium text-center px-1">
                          {product.code}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Product details */}
                  <div className="flex flex-col gap-1 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[12px] font-mono text-olive uppercase tracking-wider px-1.5 py-0.5 bg-foliage border border-olive/30 rounded-[1px]">
                        {product.brand}
                      </span>
                      <span className="text-[12px] font-mono text-bone/60">
                        {product.category}
                      </span>
                    </div>

                    <h3 className="text-[17px] sm:text-[18px] font-medium leading-[1.3] text-bone group-hover:text-olive transition-colors duration-150">
                      {product.name}
                    </h3>

                    <p className="text-[13px] text-bone/70 leading-relaxed line-clamp-2">
                      {product.specification}
                    </p>
                  </div>
                </div>

                {/* Mobile & Desktop action row: Mono Code + WhatsApp Circle Button */}
                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 pt-2 sm:pt-0 border-t border-bone/20 sm:border-t-0">
                  <div className="text-left sm:text-right">
                    <span className="block font-mono text-[11px] text-bone/50 uppercase">Item Code</span>
                    <span className="font-mono text-[13px] text-bone font-semibold">{product.code}</span>
                  </div>

                  {/* WhatsApp circle button at far right (min 44x44) */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ask about ${product.name} on WhatsApp`}
                    className="w-[44px] h-[44px] min-w-[44px] min-h-[44px] shrink-0 rounded-full border border-bone/40 group-hover:border-olive group-hover:bg-olive group-hover:text-foliage flex items-center justify-center text-bone transition-all duration-150 focus-visible:ring-2 focus-visible:ring-olive"
                  >
                    <svg
                      aria-hidden="true"
                      className="w-4 h-4 fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                    </svg>
                  </a>
                </div>
              </li>
            );
          })}

          {filteredProducts.length === 0 && (
            <li className="py-12 text-center text-bone/60 font-mono text-[14px]">
              No products found matching &ldquo;{searchQuery}&rdquo;. Clear filter to see all stock.
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
