import { ChartNoAxesCombined, NotebookText, Soup } from "lucide-react";

export const challenges = [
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

export const steps = [
  {
    id: 1,
    title: "Buat Profil Si Kecil",
    description:
      "Masukkan informasi dasar anak untuk pengalaman yang lebih personal.",
  },
  {
    id: 2,
    title: "Pantau Pertumbuhan",
    description:
      "Catat berat dan panjang badan untuk memahami perkembangan anak.",
  },
  {
    id: 3,
    title: "Catat Makanan Harian",
    description:
      "Tuliskan makanan yang dikonsumsi si kecil untuk mengetahui perkiraan asupan gizinya.",
  },
  {
    id: 4,
    title: "Temukan Menu MPASI",
    description:
      "Dapatkan ide menu sesuai usia, asupan, dan bahan yang tersedia di rumah.",
  },
];

export const navigationLinks = [
  { label: "Beranda", href: "#hero" },
  { label: "Permasalahan Gizi", href: "#problem" },
  { label: "Tentang Geazy", href: "#about" },
  { label: "Cara Kerja", href: "#how-it-works" },
];

export const accountLinks = [
  { label: "Masuk", href: "/login" },
  { label: "Daftar Akun", href: "/register" },
];
