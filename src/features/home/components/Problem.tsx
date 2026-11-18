import { Card, CardContent } from "@/shared/components/ui/card";
import { ChartNoAxesCombined, NotebookText, Soup } from "lucide-react";
import Image from "next/image";

const challenges = [
  {
    icon: ChartNoAxesCombined,
    iconBg: "bg-[#C9E7C2]",
    iconColor: "text-primary",
    title: "Tumbuhnya sudah sesuai belum, ya?",
    description:
      "Hasil timbang dan grafik pertumbuhan terkadang sulit dipahami tanpa penjelasan yang sederhana.",
  },
  {
    icon: NotebookText,
    iconBg: "bg-[#D7802F]/40",
    iconColor: "text-[#7F4F23]",
    title: "Gizinya hari ini sudah cukup?",
    description:
      "Mengetahui kandungan nutrisi dari setiap suapan bukan hal yang mudah dilakukan setiap hari.",
  },
  {
    icon: Soup,
    iconBg: "bg-[#D04D4D]/40",
    iconColor: "text-[#861D1D]",
    title: "Besok masa MPASI apa lagi, ya?",
    description:
      "Menentukan menu yang sesuai usia, bervariasi, dan memakai bahan di rumah bisa membingungkan.",
  },
];

const ChildIcon = ({ className }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 24 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="5" r="4.5" />

      <path d="M8 11C9 10 15 10 16 11L21 21C22 23 19 24 18 22L16 18V24L15 30C15 33 11.5 32 11.5 30V24H10.5V30C10.5 32 7 33 7 30L6 24V18L4 22C3 24 0 23 1 21L6 12Z" />
    </svg>
  );
};

const Problem = () => {
  return (
    <section
      id="problem"
      className="bg-background w-full px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-360">
        <div className="mx-auto flex max-w-200 flex-col items-center text-center">
          <h2 className="text-primary text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Sudahkah Si Kecil Mendapatkan
            <span className="text-secondary-dark block">Gizi Yang Tepat?</span>
          </h2>
          <p className="mt-6 max-w-160 text-sm leading-relaxed text-[#454B42] sm:text-base lg:mt-8 lg:leading-[1.9]">
            Setiap orang tua ingin anaknya tumbuh sehat. Namun, memahami
            pertumbuhan dan memenuhi kebutuhan gizi anak tidak selalu mudah,
            terutama di masa MPASI.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card className="text-primary gap-0 rounded-2xl border-none bg-[#C9E7C2]/20 py-0 shadow-[0_3px_4px_rgba(0,0,0,0.18)] ring-0">
            <CardContent className="flex h-full flex-col gap-0 p-5 lg:p-6">
              <h3 className="text-4xl font-bold tracking-tight lg:text-5xl">
                19,8%
              </h3>
              <p className="mt-4 text-sm leading-relaxed font-medium lg:text-base">
                Hampir 1 dari 5 balita di Indonesia mengalami stunting pada 2024
              </p>
              <div className="mt-auto flex items-center gap-1 pt-8">
                <Image
                  src="person-1.svg"
                  alt="person orange"
                  width={54}
                  height={70}
                />
                {Array.from({ length: 4 }).map((_, index) => (
                  <Image
                    key={index}
                    src="/person-2.svg"
                    alt="person orange"
                    width={54}
                    height={70}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="gap-0 rounded-2xl border-none bg-[#D7802F]/20 py-0 text-[#7F4F23] shadow-[0_3px_4px_rgba(0,0,0,0.18)] ring-0">
            <CardContent className="flex h-full flex-col gap-0 p-5 lg:p-6">
              <h3 className="text-4xl font-bold tracking-tight lg:text-5xl">
                48,3%
              </h3>
              <p className="mt-4 text-sm leading-relaxed font-medium lg:text-base">
                Anak usia 6–23 bulan memenuhi standar minimum keragaman makanan
                pada 2024
              </p>
              <div className="mt-auto pt-8 pb-4">
                <div
                  className="h-2.5 w-full overflow-hidden rounded-full bg-[#7F4F23]/60"
                  role="progressbar"
                  aria-label="Keragaman makanan anak"
                  aria-valuenow={48.3}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div className="h-full w-[48.3%] rounded-full bg-[#7F4F23]" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="gap-0 rounded-2xl border-none bg-[#D04D4D]/20 py-0 text-[#861D1D] shadow-[0_3px_4px_rgba(0,0,0,0.18)] ring-0">
            <CardContent className="flex h-full flex-col gap-0 p-5 lg:p-6">
              <h3 className="flex items-baseline gap-2 text-4xl font-bold tracking-tight lg:text-5xl">
                6 – 23
                <span className="text-base font-semibold lg:text-xl">
                  bulan
                </span>
              </h3>
              <p className="mt-4 text-sm leading-relaxed font-medium lg:text-base">
                Masa MPASI bertepatan dengan periode tingginya risiko gangguan
                pertumbuhan dan kekurangan zat gizi.
              </p>
              <div className="mt-auto flex items-center gap-2 pt-5 pb-3">
                <span className="shrink-0 text-xs font-semibold">6 bln</span>
                <div
                  className="h-2 w-full overflow-hidden rounded-full bg-[#D04D4D]/60"
                  aria-hidden="true"
                >
                  <div className="h-full w-1/2 rounded-full bg-[#D04D4D]" />
                </div>
                <span className="shrink-0 text-xs font-semibold">23 bln</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-10">
          <h3 className="text-primary text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            Tantangan Kecil Yang Sering Dihadapi
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {challenges.map((challenge) => {
              const Icon = challenge.icon;

              return (
                <Card
                  key={challenge.title}
                  className="gap-0 rounded-2xl border-none bg-[#FBFAF6] py-0 shadow-[0_3px_4px_rgba(0,0,0,0.18)] ring-0 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg"
                >
                  <CardContent className="text-primary flex flex-col gap-0 p-5 lg:p-6">
                    <div
                      className={`flex size-14 items-center justify-center rounded-2xl ${challenge.iconBg}`}
                    >
                      <Icon
                        className={`size-6 ${challenge.iconColor}`}
                        strokeWidth={1.5}
                      />
                    </div>
                    <h4 className="mt-5 text-sm font-bold lg:text-base">
                      &ldquo;{challenge.title}&rdquo;
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed lg:text-base lg:leading-[1.8]">
                      {challenge.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
