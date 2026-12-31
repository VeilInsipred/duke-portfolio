import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  sub?: ReactNode;
  action?: { label: string; href: string };
  align?: "left" | "center";
};

export default function SectionHeader({
  eyebrow,
  title,
  sub,
  action,
  align = "left",
}: Props) {
  return (
    <Reveal>
      <div
        className={
          align === "center"
            ? "flex flex-col items-center text-center"
            : "flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        }
      >
        <div className={align === "center" ? "max-w-2xl" : "max-w-2xl"}>
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="section-title mt-4">{title}</h2>
          {sub ? <p className="section-sub mt-4">{sub}</p> : null}
        </div>
        {action ? (
          <Link href={action.href} className="link-arrow shrink-0">
            {action.label}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        ) : null}
      </div>
    </Reveal>
  );
}
