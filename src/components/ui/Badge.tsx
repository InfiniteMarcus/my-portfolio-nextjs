import { ReactNode } from "react";

type Variant = "default" | "accent" | "mono" | "inverted";

type Props = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

const variantStyles: Record<Variant, string> = {
  default: "bg-white/5 text-zinc-300 border-white/10",
  accent: "bg-brand-primary/20 text-red-200 border-brand-primary/40",
  mono: "bg-white/10 text-zinc-100 border-white/20 font-mono",
  inverted: "bg-zinc-100 text-zinc-950 border-zinc-200 font-semibold",
};

export function Badge({
  children,
  variant = "default",
  className = "",
}: Props) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
