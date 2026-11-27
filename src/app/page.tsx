import { CATEGORIES } from "@/data/categories";
import { Menu } from "@/components/Menu";
import { HorizontalStrip } from "@/components/HorizontalStrip";
import { SelectedProducts } from "@/components/SelectedProducts";
import { HowToOrder } from "@/components/HowToOrder";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Menu />
      <main>
        <HorizontalStrip
          categories={CATEGORIES}
          totalCategories={CATEGORIES.length}
        />
        <SelectedProducts />
        <HowToOrder />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
