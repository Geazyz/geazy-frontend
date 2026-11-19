import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

const RecoveryLayout = ({ children }: { children: ReactNode }) => {
  return (
    <main className="bg-background flex min-h-dvh w-full items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex w-full max-w-120 flex-col items-center gap-6 sm:gap-8">
        <Link href="/" className="flex items-center gap-2">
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

        <div className="border-primary-dark/20 w-full rounded-3xl border bg-white p-5 shadow-[0_3px_12px_rgba(0,0,0,0.05)] sm:rounded-[32px] sm:p-10">
          {children}
        </div>

        <p className="text-secondary-dark text-center text-xs">© Geazy</p>
      </div>
    </main>
  );
};

export default RecoveryLayout;
