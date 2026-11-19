import { ComponentProps } from "react";
import { Input } from "@/shared/components/ui/input";
import { LucideIcon } from "lucide-react";

export interface GoogleButtonProps {
  label: string;
  onClick: () => void;
}

export interface AuthInputProps extends ComponentProps<typeof Input> {
  label: string;
  icon: LucideIcon;
}

export interface PasswordInputProps extends ComponentProps<typeof Input> {
  label: string;
}

export interface AuthDividerProps {
  label: string;
}
