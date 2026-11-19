import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const MeetGeazy = () => {
  return (
    <section
      id="know-geazy"
      className="bg-background w-full px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto grid max-w-360 grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div
          data-meet="image"
          className="relative flex w-full items-center justify-center"
        >
          <Image
            src="/meet-geazy.webp"
            alt="Ilustrasi dashboard aplikasi Geazy"
            width={800}
            height={650}
            className="h-auto w-full max-w-175 object-contain select-none"
            draggable={false}
          />
        </div>

        <div className="flex flex-col items-start">
          <h2
            data-meet="content"
            className="text-primary text-[32px] leading-[1.2] font-bold tracking-tight sm:text-[42px] lg:text-[48px] xl:text-[56px]"
          >
            Kenali Geazy,
            <span className="text-secondary-dark block">Teman Tumbuh</span>
            <span className="text-secondary-dark block">Si Kecil</span>
          </h2>
          <p
            data-meet="content"
            className="mt-6 max-w-150 text-sm leading-relaxed text-[#454B42] sm:text-base lg:mt-10 lg:leading-[1.9]"
          >
            Karena setiap anak memiliki perjalanan tumbuh yang berbeda. Geazy
            membantu orang tua memahami pertumbuhan, mencatat asupan gizi, dan
            menemukan ide MPASI yang sesuai dengan kebutuhan si kecil, semua
            dalam satu tempat.
          </p>
          <div data-meet="content" className="mt-8 w-full max-w-75 lg:mt-12">
            <Link
              href="/register"
              className="group border-primary-dark bg-accent text-primary flex w-full cursor-pointer items-center justify-center gap-6 rounded-xl border px-3 py-3 text-center text-xl font-medium transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-[#EDCC94] hover:shadow-md active:translate-y-0 active:scale-95 active:shadow-none"
            >
              Jelajahi Geazy
              <ArrowRight className="size-5 stroke-[1.8] transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-0" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeetGeazy;
