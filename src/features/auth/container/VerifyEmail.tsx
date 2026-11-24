import RecoveryHeader from "../components/RecoveryHeader";
import { MailCheck } from "lucide-react";
import VerifyEmailForm from "@/features/auth/components/VerifyEmailForm";

const VerifyEmail = () => {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#F7F8F3] px-5 py-10">
      <div className="w-full max-w-md rounded-[28px] border border-[#E6ECE2] bg-white p-6 shadow-sm sm:p-9">
        <RecoveryHeader
          title="Verifikasi Email"
          description="Masukkan kode OTP 5 digit untuk mengaktifkan akun Geazy."
          icon={MailCheck}
        />

        <VerifyEmailForm />
      </div>
    </div>
  );
};

export default VerifyEmail;
