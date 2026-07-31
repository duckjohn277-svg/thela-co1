import { Link } from "@tanstack/react-router";
import { Home, BookOpen, UtensilsCrossed, Image, MapPin, Mail, Instagram, Facebook, Camera, MessageCircle } from "lucide-react";

const left = [
  { to: "/", label: "Home", icon: Home },
  { to: "/about", label: "Story", icon: BookOpen },
  { to: "/menu", label: "Menu", icon: UtensilsCrossed },
];

const right = [
  { to: "/gallery", label: "Gallery", icon: Image },
  { to: "/contact", label: "Visit Us", icon: MapPin },
  { to: "/contact", label: "Contact", icon: Mail },
];

/** Curved handmade-paper dock pinned to the bottom of every page. */
export function SiteDock() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center">
      <div className="paper-surface grain dock-curve pointer-events-auto relative w-full max-w-3xl px-6 pt-7 pb-4 shadow-[var(--shadow-deep)]">
        <div className="grid grid-cols-7 items-center gap-1">
          {left.map((l) => (
            <DockLink key={l.label} {...l} />
          ))}

          <div className="flex justify-center">
            <Link
              to="/"
              aria-label="Thela & Co. home"
              className="-mt-14 flex h-20 w-20 flex-col items-center justify-center rounded-full bg-[image:var(--gradient-ember)] text-center leading-none text-primary-foreground shadow-[var(--shadow-lantern)] ring-2 ring-brass/50 transition-transform duration-500 hover:-translate-y-1"
            >
              <span className="font-display text-[0.78rem] tracking-[0.12em] uppercase">Thela</span>
              <span className="font-display text-[0.72rem]">&amp; Co.</span>
            </Link>
          </div>

          {right.map((l) => (
            <DockLink key={l.label} {...l} />
          ))}
        </div>
      </div>
    </div>
  );
}

function DockLink({
  to,
  label,
  icon: Icon,
}: {
  to: string;
  label: string;
  icon: typeof Home;
}) {
  return (
    <Link
      to={to}
      className="flex flex-col items-center gap-1.5 py-1 text-paper-foreground/70 transition-colors duration-300 hover:text-terracotta"
      activeOptions={{ exact: to === "/" }}
      activeProps={{ className: "text-terracotta" }}
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
      <span className="text-[0.56rem] tracking-[0.18em] uppercase">{label}</span>
    </Link>
  );
}

/** Vertical social rail on the right edge. */
export function SocialRail() {
  const items = [
    { href: "https://instagram.com", label: "Instagram", icon: Instagram },
    { href: "https://facebook.com", label: "Facebook", icon: Facebook },
    { href: "/gallery", label: "Photo gallery", icon: Camera },
  ];

  return (
    <div className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col gap-3 xl:flex">
      {items.map((s) => (
        <a
          key={s.label}
          href={s.href}
          aria-label={s.label}
          className="warm-glass flex h-11 w-11 items-center justify-center rounded-md text-brass transition-all duration-500 hover:-translate-x-1 hover:text-gold"
        >
          <s.icon className="h-4 w-4" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

/** Floating WhatsApp-style enquiry button. */
export function ChatButton() {
  return (
    <a
      href="https://wa.me/912040001234"
      aria-label="Message us on WhatsApp"
      className="fixed right-5 bottom-28 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[image:var(--gradient-ember)] text-primary-foreground shadow-[var(--shadow-lantern)] transition-transform duration-500 hover:-translate-y-1"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
