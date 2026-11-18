import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";

const navigationLinks = [
  { label: "Beranda", href: "#hero" },
  { label: "Permasalahan Gizi", href: "#problem" },
  { label: "Tentang Geazy", href: "#about" },
  { label: "Cara Kerja", href: "#how-it-works" },
];

const accountLinks = [
  { label: "Masuk", href: "/login" },
  { label: "Daftar Akun", href: "/register" },
];

const Footer = async () => {
  "use cache";
  cacheLife("days");

  return (
    <footer className="bg-card border-primary-dark w-full rounded-t-[32px] border-t">
      <div className="mx-auto max-w-360 px-6 pt-10 pb-6 sm:px-10 lg:px-14 lg:pt-12">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-[2fr_1.4fr_0.6fr]">
          <div className="col-span-2 flex flex-col items-start lg:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/logo.webp"
                alt="Geazy Logo"
                width={42}
                height={42}
                className="object-contain select-none"
                draggable={false}
              />
              <span className="text-primary text-2xl font-extrabold tracking-tight">
                geazy
              </span>
            </Link>

            <p className="text-secondary-dark mt-6 max-w-100 text-sm leading-relaxed sm:text-base lg:mt-8 lg:leading-[1.8]">
              Teman orang tua dalam memantau pertumbuhan, memahami kebutuhan
              gizi, dan menyiapkan MPASI si kecil.
            </p>

            <div className="text-secondary-dark mt-4 flex items-center gap-3">
              <Heart className="size-5 shrink-0 stroke-[1.5]" />
              <span className="text-sm font-semibold">
                Untuk Setiap Langkah Kecil Yang Berarti
              </span>
            </div>
          </div>

          <div className="flex flex-col items-start gap-4">
            <h3 className="text-primary text-lg font-bold">Navigasi</h3>
            <nav className="flex flex-col items-start gap-3">
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-secondary-dark hover:text-primary text-sm transition-all duration-300 ease-out hover:translate-x-1 sm:text-base"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-col items-start gap-4">
            <h3 className="text-primary text-lg font-bold">Akun</h3>
            <nav className="flex flex-col items-start gap-3">
              {accountLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-secondary-dark hover:text-primary text-sm transition-all duration-300 ease-out hover:translate-x-1 sm:text-base"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="border-secondary-dark/60 mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-5">
          <p className="text-secondary-dark text-sm">
            &copy; {new Date().getFullYear()} | Geazy
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
