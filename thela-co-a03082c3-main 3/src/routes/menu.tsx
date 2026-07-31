import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import { CopperLink, GlassCard, Reveal, SectionHeading } from "@/components/craft";
import { WarliFrieze } from "@/components/warli";
import { categories, menu } from "@/data/menu";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Thela & Co." },
      {
        name: "description",
        content:
          "Street classics, clay-oven plates, village kitchen curries, chai and sweets — explore the full Thela & Co. menu.",
      },
      { property: "og:title", content: "Menu — Thela & Co." },
      {
        property: "og:description",
        content: "Street classics, clay-oven plates, village curries, chai and sweets.",
      },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string>("All");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menu.filter(
      (d) =>
        (active === "All" || d.category === active) &&
        (q === "" || d.name.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q)),
    );
  }, [query, active]);

  return (
    <>
      <section className="relative overflow-hidden px-5 pt-40 pb-14 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <SectionHeading
              eyebrow="Handwritten Daily"
              title="The Menu"
              subtitle="Small plates from the street, slow plates from the clay oven."
            />
          </Reveal>
        </div>
        <WarliFrieze className="mt-12 opacity-50" />
      </section>

      <section className="px-5 pb-28 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-sm">
                <Search
                  className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-brass"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search dishes…"
                  aria-label="Search dishes"
                  className="h-12 w-full rounded-sm border border-input bg-cocoa/60 pr-4 pl-11 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-copper focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setActive(c)}
                    aria-pressed={active === c}
                    className={cn(
                      "rounded-sm border px-4 py-2 text-[0.65rem] tracking-[0.22em] uppercase transition-all duration-300",
                      active === c
                        ? "border-transparent bg-[image:var(--gradient-ember)] text-primary-foreground"
                        : "border-copper/40 text-muted-foreground hover:border-brass hover:text-brass",
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((dish, i) => (
              <Reveal key={`${dish.name}-${i}`} delay={(i % 3) * 90}>
                <GlassCard className="group h-full overflow-hidden">
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      loading="lazy"
                      width={900}
                      height={900}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-[image:var(--gradient-night)] opacity-70" />
                    {dish.tag ? (
                      <span className="absolute top-4 left-4 rounded-full bg-[image:var(--gradient-ember)] px-3 py-1 text-[0.58rem] tracking-[0.22em] text-primary-foreground uppercase">
                        {dish.tag}
                      </span>
                    ) : null}
                  </div>
                  <div className="p-7">
                    <span className="text-[0.6rem] tracking-[0.28em] text-copper uppercase">
                      {dish.category}
                    </span>
                    <div className="mt-3 flex items-baseline justify-between gap-4">
                      <h3 className="text-base tracking-[0.14em] uppercase">{dish.name}</h3>
                      <span className="font-display text-lg text-brass">{dish.price}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {dish.desc}
                    </p>
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>

          {results.length === 0 ? (
            <p className="mt-20 text-center text-sm text-muted-foreground">
              No dishes match that search. Try another spice.
            </p>
          ) : null}

          <div className="mt-16 flex justify-center">
            <CopperLink to="/contact" variant="outline">
              Reserve a Table
            </CopperLink>
          </div>
        </div>
      </section>
    </>
  );
}
