"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Partners", href: "#partners" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-white/10 bg-gray-950/90 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="#" className="relative block h-10 w-10">
          {/* Default logo */}
          <div
            className={`relative h-10 w-10 transition-opacity duration-500 ${
              scrolled ? "pointer-events-none opacity-0" : "animate-logo-pulse opacity-100"
            }`}
          >
            <Image
              src="/logo.png"
              alt="Humphrey Swanzy Quaicoe"
              fill
              sizes="40px"
              className="object-contain"
              priority
            />
          </div>
          {/* Scrolled logo */}
          <div
            className={`absolute inset-0 transition-opacity duration-500 ${
              scrolled ? "animate-logo-pulse opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <Image
              src="/Sway.png"
              alt="Humphrey Swanzy Quaicoe"
              fill
              sizes="40px"
              className="object-contain"
            />
          </div>
        </a>

        {/* Desktop links */}
        <ul className="hidden gap-6 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative text-sm font-semibold uppercase tracking-wider text-gray-400 transition-colors duration-300 hover:text-[var(--color-accent)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-gray-400 transition-colors hover:text-white lg:hidden"
          aria-label="Toggle menu"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            {mobileOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <ul className="border-t border-white/5 bg-gray-950/95 px-6 pb-4 backdrop-blur-xl lg:hidden">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-sm font-semibold uppercase tracking-wider text-gray-400 transition-colors hover:text-[var(--color-accent)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
