import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GrowthSummaryCardProps } from "@/features/dashboard/types/type";

const GrowthSummaryCard = ({
  label,
  value,
  count,
  icon: Icon,
  color,
}: GrowthSummaryCardProps) => {
  return (
    <article className="rounded-[22px] border border-[#E8EDE4] bg-white p-5 shadow-[0_3px_12px_rgba(30,70,45,0.03)]">
      <div className="mb-4 flex items-center justify-between">
        <div
          className={`flex size-11 items-center justify-center rounded-2xl ${color}`}
        >
          <Icon className="size-5 text-[#4C7954]" strokeWidth={1.8} />
        </div>

        <Link
          href="/growth"
          className="hover:text-primary text-[#8DA486]"
        >
          <ArrowUpRight className="size-4" />
        </Link>
      </div>

      <p className="text-xs font-medium text-[#779075]">{label}</p>

      <h3 className="text-primary mt-2 text-xl font-bold tracking-tight break-words">
        {value}
      </h3>

      <p className="mt-2 text-xs text-[#8A9B88]">{count} pengukuran tercatat</p>
    </article>
  );
};

export default GrowthSummaryCard;
