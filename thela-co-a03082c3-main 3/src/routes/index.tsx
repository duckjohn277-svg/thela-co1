import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useRef } from "react";

import heroImg from "@/assets/hero.jpg";
import interiorImg from "@/assets/interior.jpg";
import { CopperLink, LanternGlow, Reveal } from "@/components/craft";
import {
  WarliDivider,
  WarliFloaters,
  WarliFrieze,
  WarliIcon,
  WarliScene,
} from "@/components/warli";
import { signatures } from "@/data/menu";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Thela & Co. — Flavours That Tell Stories" },
      {
        name: "description",
        content:
          "Authentic Indian street food and Maharashtrian heritage recipes served by lantern light. Reserve your table at Thela & Co. in Pune.",
      },
      { property: "og:title", content: "Thela & Co. — Flavours That Tell Stories" },
      {
        property: "og:description",
        content:
          "Authentic Indian street food and Maharashtrian heritage recipes served by lantern light. Reserve your table at Thela & Co. in Pune.",
      },
    ],
  }),
  component: Home,
});

const experiences = [
  { icon: "pot", label: "Live Kitchen" },
  { icon: "drummer", label: "Traditional Vibes" },
  { icon: "hut", label: "Handcrafted" },
  { icon: "dancer", label: "Warm Hospitality" },
] as const;

const events = [
  {
    day: "24",
    month: "May",
    title: "Folk Night",
    desc: "Live music & folk performances",
    when: "Sat · 7PM",
  },
  {
    day: "07",
    month: "Jun",
    title: "Thela Food Fest",
    desc: "A celebration of street food",
    when: "Sat · 12PM",
  },
  {
    day: "21",
    month: "Jun",
    title: "Monsoon Special",
    desc: "Warm food, chai & good vibes",
    when: "Sat · 5PM",
  },
];

function Home() {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (dir: -1 | 1) => {
    railRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative flex min-h-dvh items-center overflow-hidden">
        <img
          src={heroImg}
          alt="A lantern-lit thela stall at Thela & Co. with copper pots and a live kitchen"
          width={1920}
          height={1200}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[image:var(--gradient-night)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/15 to-background/35" />
        <WarliFloaters />
        <LanternGlow className="top-24 right-[16%] h-56 w-56" />
        <LanternGlow className="bottom-40 left-[6%] h-40 w-40 [animation-delay:2s]" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pt-32 pb-28 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Reveal>
              <h1 className="max-w-xl font-display text-5xl leading-[1.08] tracking-[0.04em] text-paper uppercase sm:text-6xl lg:text-7xl">
                Flavours
                <br />
                That Tell
                <br />
                Stories
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-8 max-w-sm text-sm leading-relaxed text-foreground/80 sm:text-base">
                A celebration of India's streets, traditions &amp; timeless recipes.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-10">
                <CopperLink to="/about" size="lg" className="group rounded-full">
                  Explore Our World
                  <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                </CopperLink>
              </div>
            </Reveal>
          </div>

          {/* hanging wooden signboard */}
          <Reveal delay={220} className="hidden lg:block">
            <div className="relative mx-auto w-[22rem]">
              <div className="mx-auto h-14 w-px bg-brass/50" />
              <div className="mx-auto -mt-1 h-2 w-40 rounded-full bg-brass/40" />
              <div className="animate-lantern wood-surface mx-auto mt-4 flex h-52 w-[20rem] rotate-[-1.5deg] flex-col items-center justify-center rounded-md">
                <span className="font-display text-4xl tracking-[0.14em] text-paper uppercase">
                  Thela
                </span>
                <span className="font-display text-2xl text-paper/90">&amp; Co.</span>
              </div>
            </div>
          </Reveal>
        </div>


        <WarliFrieze animated className="absolute bottom-0 left-0 w-full opacity-60" />
      </section>

      {/* ============ OUR SIGNATURES ============ */}
      <section className="relative overflow-hidden bg-cocoa/50 px-5 py-24 sm:px-8 lg:py-28">
        <LanternGlow className="top-6 left-1/2 h-64 w-64 -translate-x-1/2" />
        <div className="relative mx-auto max-w-7xl">
          <Reveal className="flex flex-col items-center text-center">
            <WarliDivider />
            <h2 className="mt-4 text-3xl tracking-[0.14em] uppercase sm:text-4xl lg:text-5xl">
              Our Signatures
            </h2>
          </Reveal>

          <div className="relative mt-14">
            <button
              type="button"
              aria-label="Previous dishes"
              onClick={() => scrollRail(-1)}
              className="absolute top-1/2 -left-2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-copper/50 bg-background/70 text-brass transition-colors hover:bg-copper/20 lg:flex"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="More dishes"
              onClick={() => scrollRail(1)}
              className="absolute top-1/2 -right-2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-copper/50 bg-background/70 text-brass transition-colors hover:bg-copper/20 lg:flex"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <div
              ref={railRef}
              className="flex snap-x snap-mandatory gap-8 overflow-x-auto pb-4 lg:grid lg:grid-cols-4 lg:overflow-visible"
            >
              {signatures.map((dish, i) => (
                <Reveal
                  key={dish.name}
                  delay={i * 110}
                  className="w-[16rem] shrink-0 snap-center lg:w-auto"
                >
                  <div className="group relative flex flex-col items-center text-center">
                    <WarliIcon
                      variant={i % 2 === 0 ? "dancer" : "drummer"}
                      className="absolute -top-2 left-0 h-14 w-14 text-paper/70"
                    />
                    <WarliIcon
                      variant={i % 2 === 0 ? "drummer" : "dancer"}
                      className="absolute -top-4 right-0 h-12 w-12 text-paper/55"
                    />
                    {dish.tag ? (
                      <span className="absolute top-0 z-10 rounded-full bg-[image:var(--gradient-ember)] px-4 py-1 text-[0.55rem] tracking-[0.24em] text-primary-foreground uppercase">
                        {dish.tag}
                      </span>
                    ) : null}
                    <div className="relative mt-6 h-48 w-48 overflow-hidden rounded-full ring-1 ring-brass/25 shadow-[var(--shadow-lantern)]">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        loading="lazy"
                        width={900}
                        height={900}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <h3 className="mt-6 text-sm tracking-[0.2em] uppercase">{dish.name}</h3>
                    <p className="mt-3 max-w-[15rem] text-sm leading-relaxed text-muted-foreground">
                      {dish.desc}
                    </p>
                    <p className="mt-4 font-display text-lg text-brass">{dish.price}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-10 flex justify-center gap-2" aria-hidden="true">
              {signatures.map((d, i) => (
                <span
                  key={d.name}
                  className={
                    i === 1
                      ? "h-1.5 w-6 rounded-full bg-copper"
                      : "h-1.5 w-1.5 rounded-full bg-brass/40"
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ OUR STORY — handmade paper ============ */}
      <section className="paper-surface grain relative overflow-hidden px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_0.95fr]">
          <Reveal>
            <WarliScene className="max-w-2xl" />
          </Reveal>

          <Reveal delay={160}>
            <div className="max-w-md">
              <div className="flex items-center gap-3 text-terracotta">
                <span className="h-px w-10 bg-current" />
                <span className="text-[0.66rem] tracking-[0.36em] uppercase">Our Story</span>
                <span className="h-px w-10 bg-current" />
              </div>
              <h2 className="mt-6 text-3xl leading-[1.25] text-paper-foreground sm:text-4xl">
                Born on the streets.
                <br />
                Inspired by traditions.
                <br />
                Made for you.
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-paper-foreground/75">
                Thela &amp; Co. is a tribute to India's vibrant street culture, age-old recipes and
                the joy of sharing good food together.
              </p>
              <div className="mt-9">
                <CopperLink to="/about" variant="paper" size="md">
                  Discover Our Journey
                </CopperLink>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col items-center gap-2 text-paper-foreground/60">
          <span className="h-10 w-px bg-current opacity-40" />
          <span className="text-[0.6rem] tracking-[0.34em] uppercase">Scroll to explore</span>
        </div>
      </section>

      {/* ============ AN IMMERSIVE EXPERIENCE ============ */}
      <section id="experience" className="relative overflow-hidden">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative bg-umber/40 px-5 py-20 sm:px-10 lg:py-24">
            <div className="grain absolute inset-0" aria-hidden="true" />
            <Reveal className="relative">
              <h2 className="text-2xl tracking-[0.12em] uppercase sm:text-3xl">
                An Immersive Experience
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Step into our world where every detail celebrates India.
              </p>
              <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
                {experiences.map((e) => (
                  <div key={e.label} className="flex flex-col items-start gap-3">
                    <WarliIcon variant={e.icon} />
                    <span className="text-[0.62rem] leading-relaxed tracking-[0.2em] text-muted-foreground uppercase">
                      {e.label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="group relative min-h-[22rem]">
            <img
              src={interiorImg}
              alt="The lantern-lit dining hall at Thela & Co."
              loading="lazy"
              width={1400}
              height={900}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-background/45" />
            <Link
              to="/gallery"
              className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 text-brass"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-full border border-brass/70 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
                <Play className="ml-1 h-6 w-6" aria-hidden="true" />
              </span>
              <span className="text-[0.66rem] tracking-[0.3em] uppercase">Watch the vibes</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ UPCOMING EXPERIENCES ============ */}
      <section className="relative overflow-hidden bg-cocoa/40 px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex flex-col items-center text-center">
            <h2 className="text-2xl tracking-[0.14em] uppercase sm:text-3xl lg:text-4xl">
              Upcoming Experiences
            </h2>
            <WarliDivider className="mt-4" />
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {events.map((ev, i) => (
              <Reveal key={ev.title} delay={i * 120}>
                <div className="warm-glass grain flex h-full items-center gap-5 rounded-md p-6 transition-transform duration-500 hover:-translate-y-1">
                  <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-sm border border-brass/35">
                    <span className="font-display text-2xl text-brass">{ev.day}</span>
                    <span className="text-[0.58rem] tracking-[0.26em] text-muted-foreground uppercase">
                      {ev.month}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm tracking-[0.18em] uppercase">{ev.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{ev.desc}</p>
                    <p className="mt-3 text-[0.62rem] tracking-[0.24em] text-copper uppercase">
                      {ev.when}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="mt-12 flex justify-center">
              <CopperLink to="/gallery" size="md" className="rounded-full">
                View All Events
              </CopperLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ FESTIVALS BAND ============ */}
      <section className="relative overflow-hidden px-5 pt-16 pb-10 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <h2 className="text-xl tracking-[0.16em] uppercase sm:text-2xl">
              Festivals. Flavours. Memories.
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">All come together here.</p>
          </Reveal>
        </div>
        <WarliFrieze animated className="mt-8 opacity-70" />
      </section>
    </>
  );
}
