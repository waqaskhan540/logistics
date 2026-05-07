"use client";

import AnimatedSection from "@/components/AnimatedSection";
import { LucideIcon } from "lucide-react";

interface Benefit {
  icon: LucideIcon;
  title: string;
  desc: string;
}

interface ServiceProps {
  service: {
    id: string;
    icon: LucideIcon;
    title: string;
    subtitle: string;
    description: string;
    image: string;
    benefits: Benefit[];
  };
  reversed: boolean;
}

export default function ServiceDetail({ service, reversed }: ServiceProps) {
  const Icon = service.icon;

  return (
    <section
      id={service.id}
      className="py-20 lg:py-28 scroll-mt-24 even:bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid lg:grid-cols-2 gap-16 items-center ${
            reversed ? "lg:direction-rtl" : ""
          }`}
        >
          {/* Info */}
          <AnimatedSection
            direction={reversed ? "right" : "left"}
            className={reversed ? "lg:order-2" : ""}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <Icon className="w-6 h-6 text-accent" />
              </div>
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">
                {service.subtitle}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              {service.title}
            </h2>

            <p className="text-gray-500 text-lg leading-relaxed mb-10">
              {service.description}
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {service.benefits.map((benefit) => {
                const BenefitIcon = benefit.icon;
                return (
                  <div key={benefit.title} className="group flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
                      <BenefitIcon className="w-5 h-5 text-accent group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm mb-1">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        {benefit.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </AnimatedSection>

          {/* Visual */}
          <AnimatedSection
            direction={reversed ? "left" : "right"}
            delay={0.15}
            className={reversed ? "lg:order-1" : ""}
          >
            <div
              className={`relative aspect-[4/3] rounded-3xl bg-gradient-to-br ${service.image} overflow-hidden`}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-4 border border-white/20">
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <p className="text-white/80 font-semibold text-lg">
                    {service.title}
                  </p>
                </div>
              </div>
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)",
                  backgroundSize: "24px 24px",
                }}
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
