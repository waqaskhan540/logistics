"use client";

import AnimatedSection from "@/components/AnimatedSection";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "VertexFleet transformed our delivery operations. We've seen a 28% reduction in fuel costs and our on-time performance has never been better.",
    author: "Sarah Mitchell",
    role: "Head of Operations, FreshDirect UK",
    rating: 5,
  },
  {
    quote:
      "Their real-time tracking platform gives us complete visibility across our entire fleet. The level of insight we get is remarkable.",
    author: "James Crawford",
    role: "Fleet Director, BuildCorp Ltd",
    rating: 5,
  },
  {
    quote:
      "Switching to VertexFleet was the best decision we made. Professional, responsive, and genuinely invested in our success.",
    author: "Emma Thornton",
    role: "Managing Director, SwiftRetail Group",
    rating: 5,
  },
];

const clients = [
  "FreshDirect",
  "BuildCorp",
  "SwiftRetail",
  "NorthStar Logistics",
  "UK Express",
  "Atlas Distribution",
];

export default function Testimonials() {
  return (
    <section className="py-24 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-6 leading-tight">
            Trusted by industry{" "}
            <span className="text-gradient">leaders</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Don&apos;t just take our word for it — hear from the businesses we
            help succeed every day.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={testimonial.author} delay={index * 0.1}>
              <div className="h-full flex flex-col p-8 rounded-2xl bg-white border border-gray-100 hover:shadow-lg hover:shadow-black/5 transition-all duration-300">
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <blockquote className="text-gray-600 leading-relaxed mb-8 flex-1">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-sm">
                    {testimonial.author
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">
                      {testimonial.author}
                    </div>
                    <div className="text-gray-400 text-xs">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Client logos */}
        <AnimatedSection>
          <div className="text-center">
            <p className="text-sm text-gray-400 uppercase tracking-wider mb-8 font-medium">
              Trusted by leading brands
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
              {clients.map((client) => (
                <span
                  key={client}
                  className="text-gray-300 font-bold text-xl tracking-tight hover:text-gray-400 transition-colors duration-300 cursor-default"
                >
                  {client}
                </span>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
