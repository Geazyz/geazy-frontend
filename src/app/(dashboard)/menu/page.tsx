import type { Metadata } from "next";
import Menu from "@/features/menu/container/Menu";

export const metadata: Metadata = {
  title: "G-Menu | Geazy",
  description:
    "Temukan inspirasi menu MPASI berdasarkan bahan makanan yang tersedia.",
};

const Page = () => {
  return <Menu />;
};

export default Page;
