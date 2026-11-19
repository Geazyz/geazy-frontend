import { AuthDividerProps } from "@/features/auth/types/type";

const AuthDivider = ({ label }: AuthDividerProps) => {
  return (
    <div className="my-6 flex w-full items-center gap-4">
      <div className="bg-primary-dark/30 h-px flex-1" />
      <span className="text-secondary-dark shrink-0 text-xs sm:text-sm">
        {label}
      </span>
      <div className="bg-primary-dark/30 h-px flex-1" />
    </div>
  );
};

export default AuthDivider;
