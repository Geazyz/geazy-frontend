import VerifyEmailForm from "@/features/auth/components/VerifyEmailForm";

const VerifyEmail = () => {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-[#F7F8F3] px-5 py-12">
      <div className="w-full max-w-md">
        <VerifyEmailForm />
      </div>
    </main>
  );
};

export default VerifyEmail;
