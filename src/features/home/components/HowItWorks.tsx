import { Card, CardContent } from "@/shared/components/ui/card";
import { steps } from "@/features/home/data/data";

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="bg-background w-full px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-360">
        <div className="mx-auto flex max-w-200 flex-col items-center text-center">
          <h2
            data-how="heading"
            className="text-primary text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl"
          >
            Empat Langkah Kecil,
            <span className="text-secondary-dark block">
              Untuk Tumbuh Lebih Baik
            </span>
          </h2>
          <p
            data-how="heading"
            className="mt-6 max-w-175 text-sm leading-relaxed text-[#454B42] sm:text-base lg:mt-8 lg:leading-[1.9]"
          >
            Mulai perjalanan si kecil bersama Geazy. Pantau pertumbuhan, pahami
            kebutuhan gizinya, dan siapkan menu MPASI dengan lebih mudah.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.id} data-how="card" className="h-full min-w-0">
              <Card className="text-primary h-full gap-0 rounded-2xl border-none bg-[#FBFAF6] py-0 shadow-[0_3px_4px_rgba(0,0,0,0.25)] ring-0 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="flex h-full flex-col items-start gap-0 p-5 lg:p-6">
                  <div className="text-primary flex size-16 items-center justify-center rounded-2xl bg-[#C9E7C2] text-4xl font-bold">
                    {step.id}
                  </div>
                  <h3 className="mt-5 text-base font-bold lg:text-lg">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed lg:text-base lg:leading-[1.8]">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
