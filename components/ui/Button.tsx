import Link from "next/link";
import { cn } from "@/lib/utils";

interface Props {
  href?: string;
  type?: "button" | "submit";
  variant?: "solid" | "outline" | "ghost";
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}

export function Button({ href, type = "button", variant = "solid", className, disabled, onClick, children }: Props) {
  const styles = cn(
    "inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 text-sm font-black uppercase tracking-[0.08em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50",
    variant === "solid" && "bg-white text-black hover:bg-zinc-200",
    variant === "outline" && "border border-current bg-transparent hover:bg-white hover:text-black",
    variant === "ghost" && "bg-transparent hover:bg-white/10",
    className
  );

  if (href) return <Link href={href} className={styles}>{children}</Link>;
  return <button type={type} className={styles} disabled={disabled} onClick={onClick}>{children}</button>;
}
