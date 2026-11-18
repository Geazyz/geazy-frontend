import { Card, CardContent } from "@/shared/components/ui/card";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const CTA = () => {
  return (
    <section
      id="cta"
      className="bg-background w-full px-4 py-8 sm:px-6 lg:px-8 lg:py-16"
    >
      <Card className="relative mx-auto max-w-360 overflow-hidden rounded-[32px] border-none py-0 shadow-[0_3px_4px_rgba(0,0,0,0.18)] ring-0">
        <Image
          src="/cta.webp"
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none object-cover object-center select-none"
          draggable={false}
        />

        <CardContent className="relative z-10 flex min-h-100 flex-col items-center justify-center gap-0 px-6 py-16 text-center sm:px-10 lg:min-h-150 lg:px-16 lg:py-24">
          <h2 className="text-primary text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl xl:text-[56px]">
            Setiap Suapan Berarti,
            <span className="block">Setiap Pertumbuhan Berharga</span>
          </h2>
          <p className="mt-6 max-w-175 text-sm leading-relaxed text-[#454B42] sm:text-base lg:mt-10 lg:leading-[1.9]">
            Bantu si kecil tumbuh dengan nutrisi yang lebih terarah.
            <span className="block">
              Mulai perjalanan bersama Geazy hari ini.
            </span>
          </p>
          <Link
            href="/register"
            className="group border-primary-dark bg-accent text-primary mt-8 flex w-full max-w-70 items-center justify-center gap-6 rounded-xl border px-5 py-3 text-center text-xl font-medium transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-[#EDCC94] hover:shadow-md active:translate-y-0 active:scale-95 active:shadow-none lg:mt-12"
          >
            Mulai Sekarang
            <ArrowRight className="size-5 stroke-[1.8] transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-0" />
          </Link>
        </CardContent>
      </Card>
    </section>
  );
};

export default CTA;
