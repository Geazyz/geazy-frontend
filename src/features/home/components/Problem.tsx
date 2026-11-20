import { Card, CardContent } from "@/shared/components/ui/card";
import Image from "next/image";
import { challenges } from "@/features/home/data/data";

const Problem = () => {
  return (
    <section
      id="why-geazy"
      className="bg-background w-full px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-360">
        <div className="mx-auto flex max-w-200 flex-col items-center text-center">
          <h2
            data-problem="heading"
            className="text-primary text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl"
          >
            Sudahkah Si Kecil Mendapatkan
            <span className="text-secondary-dark block">Gizi Yang Tepat?</span>
          </h2>
          <p
            data-problem="heading"
            className="mt-6 max-w-160 text-sm leading-relaxed text-[#454B42] sm:text-base lg:mt-8 lg:leading-[1.9]"
          >
            Setiap orang tua ingin anaknya tumbuh sehat. Namun, memahami
            pertumbuhan dan memenuhi kebutuhan gizi anak tidak selalu mudah,
            terutama di masa MPASI.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card
            data-problem="stat-card"
            className="text-primary gap-0 rounded-2xl border-none bg-[#C9E7C2]/20 py-0 shadow-[0_3px_4px_rgba(0,0,0,0.18)] ring-0"
          >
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
                  className="h-15 w-10 lg:h-17.5 lg:w-13.5"
                />
                {Array.from({ length: 4 }).map((_, index) => (
                  <Image
                    key={index}
                    src="/person-2.svg"
                    alt="person orange"
                    width={54}
                    height={70}
                    className="h-15 w-10 lg:h-17.5 lg:w-13.5"
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          <Card
            data-problem="stat-card"
            className="gap-0 rounded-2xl border-none bg-[#D7802F]/20 py-0 text-[#7F4F23] shadow-[0_3px_4px_rgba(0,0,0,0.18)] ring-0"
          >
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
                >
                  <div
                    data-problem="progress"
                    className="h-full w-[48.3%] rounded-full bg-[#7F4F23]"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card
            data-problem="stat-card"
            className="gap-0 rounded-2xl border-none bg-[#D04D4D]/20 py-0 text-[#861D1D] shadow-[0_3px_4px_rgba(0,0,0,0.18)] ring-0"
          >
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
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#D04D4D]/60">
                  <div
                    data-problem="progress"
                    className="h-full w-1/2 rounded-full bg-[#D04D4D]"
                  />
                </div>
                <span className="shrink-0 text-xs font-semibold">23 bln</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-10">
          <h3
            data-problem="challenge-heading"
            className="text-primary text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl"
          >
            Tantangan Kecil Yang Sering Dihadapi
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {challenges.map((challenge) => {
              const Icon = challenge.icon;

              return (
                <div
                  key={challenge.title}
                  data-problem="challenge-card"
                  className="h-full"
                >
                  <Card className="h-full gap-0 rounded-2xl border-none bg-[#FBFAF6] py-0 shadow-[0_3px_4px_rgba(0,0,0,0.18)] ring-0 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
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
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
