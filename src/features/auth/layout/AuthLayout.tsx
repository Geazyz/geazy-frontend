"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useAuthLayoutAnimation } from "@/features/auth/animations/auth.animation";

const AuthLayout = ({ children }: { children: ReactNode }) => {
  const containerRef = useAuthLayoutAnimation();

  return (
    <main
      ref={containerRef}
      className="bg-background grid min-h-dvh w-full grid-cols-1 gap-6 p-6 lg:grid-cols-2"
    >
      <div className="flex min-w-0 flex-col px-2 sm:px-10">
        <header className="flex items-center justify-between gap-4">
          <Link
            href="/"
            data-auth-layout="header"
            className="flex items-center gap-2"
          >
            <Image
              src="/logo.webp"
              alt="Geazy Logo"
              width={48}
              height={48}
              className="object-contain select-none"
              draggable={false}
            />

            <span className="text-primary-dark text-2xl font-extrabold">
              GEAZY
            </span>
          </Link>
          <Link
            href="/"
            data-auth-layout="header"
            className="group text-secondary-dark hover:text-primary flex items-center gap-2 text-xs font-medium transition-colors sm:text-sm"
          >
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />

            <span>Kembali ke Beranda</span>
          </Link>
        </header>

        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-110">{children}</div>
        </div>
      </div>

      <div
        data-auth-layout="panel"
        className="relative hidden items-center justify-center overflow-hidden rounded-[32px] bg-[#E0ECD6] lg:flex"
      >
        <Image
          data-auth-layout="image"
          src="/auth.webp"
          alt="Ilustrasi ibu dan anak Geazy"
          width={1429}
          height={1101}
          priority
          className="h-auto w-full object-contain select-none"
          draggable={false}
        />
      </div>
    </main>
  );
};

export default AuthLayout;
