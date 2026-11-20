"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useNotFoundAnimation } from "@/features/not-found/animation/notFound.animation";

const NotFoundContainer = () => {
  const containerRef = useNotFoundAnimation();

  return (
    <main
      ref={containerRef}
      className="bg-background relative flex min-h-dvh w-full flex-col overflow-hidden px-6 py-6 sm:px-10 lg:px-14"
    >
      <header data-not-found="header" className="mx-auto w-full max-w-360">
        <Link href="/" className="inline-flex items-center gap-2">
          <Image
            src="/logo.webp"
            alt="Geazy Logo"
            width={48}
            height={48}
            className="object-contain select-none"
            draggable={false}
          />

          <span className="text-primary-dark text-2xl font-extrabold">
            GEAZY
          </span>
        </Link>
      </header>

      <section className="mx-auto flex w-full max-w-300 flex-1 flex-col items-center justify-center gap-8 py-10 lg:flex-row lg:gap-16 lg:py-16">
        <div
          data-not-found="illustration"
          className="flex w-full flex-1 items-center justify-center"
        >
          <Image
            src="/not-found.webp"
            alt="Ilustrasi ibu dan anak yang kebingungan mencari jalan"
            width={1248}
            height={1248}
            sizes="(max-width: 640px) 80vw, (max-width: 1024px) 400px, 45vw"
            priority
            className="pointer-events-none h-auto w-full max-w-75 object-contain select-none sm:max-w-100 lg:max-w-140"
            draggable={false}
          />
        </div>

        <div className="flex w-full flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          <span
            data-not-found="content"
            className="border-primary-dark/30 text-secondary-dark mb-5 rounded-full border bg-[#C9E7C2]/30 px-4 py-1.5 text-sm font-bold tracking-widest"
          >
            ERROR 404
          </span>

          <h1
            data-not-found="content"
            className="text-primary text-3xl leading-[1.2] font-bold tracking-tight sm:text-4xl lg:text-5xl xl:text-[56px]"
          >
            Oops! Sepertinya
            <span className="block">Kita Tersesat.</span>
          </h1>

          <p
            data-not-found="content"
            className="text-secondary-dark mt-5 max-w-110 text-sm leading-relaxed sm:text-base lg:mt-6 lg:text-lg lg:leading-[1.8]"
          >
            Halaman yang kamu cari tidak ditemukan. Yuk, kembali ke beranda dan
            lanjutkan perjalanan tumbuh sehat si kecil bersama Geazy.
          </p>

          <div
            data-not-found="content"
            className="mt-8 w-full max-w-80 lg:mt-10"
          >
            <Link
              href="/"
              className="group border-primary-dark bg-accent text-primary flex w-full items-center justify-center gap-3 rounded-xl border px-6 py-3.5 text-base font-semibold transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-[#EDCC94] hover:shadow-md active:translate-y-0 active:scale-95 active:shadow-none"
            >
              <ArrowLeft className="size-5 stroke-[1.8] transition-transform duration-300 group-hover:-translate-x-1 group-active:translate-x-0" />
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default NotFoundContainer;
