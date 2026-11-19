import ForgotPasswordForm from "@/features/auth/container/ForgotPasswordForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lupa Kata Sandi | Geazy",
  description: "Pulihkan akses akun Geazy kamu.",
};

const page = () => {
  return <ForgotPasswordForm />;
};

export default page;
