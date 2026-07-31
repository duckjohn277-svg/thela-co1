import { Link } from "@tanstack/react-router";
import { cva, type VariantProps } from "class-variance-authority";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import { WarliOrnament } from "@/components/warli";

/* ---------- Scroll reveal ---------- */

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("min-w-0", shown ? "reveal-shown" : "reveal-hidden", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ---------- Copper button ---------- */

const copperButton = cva(
  "inline-flex items-center justify-center gap-2 rounded-sm text-xs font-medium uppercase tracking-[0.22em] transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        solid:
          "bg-[image:var(--gradient-ember)] text-primary-foreground shadow-[var(--shadow-deep)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-lantern)]",
        outline:
          "border border-copper/60 text-brass hover:border-brass hover:bg-copper/15 hover:-translate-y-0.5",
        paper:
          "bg-umber text-foreground hover:bg-copper hover:text-primary-foreground hover:-translate-y-0.5",
        ghost: "text-brass/80 hover:text-brass",
      },
      size: {
        sm: "h-9 px-5",
        md: "h-12 px-8",
        lg: "h-14 px-10 text-[0.8rem]",
      },
    },
    defaultVariants: { variant: "solid", size: "md" },
  },
);

type CopperButtonProps = VariantProps<typeof copperButton> & {
  className?: string;
  children: ReactNode;
};

export function CopperButton({
  className,
  variant,
  size,
  children,
  ...props
}: CopperButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(copperButton({ variant, size }), className)} {...props}>
      {children}
    </button>
  );
}

export function CopperLink({
  to,
  className,
  variant,
  size,
  children,
}: CopperButtonProps & { to: string }) {
  return (
    <Link to={to} className={cn(copperButton({ variant, size }), className)}>
      {children}
    </Link>
  );
}

/* ---------- Surfaces ---------- */

export function GlassCard({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "warm-glass grain rounded-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-brass/45",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function PaperCard({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "paper-surface grain rounded-md shadow-[var(--shadow-deep)] ring-1 ring-umber/25",
        className,
      )}
    >
      {children}
    </div>
  );
}

/* ---------- Section heading ---------- */

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "dark",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  tone?: "dark" | "paper";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
      )}
    >
      {eyebrow ? (
        <span
          className={cn(
            "text-[0.68rem] uppercase tracking-[0.4em]",
            tone === "paper" ? "text-terracotta" : "text-copper",
          )}
        >
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={cn(
          "text-3xl leading-tight uppercase sm:text-4xl md:text-5xl",
          tone === "paper" ? "text-paper-foreground" : "text-foreground",
        )}
      >
        {title}
      </h2>
      <WarliOrnament
        className={cn(align === "left" && "-ml-2", tone === "paper" && "text-terracotta/70")}
      />
      {subtitle ? (
        <p
          className={cn(
            "max-w-xl text-sm leading-relaxed sm:text-base",
            tone === "paper" ? "text-paper-foreground/75" : "text-muted-foreground",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

/* ---------- Lantern glow ---------- */

export function LanternGlow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-lantern pointer-events-none absolute rounded-full bg-brass/25 blur-3xl",
        className,
      )}
    />
  );
}
