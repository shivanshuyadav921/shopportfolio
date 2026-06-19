"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, MessageSquare, Phone, X } from "lucide-react";

const navLinks = [
  { label: "Components", href: "#components" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Industries", href: "#industries" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-[#d6dde5] bg-white/94 px-4 backdrop-blur sm:px-6 lg:px-10">
      <div className="mx-auto flex h-[72px] max-w-[1420px] items-center justify-between gap-4">
        <Link href="/" className="min-w-0" aria-label="Prema Engineering Works home">
          <span className="block truncate text-lg font-black uppercase text-[#111317]">
            PREMA ENGINEERING WORKS
          </span>
          <span className="block text-xs font-semibold text-[#586472]">
            Precision machining and industrial manufacturing
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-bold text-[#323b46] transition hover:bg-[#f4f6f8] hover:text-[#c84516]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://wa.me/919318988252?text=Hi%2C%20I%20need%20a%20quotation%20for%20custom%20machined%20parts."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center gap-2 rounded-md border border-[#c7d0da] px-4 text-sm font-bold text-[#111317] transition hover:border-[#c84516] hover:text-[#c84516] md:inline-flex"
          >
            <MessageSquare size={16} aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href="tel:+919318988252"
            className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#111317] px-4 text-sm font-bold text-white transition hover:bg-[#c84516]"
          >
            <Phone size={16} aria-hidden="true" />
            <span className="hidden sm:inline">Call</span>
          </a>
          <button
            type="button"
            onClick={() => setIsOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#c7d0da] text-[#111317] lg:hidden"
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="fixed inset-0 top-[72px] z-40 bg-white px-4 py-6 lg:hidden">
          <nav className="mx-auto grid max-w-[1420px] gap-2" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-md border border-[#d6dde5] px-4 py-4 text-2xl font-black text-[#111317]"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://wa.me/919318988252?text=Hi%2C%20I%20need%20a%20quotation%20for%20custom%20machined%20parts."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 rounded-md bg-[#c84516] px-4 py-4 text-center text-sm font-black uppercase text-white"
            >
              Send drawing on WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
