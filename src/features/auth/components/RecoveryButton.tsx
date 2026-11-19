import { ArrowRight, LoaderCircle } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { RecoveryButtonProps } from "@/features/auth/types/type";

const RecoveryButton = ({
  label,
  isSubmitting,
  disabled,
}: RecoveryButtonProps) => {
  return (
    <div data-auth-animate>
      <Button
        type="submit"
        disabled={isSubmitting || disabled}
        className="group border-primary-dark bg-accent text-primary mt-2 h-12 w-full cursor-pointer gap-3 rounded-xl border text-base font-semibold transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-[#EDCC94] hover:shadow-md active:translate-y-0 active:scale-95 active:shadow-none disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <LoaderCircle className="size-5 animate-spin" />
            Memproses...
          </>
        ) : (
          <>
            {label}
            <ArrowRight className="size-5 stroke-[1.8] transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-0" />
          </>
        )}
      </Button>
    </div>
  );
};

export default RecoveryButton;
