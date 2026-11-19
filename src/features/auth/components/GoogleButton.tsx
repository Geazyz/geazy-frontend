import { Button } from "@/shared/components/ui/button";
import { Globe } from "lucide-react";

interface GoogleButtonProps {
  label: string;
  onClick: () => void;
}

const GoogleButton = ({ label, onClick }: GoogleButtonProps) => {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={onClick}
      className="text-primary border-primary-dark hover:bg-secondary/20 h-12 w-full gap-3 rounded-xl bg-white text-base font-semibold transition-all duration-300 ease-out hover:shadow-md active:scale-95"
    >
      <Globe className="size-5" strokeWidth={1.8} />

      {label}
    </Button>
  );
};

export default GoogleButton;
