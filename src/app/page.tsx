import { HeroSection } from "@/components/hero-section";
import { BentoGrid } from "@/components/home/bento-grid";
import { BestSellersCarousel } from "@/components/home/best-sellers-carousel";
import { ServiceBanner } from "@/components/home/service-banner";
import { FAQAccordion } from "@/components/home/faq-accordion";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <HeroSection />
      <BentoGrid />
      <BestSellersCarousel />
      <ServiceBanner />
      <FAQAccordion />
    </main>
  );
}
