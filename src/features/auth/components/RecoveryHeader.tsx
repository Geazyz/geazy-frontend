import { RecoveryHeaderProps } from "@/features/auth/types/type";

const RecoveryHeader = ({
  title,
  description,
  icon: Icon,
}: RecoveryHeaderProps) => {
  return (
    <div className="mb-8 flex flex-col items-center text-center">
      <div
        data-auth-animate
        className="text-primary mb-6 flex size-18 items-center justify-center rounded-2xl bg-[#E0ECD6]"
      >
        <Icon className="size-9 stroke-[1.5]" />
      </div>

      <h1
        data-auth-animate
        className="text-primary text-2xl leading-tight font-bold tracking-tight sm:text-3xl"
      >
        {title}
      </h1>

      <p
        data-auth-animate
        className="text-secondary-dark mt-4 text-sm leading-relaxed"
      >
        {description}
      </p>
    </div>
  );
};

export default RecoveryHeader;
