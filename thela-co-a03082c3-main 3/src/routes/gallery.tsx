import { createFileRoute } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useState } from "react";

import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import heroImg from "@/assets/hero.jpg";
import interiorImg from "@/assets/interior.jpg";
import dishBiryani from "@/assets/dish-biryani.jpg";
import dishPav from "@/assets/dish-pav.jpg";
import dishChai from "@/assets/dish-chai.jpg";
import { Reveal, SectionHeading } from "@/components/craft";
import { WarliFrieze } from "@/components/warli";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Thela & Co." },
      {
        name: "description",
        content:
          "Lantern light, clay pots, copper plates and steam — a visual journey through Thela & Co.",
      },
      { property: "og:title", content: "Gallery — Thela & Co." },
      {
        property: "og:description",
        content: "Lantern light, clay pots and copper plates — a visual journey through Thela & Co.",
      },
    ],
  }),
  component: GalleryPage,
});

const images = [
  { src: gallery1, alt: "A lantern-lit street food thela cart at night" },
  { src: gallery2, alt: "A Maharashtrian thali served on a copper plate" },
  { src: heroImg, alt: "The courtyard kitchen of Thela & Co." },
  { src: dishBiryani, alt: "Matka biryani steaming in an earthen pot" },
  { src: gallery4, alt: "Hands kneading dough by lantern light" },
  { src: interiorImg, alt: "The dining hall lined with hanging lanterns" },
  { src: gallery3, alt: "Hot jalebi on a brass tray" },
  { src: dishPav, alt: "Thela butter pav on a clay plate" },
  { src: dishChai, alt: "Masala chai in a copper cup" },
];

function GalleryPage() {
  const [open, setOpen] = useState<number | null>(null);
  const current = open === null ? null : images[open];

  return (
    <>
      <section className="px-5 pt-40 pb-12 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <SectionHeading
              eyebrow="Festivals. Flavours. Memories."
              title="The Gallery"
              subtitle="Everything here was photographed by the light we actually cook under."
            />
          </Reveal>
        </div>
        <WarliFrieze className="mt-10 opacity-50" />
      </section>

      <section className="px-5 pb-28 sm:px-8">
        <div className="mx-auto max-w-7xl columns-1 gap-5 sm:columns-2 lg:columns-3">
          {images.map((img, i) => (
            <Reveal key={img.src + i} delay={(i % 3) * 90} className="mb-5 break-inside-avoid">
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group block w-full overflow-hidden rounded-lg ring-1 ring-brass/15 transition-all duration-500 hover:-translate-y-1 hover:ring-brass/45 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                aria-label={`View larger: ${img.alt}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {current ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-background/95 p-5 backdrop-blur-sm"
          onClick={() => setOpen(null)}
        >
          <button
            type="button"
            aria-label="Close image viewer"
            onClick={() => setOpen(null)}
            className="absolute top-6 right-6 flex h-11 w-11 items-center justify-center rounded-sm border border-copper/50 text-brass"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[82dvh] w-auto rounded-lg object-contain shadow-[var(--shadow-deep)]"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs tracking-[0.2em] text-muted-foreground uppercase">
            {current.alt}
          </p>
        </div>
      ) : null}
    </>
  );
}
