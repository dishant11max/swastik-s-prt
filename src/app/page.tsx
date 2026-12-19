import { IntroPanel } from "@/components/IntroPanel";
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
      <main>
        <IntroPanel />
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
