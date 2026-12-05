import { CATEGORIES } from "@/data/categories";
import { Menu } from "@/components/Menu";
import { HorizontalStrip } from "@/components/HorizontalStrip";
import { SelectedProducts } from "@/components/SelectedProducts";
import { HowToOrder } from "@/components/HowToOrder";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Snowfall } from "@/components/Snowfall";

export default function HomePage() {
  return (
    <>
      <Snowfall />
      <Menu />
      <main>
        <HorizontalStrip
          categories={CATEGORIES}
          totalCategories={CATEGORIES.length}
        />
        <Reveal>
          <SelectedProducts />
        </Reveal>
        <Reveal>
          <HowToOrder />
        </Reveal>
        <Reveal>
          <ContactSection />
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
