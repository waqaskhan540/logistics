import HeroSection from "@/components/home/HeroSection";
import IntroSection from "@/components/home/IntroSection";
import ServicesOverview from "@/components/home/ServicesOverview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import CTASection from "@/components/home/CTASection";
import PageTransition from "@/components/PageTransition";

export default function Home() {
  return (
    <PageTransition>
      <HeroSection />
      <IntroSection />
      <ServicesOverview />
      <WhyChooseUs />
      <Testimonials />
      <CTASection />
    </PageTransition>
  );
}
