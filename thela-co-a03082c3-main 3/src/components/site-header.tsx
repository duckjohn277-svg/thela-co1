import { Link } from "@tanstack/react-router";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";

import { CopperLink } from "@/components/craft";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "Story" },
  { to: "/menu", label: "Menu" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Visit Us" },
];


export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-700",
        scrolled ? "warm-glass border-b border-border/60 py-3" : "py-6",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
       <Link
  to="/"
  className="group flex items-center"
  onClick={() => setOpen(false)}
>
  <img
    src="/logo.png"
    alt="Thela & Co."
    className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
  />
</Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ className: "text-brass" }}
              className="relative text-[0.7rem] tracking-[0.28em] text-muted-foreground uppercase transition-colors duration-300 hover:text-brass"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <CopperLink to="/contact" variant="outline" size="sm">
            Reserve a Table
          </CopperLink>
          <Link
            to="/menu"
            aria-label="Your order"
            className="flex h-9 items-center gap-2 rounded-sm border border-copper/50 px-3 text-[0.62rem] tracking-[0.2em] text-brass uppercase transition-colors hover:bg-copper/15"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            Cart
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-copper text-[0.55rem] text-primary-foreground">
              0
            </span>
          </Link>
        </div>


        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-sm border border-copper/45 text-brass lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="warm-glass mx-5 mt-4 rounded-lg p-6 lg:hidden">
          <nav className="flex flex-col gap-5" aria-label="Mobile">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "text-brass" }}
                className="text-sm tracking-[0.28em] text-muted-foreground uppercase"
              >
                {l.label}
              </Link>
            ))}
            <CopperLink to="/contact" size="sm">
              Reserve a Table
            </CopperLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
