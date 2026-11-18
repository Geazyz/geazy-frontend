"use client";

import { Card, CardContent } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  const router = useRouter();

  return (
    <section
      id="hero"
      className="bg-background w-full px-4 pt-7 pb-16 sm:px-6 lg:px-8"
    >
      <Card className="mx-auto max-w-360 gap-0 rounded-[32px] border-none bg-[#FBFAF6] py-0 shadow-[0_3px_4px_rgba(0,0,0,0.18)] ring-0">
        <CardContent className="grid grid-cols-1 items-center gap-10 px-6 py-10 sm:px-10 lg:min-h-150 lg:grid-cols-2 lg:gap-6 lg:px-14 lg:py-14 xl:px-16">
          <div className="flex flex-col items-start">
            <h1 className="text-primary text-[36px] leading-[1.2] font-bold tracking-tight sm:text-[48px] lg:text-[56px] xl:text-[64px]">
              Tumbuh Sehat,
              <span className="block text-[#5D8153]">Dimulai dari</span>
              <span className="block text-[#5D8153]">Suapan Pertama</span>
            </h1>

            <p className="mt-8 max-w-120 text-sm leading-relaxed text-[#454B42] sm:text-base lg:mt-12 lg:leading-[1.9]">
              Temani setiap langkah pertumbuhan si kecil dengan pemantauan
              tumbuh kembang, pencatatan gizi, dan rekomendasi MPASI yang
              personal dengan Geazy.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-12">
              <Button
                type="button"
                variant="default"
                size="lg"
                onClick={() => router.push("/login")}
                className="h-12 gap-4 rounded-2xl border-[#8AAA85] bg-[#F5D8A6] px-8 text-sm font-medium text-[#285C46] transition-all duration-300 hover:bg-[#EDCC94] sm:text-base"
              >
                Masuk Sekarang
                <ArrowRight className="size-5 stroke-[1.8] transition-transform duration-300 group-hover/button:translate-x-1" />
              </Button>

              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() =>
                  document
                    .getElementById("about")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="h-12 rounded-2xl border-[#8AAA85] bg-transparent px-8 text-sm font-medium text-[#285C46] shadow-none transition-all duration-300 hover:bg-[#E6EEDB] hover:text-[#285C46] sm:text-base"
              >
                Kenali Geazy
              </Button>
            </div>
          </div>

          <div className="relative flex w-full items-center justify-center">
            <Image
              src="/hero.webp"
              alt="Ilustrasi ibu memberikan MPASI kepada anak"
              width={773}
              height={595}
              className="h-auto w-full max-w-250 object-contain select-none"
              draggable={false}
              priority
            />
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

export default Hero;
