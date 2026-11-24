import { Metadata } from "next";
import VerifyEmailAddressForm from "@/features/auth/container/VerifyEmailAddressForm";

export const metadata: Metadata = {
  title: "Verifikasi Email | Geazy",
  description: "Verifikasi alamat email akun Geazy.",
};

const Page = () => {
  return <VerifyEmailAddressForm />;
};

export default Page;
