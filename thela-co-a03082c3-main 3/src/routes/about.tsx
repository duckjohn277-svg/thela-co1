import { createFileRoute } from "@tanstack/react-router";

import founderImg from "@/assets/founder.jpg";
import interiorImg from "@/assets/interior.jpg";
import { CopperLink, GlassCard, PaperCard, Reveal, SectionHeading } from "@/components/craft";
import { WarliCorner, WarliFrieze, WarliIcon } from "@/components/warli";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — Thela & Co." },
      {
        name: "description",
        content:
          "From a wooden cart in Kolhapur to a lantern-lit dining room in Pune — the heritage, founder and philosophy behind Thela & Co.",
      },
      { property: "og:title", content: "Our Story — Thela & Co." },
      {
        property: "og:description",
        content: "The heritage, founder and philosophy behind Thela & Co.",
      },
    ],
  }),
  component: About,
});

const philosophy = [
  {
    icon: "pot",
    title: "Cooked Slowly",
    body: "Clay, coal and patience. Nothing here is rushed, least of all the rassa.",
  },
  {
    icon: "tree",
    title: "Sourced Honestly",
    body: "Spices from Kolhapur, jaggery from Kolhapur's belt, rice from Konkan farms.",
  },
  {
    icon: "dancer",
    title: "Served Warmly",
    body: "You are a guest in a home, not a table number in a restaurant.",
  },
] as const;

function About() {
  return (
    <>
      <section className="relative overflow-hidden px-5 pt-40 pb-20 sm:px-8">
        <WarliCorner className="absolute top-28 right-8 hidden lg:block" />
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <SectionHeading
              eyebrow="Since 1974"
              title="A Cart, A Family, A Fire"
              subtitle="Three generations of cooking for strangers until they became neighbours."
            />
          </Reveal>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <PaperCard className="grid gap-10 p-8 sm:p-14 lg:grid-cols-2 lg:p-16">
              <div>
                <SectionHeading
                  align="left"
                  tone="paper"
                  eyebrow="Heritage"
                  title="From Kolhapur To Kothrud"
                />
                <div className="mt-8 space-y-5 text-sm leading-relaxed text-paper-foreground/80">
                  <p>
                    It began with a single wooden thela parked beneath a banyan tree, a coal
                    sigdi and a copper vessel that has never left the family.
                  </p>
                  <p>
                    The recipes were never written down. They were tasted, corrected and
                    remembered — passed from a grandmother's palm to a grandson's ladle.
                  </p>
                  <p>
                    Today the same masalas are ground each morning in the same stone, only now
                    they arrive at a table lit by brass lanterns.
                  </p>
                </div>
              </div>
              <div className="flex items-end text-terracotta/60">
                <WarliFrieze className="w-full" />
              </div>
            </PaperCard>
          </Reveal>
        </div>
      </section>

      <section className="bg-cocoa/50 px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="overflow-hidden rounded-xl ring-1 ring-brass/20">
              <img
                src={founderImg}
                alt="Chef and founder of Thela & Co."
                loading="lazy"
                width={800}
                height={1000}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={140}>
            <SectionHeading
              align="left"
              eyebrow="The Founder"
              title="Chef Vishwas Kelkar"
              subtitle="Third-generation cook, reluctant restaurateur, obsessive about smoke."
            />
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground">
              "I did not want to open a restaurant. I wanted to keep a fire burning. Everything
              you eat here is something my family already ate — we simply set a better table for
              it."
            </p>
            <p className="mt-6 font-display text-lg text-brass">Vishwas Kelkar</p>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading eyebrow="Philosophy" title="How We Cook" />
          </Reveal>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {philosophy.map((p, i) => (
              <Reveal key={p.title} delay={i * 120}>
                <GlassCard className="h-full p-8">
                  <WarliIcon variant={p.icon} />
                  <h3 className="mt-6 text-base tracking-[0.18em] uppercase">{p.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-5 pb-28 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="relative overflow-hidden rounded-xl ring-1 ring-brass/20">
              <img
                src={interiorImg}
                alt="The dining hall of Thela & Co. lit by hanging lanterns"
                loading="lazy"
                width={1400}
                height={900}
                className="h-[360px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-background/60" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-6 text-center">
                <h2 className="font-display text-2xl uppercase sm:text-4xl">
                  Come Sit At Our Table
                </h2>
                <CopperLink to="/contact">Reserve a Table</CopperLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
