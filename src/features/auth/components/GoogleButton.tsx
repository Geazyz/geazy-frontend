import { Button } from "@/shared/components/ui/button";
import { GoogleButtonProps } from "@/features/auth/types/type";
import Image from "next/image";

const GoogleButton = ({ label, onClick }: GoogleButtonProps) => {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={onClick}
      className="text-primary border-primary-dark hover:bg-secondary/20 h-12 w-full gap-3 rounded-xl bg-white text-base font-semibold transition-all duration-300 ease-out hover:shadow-md active:scale-95"
    >
      <Image
        src="/google.webp"
        alt="google web"
        width={40}
        height={40}
        className="size-10"
      />

      {label}
    </Button>
  );
};

export default GoogleButton;
