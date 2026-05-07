import PageTransition from "@/components/PageTransition";
import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";
import ContactMap from "@/components/contact/ContactMap";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us – VertexFleet",
  description:
    "Get in touch with VertexFleet for fleet management and logistics enquiries. Request a free quote today.",
};

export default function ContactPage() {
  return (
    <PageTransition>
      <ContactHero />
      <ContactForm />
      <ContactMap />
    </PageTransition>
  );
}
