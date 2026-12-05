"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { PRODUCTS } from "@/data/products";
import { buildWhatsAppLink, buildWhatsAppListLink } from "@/lib/whatsapp";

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
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    const handleFilter = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail) {
        setSelectedCategory(custom.detail);
      }
    };
    window.addEventListener("filter-category", handleFilter);
    return () => window.removeEventListener("filter-category", handleFilter);
  }, []);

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
        product.specification.toLowerCase().includes(query) ||
        (product.variants?.some((v) => v.toLowerCase().includes(query)) ?? false);

      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const selectedProducts = useMemo(
    () => PRODUCTS.filter((p) => selectedIds.includes(p.id)),
    [selectedIds]
  );

  const toggleItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const listWhatsappUrl = buildWhatsAppListLink(
    selectedProducts.map((p) => ({ name: p.name, code: p.code }))
  );

  return (
    <section
      id="products"
      aria-labelledby="selected-products-heading"
      className="bg-bg text-text py-12 md:py-24 px-[20px] md:px-10 hairline-t"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header with Title and Counter (counter hidden on mobile) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 md:pb-8 hairline-b">
          <div>
            <p className="text-[14px] text-muted mb-2">Inventory catalogue &middot; Authorized dealer</p>
            <h2
              id="selected-products-heading"
              className="font-medium text-[2rem] md:text-[clamp(44px,5.5vw,96px)] leading-[1.05] md:leading-[1] tracking-[-0.02em]"
            >
              Selected products
            </h2>
          </div>
          <p className="hidden md:block font-mono text-[14px] text-muted">
            Showing {filteredProducts.length} of {PRODUCTS.length} items
          </p>
        </div>

        {/* Filter Bar & Search: Search full-width above chips on mobile */}
        <div className="py-4 md:py-6 flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 hairline-b">
          {/* Quick search input (first on mobile, right on desktop) */}
          <div className="relative w-full md:w-72 shrink-0 md:order-2">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Godrej, Hettich, 19mm..."
              className="w-full min-h-[44px] md:min-h-0 bg-surface border border-border text-text text-[16px] md:text-[14px] px-3 py-2 md:py-1.5 rounded-[1px] placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 min-h-[36px] px-1 text-muted hover:text-text text-[13px] font-mono cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category filter chips: single horizontally scrollable row, no wrap, no shrink */}
          <div className="md:order-1 flex items-center gap-2 overflow-x-auto flex-nowrap strip-scroll min-w-0">
            {CATEGORY_FILTERS.map((cat) => {
              const isActive = selectedCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`shrink-0 whitespace-nowrap min-h-[44px] md:min-h-0 text-[14px] md:text-[13px] px-3 py-1.5 transition-colors duration-150 rounded-[1px] cursor-pointer ${
                    isActive
                      ? "bg-accent text-on-accent font-medium"
                      : "bg-surface text-text hover:bg-surface/80"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 1px-ruled index list */}
        <ul className="divide-y divide-border hairline-b">
          {filteredProducts.map((product) => {
            const whatsappUrl = buildWhatsAppLink({
              name: product.name,
              code: product.code,
            });
            const shortCategory = product.category.split(" ")[0];
            const isAdded = selectedIds.includes(product.id);
            const variantSummary =
              product.variants && product.variants.length > 1
                ? `${product.variants[0]}–${product.variants[product.variants.length - 1]}`
                : product.variants?.[0];

            return (
              <li
                key={product.id}
                className="group flex flex-row items-center justify-between gap-3 md:gap-4 p-[16px] md:py-5 md:px-4 hover:bg-surface transition-colors duration-150"
              >
                <div className="flex items-center gap-3 md:gap-6 min-w-0 flex-1">
                  {/* Thumbnail: 56x56 on mobile, 80x80 on desktop */}
                  <div
                    className={`${
                      product.image ? "flex" : "hidden md:flex"
                    } relative w-[56px] h-[56px] md:w-[80px] md:h-[80px] shrink-0 bg-surface overflow-hidden flex-col items-center justify-center border border-border group-hover:border-accent transition-colors duration-150`}
                  >
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <>
                        <span className="font-mono text-[11px] text-muted uppercase tracking-wider mb-0.5">
                          {product.brand.split(" ")[0]}
                        </span>
                        <span className="font-mono text-[11px] text-text font-medium text-center px-1">
                          {product.code}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Product details */}
                  <div className="flex flex-col gap-1 flex-1 min-w-0">
                    {/* Mobile: single merged tag */}
                    <span className="md:hidden font-mono text-[13px] text-muted uppercase tracking-wider truncate">
                      {product.brand} &middot; {shortCategory}
                    </span>

                    {/* Desktop: brand and category labels */}
                    <div className="hidden md:flex flex-wrap items-center gap-2">
                      <span className="text-[12px] font-mono text-text uppercase tracking-wider px-1.5 py-0.5 bg-bg border border-border rounded-[1px]">
                        {product.brand}
                      </span>
                      <span className="text-[12px] font-mono text-muted">
                        {product.category}
                      </span>
                    </div>

                    <h3 className="text-[16px] md:text-[18px] font-medium leading-[1.3] text-text">
                      {product.name}
                    </h3>

                    {/* Mobile: code + compact size range */}
                    <span className="md:hidden font-mono text-[13px] text-muted truncate">
                      {product.code}
                      {variantSummary ? ` · ${variantSummary}` : ""}
                    </span>

                    {/* Desktop: specification + size/pack variants */}
                    <p className="hidden md:block text-[13px] text-muted leading-relaxed line-clamp-2">
                      {product.specification}
                    </p>
                    {product.variants && product.variants.length > 0 && (
                      <div className="hidden md:flex flex-wrap items-center gap-1.5 pt-1">
                        {product.variants.map((variant) => (
                          <span
                            key={variant}
                            className="font-mono text-[11px] text-muted px-1.5 py-0.5 border border-border bg-bg rounded-[1px]"
                          >
                            {variant}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right side: Desktop Item Code + Add to List + WhatsApp Circle Button */}
                <div className="flex items-center justify-end gap-2 md:gap-3 shrink-0">
                  <div className="hidden md:block text-right mr-1">
                    <span className="block font-mono text-[11px] text-muted uppercase">Item Code</span>
                    <span className="font-mono text-[13px] text-text font-semibold">{product.code}</span>
                  </div>

                  {/* Multi-item Requirement Sheet toggle button */}
                  <button
                    type="button"
                    onClick={() => toggleItem(product.id)}
                    aria-pressed={isAdded}
                    aria-label={
                      isAdded
                        ? `Remove ${product.name} from enquiry list`
                        : `Add ${product.name} to enquiry list`
                    }
                    className={`w-[44px] h-[44px] min-w-[44px] min-h-[44px] shrink-0 rounded-full border font-mono text-[16px] flex items-center justify-center transition-colors duration-150 cursor-pointer ${
                      isAdded
                        ? "bg-text text-bg border-text font-semibold"
                        : "bg-transparent text-text border-border hover:border-text"
                    }`}
                  >
                    {isAdded ? "✓" : "+"}
                  </button>

                  {/* WhatsApp circle button: oxblood fill with bone icon, min 44x44 */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ask about ${product.name} on WhatsApp`}
                    className="w-[44px] h-[44px] min-w-[44px] min-h-[44px] shrink-0 rounded-full bg-accent text-on-accent flex items-center justify-center hover:scale-105 active:scale-95 transition-transform duration-150 focus-visible:ring-2 focus-visible:ring-accent"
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
            <li className="py-12 text-center text-muted font-mono text-[14px]">
              No products found matching &ldquo;{searchQuery}&rdquo;. Clear filter to see all stock.
            </li>
          )}
        </ul>
      </div>

      {/* Sticky Multi-Item Requirement Sheet Bar */}
      {selectedProducts.length > 0 && (
        <div
          role="region"
          aria-label="Enquiry requirement list"
          className="fixed bottom-0 inset-x-0 z-40 bg-surface border-t border-border px-[20px] py-3 md:px-10"
        >
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center justify-between sm:justify-start gap-3 min-w-0">
              <span className="font-mono text-[13px] text-text font-medium shrink-0">
                {selectedProducts.length}{" "}
                {selectedProducts.length === 1 ? "item" : "items"} in list
              </span>
              <span className="font-mono text-[13px] text-muted truncate">
                {selectedProducts.map((p) => p.code).join(", ")}
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="min-h-[44px] px-3 text-[14px] text-muted hover:text-text font-mono cursor-pointer"
              >
                Clear
              </button>
              <a
                href={listWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-accent text-on-accent font-medium min-h-[44px] px-5 py-2 text-[15px] hover:opacity-90 transition-opacity"
              >
                <span>Send List on WhatsApp</span>
                <span aria-hidden="true">&gt;</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
