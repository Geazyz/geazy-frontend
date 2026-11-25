import Link from "next/link";
import { ArrowUpRight, Settings2, UserRound } from "lucide-react";
import type { AuthUserDTO } from "@/shared/repository/auth/dto";

const ProfileAccountCard = ({ user }: { user: AuthUserDTO }) => {
  return (
    <section className="rounded-[24px] border border-[#E6ECE2] bg-white p-5 sm:p-6">
      <div className="mb-5 flex items-center gap-2">
        <UserRound className="size-5 text-[#5D8153]" />

        <h2 className="text-lg font-bold text-[#285C46]">Informasi Akun</h2>
      </div>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="flex size-18 shrink-0 items-center justify-center rounded-full bg-[#E0ECD6]">
          <UserRound className="size-9 text-[#5D8153]" />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-base font-bold text-[#285C46]">
            {user.display_name || "Akun Orang Tua"}
          </h3>

          <p className="mt-1 text-sm leading-6 text-[#789174]">{user.email}</p>
        </div>

        <Link
          href="/auth/account"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-[#DCE8D5] px-4 text-sm font-semibold text-[#285C46] hover:bg-[#F0F5EC]"
        >
          <Settings2 className="size-4" />
          Pengaturan
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </section>
  );
};

export default ProfileAccountCard;
