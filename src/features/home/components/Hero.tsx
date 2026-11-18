import { Card, CardContent } from "@/shared/components/ui/card";
import Image from "next/image";
import { cn } from "cn";
import Link from "next/link";
import { buttonVariants } from "@/shared/components/ui/button";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="hero"
      className="bg-background w-full px-4 pt-7 pb-16 sm:px-6 lg:px-8"
    >
      <Card
        className={cn(
          "mx-auto max-w-360 gap-0 rounded-[32px] border-none bg-[#FBFAF6] py-0 shadow-[0_3px_4px_rgba(0,0,0,0.18)] ring-0",
        )}
      >
        <CardContent
          className={cn(
            "grid grid-cols-1 items-center gap-10 px-6 py-10 sm:px-10 lg:min-h-150 lg:grid-cols-2 lg:gap-6 lg:px-14 lg:py-14 xl:px-16",
          )}
        >
          <div className="flex flex-col items-start">
            <h1
              className={cn(
                "text-[36px] leading-[1.2] font-bold tracking-tight text-[#285C46] sm:text-[48px] lg:text-[56px] xl:text-[64px]",
              )}
            >
              Tumbuh Sehat,
              <span className="block text-[#5D8153]">Dimulai dari</span>
              <span className="block text-[#5D8153]">Suapan Pertama</span>
            </h1>

            <p
              className={cn(
                "mt-8 max-w-120 text-sm leading-relaxed",
                "text-[#454B42] sm:text-base",
                "lg:mt-12 lg:leading-[1.9]",
              )}
            >
              Temani setiap langkah pertumbuhan si kecil dengan pemantauan
              tumbuh kembang, pencatatan gizi, dan rekomendasi MPASI yang
              personal dengan Geazy.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-12">
              <Link
                href="/login"
                className={cn(
                  buttonVariants({
                    variant: "default",
                    size: "lg",
                  }),
                  "h-12 gap-4 rounded-2xl px-8",
                  "border border-[#8AAA85]",
                  "bg-[#F5D8A6] text-[#285C46]",
                  "hover:bg-[#EDCC94]",
                  "text-sm font-medium sm:text-base",
                  "transition-all duration-300",
                )}
              >
                Masuk Sekarang
                <ArrowRight
                  className={cn(
                    "size-5 stroke-[1.8]",
                    "transition-transform duration-300",
                    "group-hover/button:translate-x-1",
                  )}
                />
              </Link>

              <Link
                href="#about"
                className={cn(
                  buttonVariants({
                    variant: "outline",
                    size: "lg",
                  }),
                  "h-12 rounded-2xl px-8",
                  "border-[#8AAA85] bg-transparent",
                  "text-[#285C46] hover:text-[#285C46]",
                  "hover:bg-[#E6EEDB]",
                  "text-sm font-medium sm:text-base",
                  "shadow-none transition-all duration-300",
                )}
              >
                Kenali Geazy
              </Link>
            </div>
          </div>

          <div className="relative flex w-full items-center justify-center">
            <Image
              src="/hero.webp"
              alt="Ilustrasi ibu memberikan MPASI kepada anak"
              width={773}
              height={595}
              className="h-auto w-full max-w-200 object-contain select-none"
              draggable={false}
            />
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

export default Hero;
