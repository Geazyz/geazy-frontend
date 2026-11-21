import type { Metadata } from "next";
import Growth from "@/features/growth/container/Growth";

export const metadata: Metadata = {
  title: "G-Growth | Geazy",
  description:
    "Pantau berat badan, panjang badan, dan riwayat pertumbuhan anak.",
};

const Page = () => {
  return <Growth />;
};

export default Page;
