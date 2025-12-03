import React from "react";

const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="w-full bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16">

        {/* Left Content */}
        <div
          className="flex-1 space-y-6 animate-fadeIn"
        >
          {/* Headline */}
          <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Transform Your Digital Presence
          </h1>

          {/* Subtext */}
          <p className="text-gray-700 text-lg lg:text-xl max-w-xl">
            We create stunning, high-performance websites that drive results
            and elevate your brand in the digital space.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="px-8 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 transition shadow-md">
              Get Started
            </button>

            <button className="px-8 py-3 rounded-lg font-semibold border border-gray-400 text-gray-700 hover:border-indigo-500 hover:text-indigo-600 transition">
              View Demo
            </button>
          </div>

          {/* Trust Indicator */}
          <p className="text-gray-600 text-sm pt-4">
            ⭐ Trusted by <span className="font-semibold">500+ companies</span>
          </p>
        </div>

        {/* Right Image / Illustration */}
        <div
          className="flex-1 animate-slideUp"
        >
          <img
            src="https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&w=800&q=80"
            alt="Hero Illustration"
            loading="lazy"
            className="rounded-xl shadow-lg w-full object-cover"
          />

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
