import { ShieldCheck } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "flex items-center gap-2 text-xl font-bold font-headline text-primary",
        className
      )}
    >
      <ShieldCheck className="w-7 h-7" />
      <span>LoanProof</span>
    </Link>
  );
}
