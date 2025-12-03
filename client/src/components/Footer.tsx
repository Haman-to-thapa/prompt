import React from "react";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* GRID SECTION */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Column 1 - Brand */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              BrandName
            </h2>
            <p className="text-gray-400 mb-4">
              Creating exceptional digital experiences
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-4">
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-indigo-600 transition"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-indigo-600 transition"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-indigo-600 transition"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-indigo-600 transition"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {["Home", "About", "Services", "Portfolio", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="hover:text-indigo-400 transition"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Column 3 - Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              Services
            </h3>
            <ul className="space-y-2">
              {["Web Design", "E-commerce", "SEO", "Maintenance"].map(
                (service) => (
                  <li key={service}>
                    <a
                      href="#services"
                      className="hover:text-indigo-400 transition"
                    >
                      {service}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Column 4 - Contact & Newsletter */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              Contact
            </h3>

            <ul className="space-y-2 mb-6">
              <li>Email: hello@example.com</li>
              <li>Phone: +1 (555) 123-4567</li>
              <li>Address: 123 Design Street</li>
            </ul>

            {/* Newsletter */}
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Your email"
                className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-gray-300 placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-lg transition font-medium"
              >
                Subscribe
              </button>
              <p className="text-gray-500 text-sm">
                We respect your privacy. No spam, ever.
              </p>
            </form>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-gray-800 mt-16 pt-6 text-center sm:flex sm:items-center sm:justify-between">

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} BrandName. All rights reserved.
          </p>

          <div className="flex justify-center sm:justify-end gap-6 mt-4 sm:mt-0 text-sm">
            <a href="#" className="hover:text-indigo-400 transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-indigo-400 transition">
              Terms of Service
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
