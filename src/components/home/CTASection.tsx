"use client";

import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="relative rounded-3xl overflow-hidden hero-gradient p-12 sm:p-16 lg:p-20 text-center">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full bg-accent/10 blur-3xl" />
              <div className="absolute -bottom-20 -left-20 w-[300px] h-[300px] rounded-full bg-accent/5 blur-3xl" />
            </div>

            <div className="relative max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                Ready to optimise your
                <br />
                <span className="text-gradient">logistics operations?</span>
              </h2>
              <p className="text-white/60 text-lg mb-10 max-w-lg mx-auto">
                Get a free consultation and discover how VertexFleet can reduce
                costs, improve efficiency, and scale your fleet operations.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary font-semibold rounded-xl hover:bg-white/90 transition-all duration-300 shadow-lg"
                >
                  Request a Quote
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href="tel:+442071234567"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 backdrop-blur-sm border border-white/10 transition-all duration-300"
                >
                  <Phone className="w-4 h-4" />
                  +44 (0) 207 123 4567
                </a>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
