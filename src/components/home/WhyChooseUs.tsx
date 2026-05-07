"use client";

import AnimatedSection from "@/components/AnimatedSection";
import { motion } from "framer-motion";
import {
  Clock,
  HeadphonesIcon,
  TrendingUp,
  ShieldCheck,
  Users,
  Award,
} from "lucide-react";

const stats = [
  { value: "2,500+", label: "Vehicles Managed" },
  { value: "12M+", label: "Deliveries Completed" },
  { value: "98.5%", label: "Client Retention" },
  { value: "30%", label: "Avg Cost Reduction" },
];

const benefits = [
  {
    icon: Clock,
    title: "24/7 Operations",
    desc: "Round-the-clock support and monitoring to keep your fleet moving.",
  },
  {
    icon: HeadphonesIcon,
    title: "Dedicated Account Managers",
    desc: "A single point of contact who understands your business inside out.",
  },
  {
    icon: TrendingUp,
    title: "Data-Driven Insights",
    desc: "Actionable analytics and reporting to continuously improve performance.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance & Safety",
    desc: "Full regulatory compliance management including DVSA and FORS standards.",
  },
  {
    icon: Users,
    title: "Scalable Solutions",
    desc: "Flexible services that grow with your business, from 5 to 5,000 vehicles.",
  },
  {
    icon: Award,
    title: "Industry Accredited",
    desc: "ISO 9001 certified with multiple logistics industry awards.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats */}
        <AnimatedSection className="mb-24">
          <div className="relative rounded-3xl overflow-hidden hero-gradient p-12 sm:p-16">
            <div className="absolute inset-0 opacity-10">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)",
                  backgroundSize: "32px 32px",
                }}
              />
            </div>
            <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="text-center"
                >
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/50">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Benefits */}
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Why VertexFleet
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-6 leading-tight">
            The partner your fleet{" "}
            <span className="text-gradient">deserves</span>
          </h2>
          <p className="text-gray-500 text-lg">
            We go beyond logistics — we build partnerships that deliver lasting
            value and measurable results.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <AnimatedSection key={benefit.title} delay={index * 0.08}>
              <div className="group p-8 rounded-2xl hover:bg-gray-50 transition-all duration-300 border border-transparent hover:border-gray-100">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent transition-colors duration-300">
                  <benefit.icon className="w-6 h-6 text-accent group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
