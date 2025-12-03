import React from "react";
import {
  Palette,
  ShoppingCart,
  Search,
  Wrench,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";


interface Service {
  title: string;
  description: string;
  features: string[];
  icon: LucideIcon;
}

const services: Service[] = [
  {
    title: "Custom Web Design",
    description:
      "Tailored website designs built to match your brand identity and engage your audience effectively.",
    features: ["Responsive Layouts", "Modern UI/UX", "Brand-Focused Design"],
    icon: Palette,
  },
  {
    title: "E-commerce Solutions",
    description:
      "Powerful and scalable online store solutions designed for smooth shopping experiences.",
    features: ["Secure Payments", "Product Management", "Fast Performance"],
    icon: ShoppingCart,
  },
  {
    title: "SEO Optimization",
    description:
      "Boost your website's visibility with advanced SEO techniques and analytics-driven improvements.",
    features: ["Keyword Research", "On-Page SEO", "Performance Tracking"],
    icon: Search,
  },
  {
    title: "Website Maintenance",
    description:
      "Keep your website running smoothly with ongoing updates, upgrades, and performance monitoring.",
    features: ["Security Updates", "Bug Fixes", "Content Management"],
    icon: Wrench,
  },
];

const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
            Our Services
          </h2>
          <p className="text-gray-600 mt-2 text-lg">
            Comprehensive solutions for your business
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-transform hover:-translate-y-2"
              >
                {/* Icon */}
                <div className="w-14 h-14 flex items-center justify-center rounded-lg bg-indigo-100 mb-5">
                  <Icon className="w-8 h-8 text-indigo-600" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 text-gray-700 text-sm">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-indigo-600 text-lg">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
