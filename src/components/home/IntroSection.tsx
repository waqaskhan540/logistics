"use client";

import AnimatedSection from "@/components/AnimatedSection";
import { Shield, Zap, Globe } from "lucide-react";

export default function IntroSection() {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="left">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              About VertexFleet
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-6 leading-tight">
              Built for the demands of{" "}
              <span className="text-gradient">modern logistics</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-6">
              Since 2008, VertexFleet has been at the forefront of UK logistics
              innovation. We combine cutting-edge technology with deep industry
              expertise to deliver fleet management solutions that drive real
              business outcomes.
            </p>
            <p className="text-gray-500 leading-relaxed">
              From small enterprises to FTSE 100 companies, our tailored
              approach ensures every client receives the attention and
              performance they deserve. We don&apos;t just move goods — we move
              businesses forward.
            </p>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2}>
            <div className="grid grid-cols-1 gap-6">
              {[
                {
                  icon: Shield,
                  title: "Reliability Guaranteed",
                  desc: "Industry-leading 99.8% on-time delivery rate backed by our service-level commitment.",
                },
                {
                  icon: Zap,
                  title: "Tech-Driven Efficiency",
                  desc: "AI-powered route optimisation and real-time analytics reduce costs by up to 30%.",
                },
                {
                  icon: Globe,
                  title: "Nationwide Coverage",
                  desc: "Comprehensive UK-wide network with strategic hubs in London, Manchester, and Edinburgh.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="group flex gap-5 p-6 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-lg hover:shadow-black/5 transition-all duration-300 border border-transparent hover:border-gray-100"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all duration-300">
                    <item.icon className="w-6 h-6 text-accent group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
