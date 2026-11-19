"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useNavbarAnimation } from "@/shared/components/animations/navbar.animation";

const links = [
  { label: "Beranda", href: "#hero" },
  { label: "Tentang", href: "#about" },
  { label: "Fitur", href: "#features" },
  { label: "Cara Kerja", href: "#how-it-works" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const { navRef, mobileNavRef } = useNavbarAnimation(isOpen);

  return (
    <header className="bg-card sticky top-0 z-50 w-full border-b border-gray-400 shadow-md">
      <nav
        ref={navRef}
        className="relative mx-auto flex h-19 max-w-360 items-center justify-between px-2 md:h-22"
      >
        <div className="flex shrink-0 items-center gap-2">
          <Image
            data-nav-item
            src="/logo.webp"
            alt="Geazy Logo"
            width={68}
            height={68}
            className="size-14 object-contain select-none md:size-17"
            draggable={false}
            priority
          />

          <span
            data-nav-item
            className="text-primary-dark text-xl font-bold md:text-2xl"
          >
            GEAZY
          </span>
        </div>

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              data-nav-item
              key={link.href}
              href={link.href}
              className="text-primary hover:text-primary-dark text-base whitespace-nowrap transition-colors duration-200 md:text-xl"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <div data-nav-item>
            <Link
              href="/login"
              className="border-primary-dark bg-accent text-primary flex h-10 min-w-27.5 items-center justify-center rounded-xl border-2 px-6 text-xl transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-[#EDCC94] hover:shadow-md active:translate-y-0 active:scale-95 active:shadow-none"
            >
              Masuk
            </Link>
          </div>

          <div data-nav-item>
            <Link
              href="/register"
              className="text-primary border-primary-dark hover:bg-accent flex h-10 min-w-27.5 items-center justify-center rounded-xl border-2 px-6 text-xl transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md active:translate-y-0 active:scale-95 active:shadow-none"
            >
              Mulai
            </Link>
          </div>
        </div>

        <button
          data-nav-item
          type="button"
          aria-label={isOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((prev) => !prev)}
          className="text-primary rounded-lg p-2 md:hidden"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {isOpen && (
        <div
          ref={mobileNavRef}
          id="mobile-navigation"
          className="border-t border-[#DDE3D8] bg-[#FBFAF6] px-6 py-5 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {links.map((link) => (
              <Link
                data-mobile-nav-item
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
              data-mobile-nav-item
              href="/login"
              onClick={() => setIsOpen(false)}
              className="border-primary-dark bg-accent text-primary rounded-xl border px-5 py-2 text-center text-sm font-medium"
            >
              Masuk
            </Link>

            <Link
              data-mobile-nav-item
              href="/register"
              onClick={() => setIsOpen(false)}
              className="text-primary border-primary-dark rounded-xl border px-5 py-2 text-center text-sm font-medium"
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
