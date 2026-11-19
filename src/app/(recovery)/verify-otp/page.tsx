import VerifyOtpForm from "@/features/auth/container/VerifyOtpForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verifikasi OTP | Geazy",
  description: "Verifikasi kode OTP akun Geazy kamu.",
};

const page = () => {
  return <VerifyOtpForm />;
};

export default page;
