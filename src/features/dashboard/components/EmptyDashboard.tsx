import Link from "next/link";
import { ArrowRight, Baby } from "lucide-react";

export default function EmptyDashboard() {
  return (
    <section className="flex min-h-120 flex-col items-center justify-center rounded-[28px] border border-[#E4EBDD] bg-white p-8 text-center">
      <div className="mb-5 flex size-20 items-center justify-center rounded-3xl bg-[#E0ECD6]">
        <Baby className="text-primary size-10" />
      </div>

      <h2 className="text-primary text-2xl font-bold">
        Mulai dengan profil si kecil
      </h2>

      <p className="mt-3 max-w-md text-sm leading-7 text-[#6F866D]">
        Tambahkan profil anak agar kamu dapat mencatat pengukuran dan asupan
        makanannya.
      </p>

      <Link
        href="/children"
        className="border-primary bg-accent text-primary mt-7 inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold hover:bg-[#EDCC94]"
      >
        Kelola Profil Anak
        <ArrowRight className="size-4" />
      </Link>
    </section>
  );
}
