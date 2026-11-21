import type { Metadata } from "next";

import NutriLog from "@/features/nutrilog/container/NutriLog";

export const metadata: Metadata = {
  title: "G-NutriLog | Geazy",
  description:
    "Catat makanan, pantau asupan nutrisi, dan lihat riwayat makan anak.",
};

const Page = () => {
  return <NutriLog />;
};

export default Page;
