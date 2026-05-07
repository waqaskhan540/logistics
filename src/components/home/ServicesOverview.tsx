"use client";

import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";
import { Truck, Package, BarChart3, Satellite, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Truck,
    title: "Fleet Management",
    description:
      "Comprehensive vehicle tracking, maintenance scheduling, and driver management to maximise fleet utilisation.",
    href: "/services#fleet",
    color: "from-blue-500/10 to-blue-600/5",
  },
  {
    icon: Package,
    title: "Logistics Solutions",
    description:
      "End-to-end logistics planning and execution, from warehousing to last-mile delivery across the UK.",
    href: "/services#logistics",
    color: "from-emerald-500/10 to-emerald-600/5",
  },
  {
    icon: BarChart3,
    title: "Supply Chain Optimisation",
    description:
      "Data-driven insights and process automation to streamline your supply chain and reduce operational costs.",
    href: "/services#supply-chain",
    color: "from-violet-500/10 to-violet-600/5",
  },
  {
    icon: Satellite,
    title: "Real-time Tracking",
    description:
      "GPS-enabled fleet monitoring with live dashboards, geofencing, and instant notifications for full visibility.",
    href: "/services#tracking",
    color: "from-amber-500/10 to-amber-600/5",
  },
];

export default function ServicesOverview() {
  return (
    <section className="py-24 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            What We Offer
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-6 leading-tight">
            Comprehensive logistics{" "}
            <span className="text-gradient">solutions</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Everything you need to manage, optimise, and scale your logistics
            operations — all under one roof.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <AnimatedSection key={service.title} delay={index * 0.1}>
              <Link
                href={service.href}
                className="group block h-full p-8 rounded-2xl bg-white border border-gray-100 hover:border-accent/20 hover:shadow-xl hover:shadow-accent/5 transition-all duration-500"
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <service.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <span className="inline-flex items-center gap-1 text-accent text-sm font-semibold group-hover:gap-2 transition-all duration-300">
                  Learn more
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
