"use client";

import AnimatedSection from "@/components/AnimatedSection";

export default function ContactMap() {
  return (
    <section className="pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="rounded-3xl overflow-hidden border border-gray-100 shadow-lg shadow-black/5">
            <iframe
              title="VertexFleet Office Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.292741796498!2d-0.02028812317796!3d51.50536547181387!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487602ba7e236893%3A0xd7e1e317eb5e9f26!2sCanary%20Wharf%2C%20London!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
