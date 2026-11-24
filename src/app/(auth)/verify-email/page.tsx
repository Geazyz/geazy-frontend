import { Metadata } from "next";
import VerifyEmail from "@/features/auth/container/VerifyEmail";

export const metadata: Metadata = {
  title: "Verifikasi Email | Geazy",
  description: "Verifikasi alamat email akun Geazy.",
};

const Page = () => {
  return <VerifyEmail />;
};

export default Page;
