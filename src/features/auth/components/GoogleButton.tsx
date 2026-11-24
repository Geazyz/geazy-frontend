import { buttonVariants } from "@/shared/components/ui/button";
import { cn } from "@/shared/lib/utils";
import Image from "next/image";

const GoogleButton = ({ label }: { label: string }) => {
  const apiBase = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
  if (!apiBase) return <p className="text-sm">Login Google belum tersedia.</p>;

  return (
    <a
      href={`${apiBase}/auth/google/start`}
      className={cn(
        buttonVariants({ variant: "outline" }),
        "text-primary border-primary-dark hover:bg-secondary/20 h-12 w-full gap-3 rounded-xl bg-white text-base font-semibold transition-all duration-300 ease-out hover:shadow-md active:scale-95",
      )}
    >
      <Image
        src="/google.webp"
        alt=""
        width={40}
        height={40}
        className="size-10"
      />

      {label}
    </a>
  );
};

export default GoogleButton;
