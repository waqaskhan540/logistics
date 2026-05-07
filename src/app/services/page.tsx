import PageTransition from "@/components/PageTransition";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesContent from "@/components/services/ServicesContent";
import ServicesCTA from "@/components/services/ServicesCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services – VertexFleet",
  description:
    "Explore our comprehensive fleet management and logistics solutions including real-time tracking, supply chain optimisation, and more.",
};

export default function ServicesPage() {
  return (
    <PageTransition>
      <ServicesHero />
      <ServicesContent />
      <ServicesCTA />
    </PageTransition>
  );
}
