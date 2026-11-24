import type { Metadata } from "next";
import VerifyEmailOtpForm from "@/features/auth/container/VerifyEmailOtpForm";

export const metadata: Metadata = {
  title: "Kode OTP | Geazy",
};

const page = () => {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-[#F7F8F3] px-5 py-10">
      <div className="w-full max-w-md">
        <VerifyEmailOtpForm />
      </div>
    </main>
  );
};

export default page;
