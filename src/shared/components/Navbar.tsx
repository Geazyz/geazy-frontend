"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useNavbarAnimation } from "@/shared/components/animations/navbar.animation";
import { useNavbarScroll } from "@/shared/components/animations/navbar.scroll";

const links = [
  { label: "Beranda", href: "#hero" },
  { label: "Mengapa Geazy", href: "#why-geazy" },
  { label: "Kenali Geazy", href: "#know-geazy" },
  { label: "Cara Kerja", href: "#how-it-works" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const isScrolled = useNavbarScroll(40);

  const { navRef, mobileNavRef } = useNavbarAnimation(isOpen);

  return (
    <>
      <header className={`navbar ${isScrolled ? "scrolled" : "not-scrolled"}`}>
        <nav
          ref={navRef}
          className="relative mx-auto flex w-full max-w-360 items-center justify-between gap-4"
        >
          <div className="flex shrink-0 items-center gap-2">
            <Image
              data-nav-item
              src="/logo.webp"
              alt="Geazy Logo"
              width={68}
              height={68}
              className="navbar-logo object-contain select-none"
              draggable={false}
              priority
            />

            <span
              data-nav-item
              className="navbar-brand text-primary-dark font-bold"
            >
              GEAZY
            </span>
          </div>

          <div className="hidden items-center justify-center gap-5 lg:flex xl:gap-8">
            {links.map((link) => (
              <Link
                data-nav-item
                key={link.href}
                href={link.href}
                className="navbar-link text-primary hover:text-primary-dark whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <div data-nav-item>
              <Link
                href="/login"
                className="navbar-action border-primary-dark bg-accent text-primary flex items-center justify-center rounded-xl border-2 hover:-translate-y-1 hover:bg-[#EDCC94] hover:shadow-md active:translate-y-0 active:scale-95 active:shadow-none"
              >
                Masuk
              </Link>
            </div>

            <div data-nav-item>
              <Link
                href="/register"
                className="navbar-action text-primary border-primary-dark hover:bg-accent flex items-center justify-center rounded-xl border-2 hover:-translate-y-1 hover:shadow-md active:translate-y-0 active:scale-95 active:shadow-none"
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
            aria-controls={isOpen ? "mobile-navigation" : undefined}
            onClick={() => setIsOpen((prev) => !prev)}
            className="text-primary rounded-lg p-2 lg:hidden"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </nav>

        {isOpen && (
          <div
            ref={mobileNavRef}
            id="mobile-navigation"
            className="mt-4 w-full border-t border-[#DDE3D8] pt-4 pb-2 lg:hidden"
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

      <div className="navbar-spacer" aria-hidden="true" />
    </>
  );
};

export default Navbar;
