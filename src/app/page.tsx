import { Header } from '@/components/landing/header';
import { Hero } from '@/components/landing/hero';
import { PainPoints } from '@/components/landing/pain-points';
import { Solution } from '@/components/landing/solution';
import { Testimonials } from '@/components/landing/testimonials';
import { Pricing } from '@/components/landing/pricing';
import { Footer } from '@/components/landing/footer';
import AnimatedSection from '@/components/landing/animated-section';
import SalesPopup from '@/components/landing/sales-popup';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        <AnimatedSection>
          <PainPoints />
        </AnimatedSection>
        <AnimatedSection>
          <Solution />
        </AnimatedSection>
        <AnimatedSection>
          <Testimonials />
        </AnimatedSection>
        <AnimatedSection>
          <Pricing />
        </AnimatedSection>
      </main>
      <Footer />
      <SalesPopup />
    </div>
  );
}
