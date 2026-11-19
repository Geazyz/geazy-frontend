import { Card, CardContent } from "@/shared/components/ui/card";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const Hero = () => {
  return (
    <section
      id="hero"
      className="bg-background w-full px-4 pt-7 pb-16 sm:px-6 lg:px-8"
    >
      <Card className="bg-card mx-auto flex h-[80vh] max-w-360 justify-center gap-0 rounded-[32px] border-none py-0 shadow-[0_3px_4px_rgba(0,0,0,0.18)] ring-0">
        <CardContent className="grid grid-cols-1 items-center gap-10 px-6 py-10 sm:px-10 lg:min-h-150 lg:grid-cols-2 lg:gap-6 lg:px-14 lg:py-14 xl:px-16">
          <div className="flex flex-col items-start">
            <h1 className="text-primary text-[36px] leading-[1.2] font-bold tracking-tight sm:text-[48px] lg:text-[56px] xl:text-[64px]">
              <span data-hero="line" className="block">
                Tumbuh Sehat,
              </span>
              <span data-hero="line" className="text-secondary-dark block">
                Dimulai dari
              </span>
              <span data-hero="line" className="text-secondary-dark block">
                Suapan Pertama
              </span>
            </h1>

            <p
              data-hero="description"
              className="mt-8 max-w-140 text-sm leading-relaxed text-[#454B42] sm:text-base lg:mt-12 lg:leading-[1.9]"
            >
              Temani setiap langkah pertumbuhan si kecil dengan pemantauan
              tumbuh kembang, pencatatan gizi, dan rekomendasi MPASI yang
              personal dengan Geazy.
            </p>

            <div className="mt-8 flex w-full max-w-120 items-center gap-2 lg:mt-12">
              <div data-hero="button" className="min-w-0 flex-1">
                <Link
                  href="/login"
                  className="group border-primary-dark bg-accent text-primary flex w-full items-center justify-center gap-1 rounded-xl border px-3 py-3 text-center text-sm font-medium transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-[#EDCC94] hover:shadow-md active:translate-y-0 active:scale-95 active:shadow-none sm:gap-2 sm:px-5 sm:text-xl"
                >
                  Masuk Sekarang
                  <ArrowRight className="hidden size-4 stroke-[1.8] transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-0 sm:block sm:size-5" />
                </Link>
              </div>

              <div data-hero="button" className="min-w-0 flex-1">
                <Link
                  href="#know-geazy"
                  className="text-primary border-primary-dark hover:bg-secondary/30 flex w-full items-center justify-center rounded-xl border px-5 py-3 text-center text-sm font-medium transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md active:translate-y-0 active:scale-95 active:shadow-none sm:text-xl"
                >
                  Kenali Geazy
                </Link>
              </div>
            </div>
          </div>

          <div
            data-hero="image"
            className="relative flex w-full items-center justify-center"
          >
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
