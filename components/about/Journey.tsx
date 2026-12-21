import Image from "next/image";
import { journey } from "@/data/journey";
import { cn } from "@/lib/cn";
import { toneClass, type Tone } from "@/lib/tones";

const tones: Tone[] = ["navy", "crimson", "azure", "gold"];

/** "Our journey": AAM POWER's milestones, oldest first, as a vertical timeline. Hidden until the company gives its milestones. */
export function Journey() {
  if (journey.length === 0) return null;
  return (
    <section aria-labelledby="journey-title" className="pb-section pt-gutter-md">
      <div className="mb-gutter-lg" data-reveal>
        <h2 id="journey-title" className="font-headline text-headline-lg-mobile text-light-on-surface md:text-headline-lg">
          Our Journey
        </h2>
        <p className="mt-1 font-body text-body-md text-light-on-surface-variant">Milestones and moments from AAM POWER, year by year.</p>
      </div>
      <ol className="relative flex flex-col gap-gutter-lg before:absolute before:inset-y-2 before:start-[19px] before:w-0.5 before:bg-light-outline-variant md:before:start-1/2 md:before:-translate-x-1/2">
        {journey.map((m, i) => (
          <li
            key={`${m.year}-${m.title}`}
            className={cn(toneClass[tones[i % tones.length]], "relative grid grid-cols-[40px_minmax(0,1fr)] gap-gutter-md md:grid-cols-2 md:gap-gutter-xl")}
            data-reveal
          >
            <span
              aria-hidden="true"
              className="relative z-[1] mt-gutter-md size-10 rounded-full border-4 border-light-surface bg-(--tone-strong) md:absolute md:start-1/2 md:mt-gutter-lg md:-translate-x-1/2"
            />
            <article
              className={cn(
                "flex flex-col gap-gutter-xs overflow-hidden rounded-md border border-t-[3px] border-light-outline-variant border-t-(--tone) bg-light-surface-container-lowest p-gutter-lg shadow-sm",
                i % 2 === 0 ? "md:col-start-1 md:me-gutter-xl" : "md:col-start-2 md:ms-gutter-xl",
              )}
            >
              {m.image ? (
                <Image
                  src={m.image.src}
                  alt={m.image.alt}
                  placeholder="blur"
                  sizes="(min-width: 768px) 560px, 92vw"
                  className="-mx-gutter-lg -mt-gutter-lg mb-gutter-xs aspect-video h-auto w-[calc(100%+2*var(--spacing-gutter-lg))] max-w-none object-cover"
                />
              ) : null}
              <span className="font-display text-headline-lg-mobile text-(--tone-strong)">{m.year}</span>
              <h3 className="font-title text-title-lg text-light-on-surface">{m.title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">{m.text}</p>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
