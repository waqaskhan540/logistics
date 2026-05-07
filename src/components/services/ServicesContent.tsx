"use client";

import ServiceDetail from "./ServiceDetail";
import {
  Truck,
  Package,
  BarChart3,
  Satellite,
  Route,
  Wrench,
  Users,
  ShieldCheck,
  Warehouse,
  Clock,
  FileText,
  TrendingUp,
  Cpu,
  LineChart,
  Boxes,
  RefreshCw,
  MapPin,
  Bell,
  Smartphone,
  History,
} from "lucide-react";

const services = [
  {
    id: "fleet",
    icon: Truck,
    title: "Fleet Management",
    subtitle: "Total control over your vehicle operations",
    description:
      "Our fleet management platform gives you complete visibility and control over every vehicle in your fleet. From acquisition to disposal, we handle every aspect of fleet operations so you can focus on growing your business.",
    image: "from-blue-600 to-blue-800",
    benefits: [
      {
        icon: Route,
        title: "Route Optimisation",
        desc: "AI-powered routing that reduces mileage, saves fuel, and improves delivery times by up to 25%.",
      },
      {
        icon: Wrench,
        title: "Preventive Maintenance",
        desc: "Automated maintenance scheduling based on real-time vehicle diagnostics and usage patterns.",
      },
      {
        icon: Users,
        title: "Driver Management",
        desc: "Driver performance monitoring, training programmes, and compliance tracking in one platform.",
      },
      {
        icon: ShieldCheck,
        title: "Compliance Management",
        desc: "Automated DVSA compliance, MOT tracking, and operator licence management.",
      },
    ],
  },
  {
    id: "logistics",
    icon: Package,
    title: "Logistics Solutions",
    subtitle: "End-to-end delivery excellence",
    description:
      "From warehousing to last-mile delivery, our logistics solutions cover every stage of the supply chain. We design bespoke logistics strategies that reduce costs while maintaining the highest service standards.",
    image: "from-emerald-600 to-emerald-800",
    benefits: [
      {
        icon: Warehouse,
        title: "Warehousing & Distribution",
        desc: "Strategic warehouse locations across the UK with advanced inventory management systems.",
      },
      {
        icon: Clock,
        title: "Same-Day & Next-Day Delivery",
        desc: "Flexible delivery options with guaranteed time windows to meet your customers' expectations.",
      },
      {
        icon: FileText,
        title: "Custom Logistics Planning",
        desc: "Tailored logistics strategies designed around your specific business needs and objectives.",
      },
      {
        icon: TrendingUp,
        title: "Performance Analytics",
        desc: "Comprehensive KPI dashboards and reporting to track and improve delivery performance.",
      },
    ],
  },
  {
    id: "supply-chain",
    icon: BarChart3,
    title: "Supply Chain Optimisation",
    subtitle: "Smarter, leaner, more resilient operations",
    description:
      "Our supply chain experts use advanced analytics and industry best practices to identify inefficiencies, reduce waste, and build resilient supply chains that adapt to changing market conditions.",
    image: "from-violet-600 to-violet-800",
    benefits: [
      {
        icon: Cpu,
        title: "Process Automation",
        desc: "Automate repetitive tasks and workflows to reduce errors and free up valuable resources.",
      },
      {
        icon: LineChart,
        title: "Demand Forecasting",
        desc: "Machine learning models that predict demand patterns for optimal inventory management.",
      },
      {
        icon: Boxes,
        title: "Inventory Optimisation",
        desc: "Right-size your inventory levels to balance availability with carrying costs.",
      },
      {
        icon: RefreshCw,
        title: "Continuous Improvement",
        desc: "Ongoing analysis and optimisation cycles to ensure your supply chain stays competitive.",
      },
    ],
  },
  {
    id: "tracking",
    icon: Satellite,
    title: "Real-time Tracking",
    subtitle: "Complete visibility, total confidence",
    description:
      "Our GPS-enabled tracking platform provides live fleet monitoring, geofencing, and instant alerts. Know where every vehicle is, what it's doing, and when it will arrive — all from a single dashboard.",
    image: "from-amber-600 to-amber-800",
    benefits: [
      {
        icon: MapPin,
        title: "Live GPS Tracking",
        desc: "Sub-second location updates with detailed journey history and playback capabilities.",
      },
      {
        icon: Bell,
        title: "Smart Alerts & Geofencing",
        desc: "Custom geofences with instant notifications for arrivals, departures, and route deviations.",
      },
      {
        icon: Smartphone,
        title: "Mobile Access",
        desc: "Full-featured mobile app for on-the-go fleet monitoring and management.",
      },
      {
        icon: History,
        title: "Historical Analytics",
        desc: "Detailed historical data and trend analysis to identify patterns and optimise operations.",
      },
    ],
  },
];

export default function ServicesContent() {
  return (
    <>
      {services.map((service, index) => (
        <ServiceDetail
          key={service.id}
          service={service}
          reversed={index % 2 !== 0}
        />
      ))}
    </>
  );
}
