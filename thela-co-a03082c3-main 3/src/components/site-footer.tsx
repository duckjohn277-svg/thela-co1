import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Phone, MapPin } from "lucide-react";

import { WarliFrieze } from "@/components/warli";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-cocoa/60">
      <div className="copper-rule h-px w-full" />
      <WarliFrieze animated className="py-6 opacity-70" />

      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-14 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl tracking-[0.18em] uppercase">Thela</span>
            <span className="font-display text-copper italic">&amp;</span>
            <span className="font-display text-2xl tracking-[0.18em] uppercase">Co.</span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            A tribute to India's vibrant street culture, age-old recipes and the joy of sharing
            good food together — served by lantern light.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href="https://instagram.com"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-copper/45 text-brass transition-colors hover:bg-copper/15"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="https://facebook.com"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-copper/45 text-brass transition-colors hover:bg-copper/15"
            >
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-[0.7rem] tracking-[0.3em] text-copper uppercase">Explore</h3>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            {[
              { to: "/about", label: "Our Story" },
              { to: "/menu", label: "Menu" },
              { to: "/gallery", label: "Gallery" },
              { to: "/contact", label: "Reservations" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-brass">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[0.7rem] tracking-[0.3em] text-copper uppercase">Visit</h3>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
              <span>14 Kelkar Wada Lane, Kothrud, Pune 411038</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
              <a href="tel:+912040001234" className="hover:text-brass">
                +91 20 4000 1234
              </a>
            </li>
            <li>Tue – Sun · 12:00 – 23:30</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/50 py-6 pb-32 text-center text-[0.68rem] tracking-[0.24em] text-muted-foreground/70 uppercase">
        © {new Date().getFullYear()} Thela &amp; Co. · Made by hand in Maharashtra
      </div>

    </footer>
  );
}
