import ResetPasswordForm from "@/features/auth/container/ResetPasswordForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Atur Ulang Kata Sandi | Geazy",
  description: "Buat kata sandi baru untuk akun Geazy.",
};

const page = () => {
  return <ResetPasswordForm />;
};

export default page;
