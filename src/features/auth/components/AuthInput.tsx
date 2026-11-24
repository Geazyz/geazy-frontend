import { Input } from "@/shared/components/ui/input";

import type { AuthInputProps } from "@/features/auth/types/type";

const AuthInput = ({
  label,
  icon: Icon,
  id,
  className,
  disabled,
  ...props
}: AuthInputProps) => {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-primary text-sm font-semibold">
        {label}
      </label>

      <div className="relative">
        <Icon className="text-secondary-dark pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 stroke-[1.5]" />

        <Input
          {...props}
          id={id}
          disabled={disabled}
          className={[
            "border-primary-dark/40",
            "text-primary",
            "focus-visible:border-primary",
            "focus-visible:ring-primary/20",
            "h-12 rounded-xl bg-white",
            "pl-12 text-sm shadow-none",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
        />
      </div>
    </div>
  );
};

export default AuthInput;
