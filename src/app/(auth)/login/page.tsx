import { Suspense } from "react";
import LoginForm from "@/features/auth/container/LoginForm";
import ForgotPasswordForm from "@/features/auth/container/ForgotPasswordForm";
import VerifyOtpForm from "@/features/auth/container/VerifyOtpForm";
import ResetPasswordForm from "@/features/auth/container/ResetPasswordForm";
import VerifyEmailAddressForm from "@/features/auth/container/VerifyEmailAddressForm";
import VerifyEmailOtpForm from "@/features/auth/container/VerifyEmailOtpForm";
import GoogleAuthCallback from "@/features/auth/container/GoogleAuthCallback";

type SearchParams = Promise<{ step?: string; error?: string }>;

async function LoginStep({ searchParams }: { searchParams: SearchParams }) {
  const { step, error } = await searchParams;
  switch (step) {
    case "forgot-password":
      return <ForgotPasswordForm />;
    case "verify-otp":
      return <VerifyOtpForm />;
    case "reset-password":
      return <ResetPasswordForm />;
    case "verify-email":
      return <VerifyEmailAddressForm />;
    case "verify-email-otp":
      return <VerifyEmailOtpForm />;
    case "google":
      return <GoogleAuthCallback providerError={error} />;
    default:
      return <LoginForm />;
  }
}

export default function LoginPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<p role="status">Memuat halaman masuk…</p>}>
      <LoginStep searchParams={searchParams} />
    </Suspense>
  );
}
