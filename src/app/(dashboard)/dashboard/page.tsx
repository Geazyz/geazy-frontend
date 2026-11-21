import DashboardOverview from "@/features/dashboard/components/DashboardOverview";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard | Geazy",
  description: "Ringkasan pertumbuhan, catatan nutrisi, dan rekomendasi MPASI.",
};

const page = () => {
  return <DashboardOverview />;
};

export default page;
