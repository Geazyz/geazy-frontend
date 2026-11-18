"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Beranda", href: "#hero" },
  { label: "Tentang", href: "#about" },
  { label: "Fitur", href: "#features" },
  { label: "Cara Kerja", href: "#how-it-works" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#DDE3D8] bg-[#FBFAF6] shadow-sm">
      <nav className="relative mx-auto flex h-[76px] max-w-360 items-center justify-between px-6 lg:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image
            src="/logo.webp"
            alt="Geazy Logo"
            width={40}
            height={40}
            className="object-contain"
            priority
          />

          <span className="text-xl font-extrabold tracking-tight text-[#243D32]">
            GEAZY
          </span>
        </Link>
        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium whitespace-nowrap text-[#52675B] transition-colors duration-200 hover:text-[#285C46]"
            >
              {link.label}
            </Link>
          ))}
        </div>
        {/* Desktop Auth Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="flex h-10 min-w-27.5 items-center justify-center rounded-2xl border border-[#A8C8A0] bg-[#F5D8A6] px-6 text-sm font-medium text-[#285C46] transition-colors hover:bg-[#EDCC94]"
          >
            Masuk
          </Link>

          <Link
            href="/register"
            className="flex h-10 min-w-27.5 items-center justify-center rounded-2xl border border-[#8AAA85] px-6 text-sm font-medium text-[#285C46] transition-colors hover:bg-[#E6EEDB]"
          >
            Mulai
          </Link>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 text-[#285C46] md:hidden"
          aria-label={isOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {isOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#DDE3D8] bg-[#FBFAF6] px-6 py-5 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-[#52675B] transition-colors hover:bg-[#E6EEDB]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="rounded-2xl border border-[#A8C8A0] bg-[#F5D8A6] px-5 py-3 text-center text-sm font-medium text-[#285C46]"
            >
              Masuk
            </Link>

            <Link
              href="/register"
              onClick={() => setIsOpen(false)}
              className="rounded-2xl border border-[#8AAA85] px-5 py-3 text-center text-sm font-medium text-[#285C46]"
            >
              Mulai
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
