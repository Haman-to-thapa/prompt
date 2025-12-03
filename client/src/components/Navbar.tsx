import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

interface NavItem {
  name: string;
  path: string;
  current: boolean;
}

const navItems: NavItem[] = [
  { name: "Home", path: "/", current: true },
  { name: "Services", path: "#services", current: false },
  { name: "Contact", path: "#contact", current: false },
];

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement | null>(null);

  // Close menu on outside click
  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  // Close menu on Esc
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  // Determine active route for normal paths: "/", "/about", "/portfolio"
  const isActive = (path: string) => {
    if (path.startsWith("#")) return false; // hash handled separately
    return location.pathname === path;
  };

  // Smooth scroll for hashes (#services, #contact)
  const handleHashScroll = (path: string) => {
    if (!path.startsWith("#")) return;

    const id = path.replace("#", "");
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });

    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
        >
          BrandName
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex space-x-8 text-gray-900 font-medium">
          {navItems.map((item) => (
            <li key={item.name}>
              {item.path.startsWith("#") ? (
                <button
                  onClick={() => handleHashScroll(item.path)}
                  className={`transition ${item.current || isActive(item.path)
                    ? "text-indigo-600 font-semibold"
                    : "hover:text-indigo-600"
                    }`}
                >
                  {item.name}
                </button>
              ) : (
                <Link
                  to={item.path}
                  className={`transition ${isActive(item.path)
                    ? "text-indigo-600 font-semibold"
                    : "hover:text-indigo-600"
                    }`}
                >
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <a
            href="#contact"
            onClick={() => handleHashScroll("#contact")}
            className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
          >
            Get Started
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
          className="lg:hidden flex flex-col gap-1"
        >
          <span className="w-6 h-0.5 bg-gray-900"></span>
          <span className="w-6 h-0.5 bg-gray-900"></span>
          <span className="w-6 h-0.5 bg-gray-900"></span>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-white lg:hidden transition-transform duration-300 ${menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        {/* Mobile Menu Panel */}
        <div
          ref={menuRef}
          className="flex flex-col items-center justify-center h-full space-y-10 text-xl font-semibold"
        >
          {/* Close Button */}
          <button
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="absolute top-5 right-5 text-gray-900 text-3xl font-bold"
          >
            ×
          </button>

          {navItems.map((item) =>
            item.path.startsWith("#") ? (
              <button
                key={item.name}
                onClick={() => handleHashScroll(item.path)}
                className={`${item.current || isActive(item.path)
                  ? "text-indigo-600 font-semibold"
                  : "hover:text-indigo-600"
                  }`}
              >
                {item.name}
              </button>
            ) : (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`${isActive(item.path)
                  ? "text-indigo-600 font-semibold"
                  : "hover:text-indigo-600"
                  }`}
              >
                {item.name}
              </Link>
            )
          )}

          {/* CTA Button */}
          <button
            onClick={() => handleHashScroll("#contact")}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
