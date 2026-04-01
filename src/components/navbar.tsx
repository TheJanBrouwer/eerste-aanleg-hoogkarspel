"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/over-ons", label: "Over Ons" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/85 backdrop-blur-md shadow-[0px_12px_32px_rgba(27,28,26,0.06)]">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 py-4">
        <Link
          href="/"
          className="text-2xl font-headline font-bold text-primary hover:scale-105 transition-transform duration-200"
        >
          Eerste Aanleg
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-all duration-200 hover:scale-105 ${
                  isActive
                    ? "text-primary border-b-2 border-primary pb-1 font-bold"
                    : "text-on-surface/70 hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden sm:inline-flex bg-primary text-on-primary px-6 py-2.5 rounded-xl font-semibold hover:scale-105 transition-transform duration-200 active:opacity-80 cursor-pointer"
          >
            Reserveren
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
            aria-label="Menu openen"
          >
            <span
              className={`block w-6 h-0.5 bg-primary transition-transform duration-200 ${
                mobileOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-primary transition-opacity duration-200 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-primary transition-transform duration-200 ${
                mobileOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface/95 backdrop-blur-lg border-t border-outline-variant/20 px-6 pb-6 pt-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block py-3 text-lg transition-colors ${
                  isActive
                    ? "text-primary font-bold"
                    : "text-on-surface/70 hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 block w-full text-center bg-primary text-on-primary px-6 py-3 rounded-xl font-semibold"
          >
            Reserveren
          </Link>
        </div>
      )}
    </nav>
  );
}
