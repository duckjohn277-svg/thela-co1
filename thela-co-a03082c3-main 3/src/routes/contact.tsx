import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { CopperButton, GlassCard, PaperCard, Reveal, SectionHeading } from "@/components/craft";
import { WarliFrieze } from "@/components/warli";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Visit & Reserve — Thela & Co." },
      {
        name: "description",
        content:
          "Find Thela & Co. in Kothrud, Pune. Opening hours, directions and table reservations.",
      },
      { property: "og:title", content: "Visit & Reserve — Thela & Co." },
      {
        property: "og:description",
        content: "Opening hours, directions and table reservations at Thela & Co., Pune.",
      },
    ],
  }),
  component: ContactPage,
});

const fieldClass =
  "h-12 w-full rounded-sm border border-input bg-cocoa/60 px-4 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-copper focus:outline-none";
const labelClass = "text-[0.65rem] tracking-[0.26em] text-copper uppercase";

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);

  return (
    <>
      <section className="px-5 pt-40 pb-12 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <SectionHeading
              eyebrow="Visit Us"
              title="Find Your Table"
              subtitle="Kothrud, Pune — look for the lantern hanging over the wooden gate."
            />
          </Reveal>
        </div>
        <WarliFrieze className="mt-10 opacity-50" />
      </section>

      <section className="px-5 pb-28 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <div className="flex h-full flex-col gap-6">
              <GlassCard className="p-8">
                <h3 className="text-base tracking-[0.2em] uppercase">The Address</h3>
                <ul className="mt-6 space-y-5 text-sm text-muted-foreground">
                  <li className="flex gap-4">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                    <span>14 Kelkar Wada Lane, Kothrud, Pune 411038, Maharashtra</span>
                  </li>
                  <li className="flex gap-4">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                    <a href="tel:+912040001234" className="hover:text-brass">
                      +91 20 4000 1234
                    </a>
                  </li>
                  <li className="flex gap-4">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                    <a href="mailto:table@thelaandco.in" className="hover:text-brass">
                      table@thelaandco.in
                    </a>
                  </li>
                  <li className="flex gap-4">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                    <span>
                      Tuesday – Sunday · 12:00 – 15:30, 18:30 – 23:30
                      <br />
                      Monday · the kitchen rests
                    </span>
                  </li>
                </ul>
              </GlassCard>

              <PaperCard className="flex-1 p-8">
                <h3 className="font-display text-lg tracking-[0.14em] text-paper-foreground uppercase">
                  Private Dining
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-paper-foreground/75">
                  Our courtyard seats twenty-four for celebrations, festivals and quiet family
                  feasts. Tell us the occasion and we will build the menu around it.
                </p>
                <div className="mt-6 text-terracotta/60">
                  <WarliFrieze className="w-full" />
                </div>
              </PaperCard>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <GlassCard className="p-8 sm:p-10">
              <h3 className="text-base tracking-[0.2em] uppercase">Reserve a Table</h3>
              <form
                className="mt-8 grid gap-6 sm:grid-cols-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitting(true);
                  const form = e.currentTarget;
                  window.setTimeout(() => {
                    setSubmitting(false);
                    form.reset();
                    toast.success("Reservation request received", {
                      description: "We will call you shortly to confirm your table.",
                    });
                  }, 700);
                }}
              >
                <div className="flex flex-col gap-2">
                  <label className={labelClass} htmlFor="name">
                    Name
                  </label>
                  <input id="name" name="name" required className={fieldClass} placeholder="Your name" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className={labelClass} htmlFor="phone">
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    className={fieldClass}
                    placeholder="+91"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className={labelClass} htmlFor="date">
                    Date
                  </label>
                  <input id="date" name="date" type="date" required className={fieldClass} />
                </div>
                <div className="flex flex-col gap-2">
                  <label className={labelClass} htmlFor="guests">
                    Guests
                  </label>
                  <input
                    id="guests"
                    name="guests"
                    type="number"
                    min={1}
                    max={24}
                    defaultValue={2}
                    className={fieldClass}
                  />
                </div>
                <div className="flex flex-col gap-2 sm:col-span-2">
                  <label className={labelClass} htmlFor="message">
                    Occasion or requests
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full rounded-sm border border-input bg-cocoa/60 p-4 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-copper focus:outline-none"
                    placeholder="Anniversary, window table, no chilli…"
                  />
                </div>
                <div className="sm:col-span-2">
                  <CopperButton type="submit" size="lg" disabled={submitting}>
                    {submitting ? "Sending…" : "Request Reservation"}
                  </CopperButton>
                </div>
              </form>
            </GlassCard>
          </Reveal>
        </div>

        <div className="mx-auto mt-12 max-w-7xl overflow-hidden rounded-xl ring-1 ring-brass/20">
          <iframe
            title="Map to Thela & Co. in Kothrud, Pune"
            src="https://www.openstreetmap.org/export/embed.html?bbox=73.79%2C18.49%2C73.85%2C18.53&layer=mapnik"
            className="h-[360px] w-full grayscale-[0.4] contrast-125"
            loading="lazy"
          />
        </div>
      </section>
    </>
  );
}
