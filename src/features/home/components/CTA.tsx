import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const CTA = () => {
  return (
    <section id="cta" className="w-full px-4 py-8 sm:px-6 lg:px-8 lg:py-16">
      <div className="relative mx-auto w-full max-w-360 overflow-hidden rounded-[32px]">
        <Image
          src="/cta.webp"
          alt="cta image"
          fill
          className="pointer-events-none object-center select-none"
          draggable={false}
        />

        <div className="relative z-10 flex min-h-100 flex-col items-center justify-center gap-0 px-6 py-16 text-center sm:px-10 lg:min-h-150 lg:px-16 lg:py-24">
          <h2
            data-cta="content"
            className="text-primary text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl xl:text-[56px]"
          >
            Setiap Suapan Berarti,
            <span className="block">Setiap Pertumbuhan Berharga</span>
          </h2>
          <p
            data-cta="content"
            className="mt-6 max-w-175 text-sm leading-relaxed text-[#454B42] sm:text-base lg:mt-10 lg:leading-[1.9]"
          >
            Bantu si kecil tumbuh dengan nutrisi yang lebih terarah.
            <span className="block">
              Mulai perjalanan bersama Geazy hari ini.
            </span>
          </p>
          <div data-cta="content" className="mt-8 w-full max-w-70 lg:mt-12">
            <Link
              href="/register"
              className="group border-primary-dark bg-accent text-primary flex w-full items-center justify-center gap-6 rounded-xl border px-5 py-3 text-center text-xl font-medium transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-[#EDCC94] hover:shadow-md active:translate-y-0 active:scale-95 active:shadow-none"
            >
              Mulai Sekarang
              <ArrowRight className="size-5 stroke-[1.8] transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-0" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
