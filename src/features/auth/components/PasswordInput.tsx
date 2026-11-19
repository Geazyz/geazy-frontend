"use client";

import { useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { Input } from "@/shared/components/ui/input";
import { PasswordInputProps } from "@/features/auth/types/type";

const PasswordInput = ({ label, id, ...props }: PasswordInputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-primary text-sm font-semibold">
        {label}
      </label>

      <div className="relative">
        <LockKeyhole className="text-secondary-dark pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 stroke-[1.5]" />

        <Input
          {...props}
          id={id}
          type={showPassword ? "text" : "password"}
          className="border-primary-dark/40 text-primary focus-visible:border-primary focus-visible:ring-primary/20 h-12 rounded-xl bg-white pr-12 pl-12 text-sm shadow-none"
        />

        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="text-secondary-dark hover:text-primary absolute top-1/2 right-4 flex -translate-y-1/2 cursor-pointer items-center justify-center transition-colors active:scale-90"
        >
          {showPassword ? (
            <EyeOff className="size-5 stroke-[1.5]" />
          ) : (
            <Eye className="size-5 stroke-[1.5]" />
          )}
        </button>
      </div>
    </div>
  );
};

export default PasswordInput;
