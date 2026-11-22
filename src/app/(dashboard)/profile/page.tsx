import type { Metadata } from "next";
import Profile from "@/features/profile/container/Profile";

export const metadata: Metadata = {
  title: "Profil Keluarga | Geazy",
  description: "Kelola informasi akun orang tua dan profil anak di Geazy.",
};

const Page = () => {
  return <Profile />;
};

export default Page;
