"use client";

import Image from "next/image";
import { useState } from "react";
import { SectionHeading } from "@/components/home/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { buttonOutline } from "@/components/ui/button-styles";
import { socialLinks } from "@/data/company";
import { brand } from "@/data/images";
import { facebookEmbedUrl, videos, type FacebookVideo } from "@/data/videos";
import { cn } from "@/lib/cn";
import { toneClass, type Tone } from "@/lib/tones";

const tones: Tone[] = ["navy", "crimson", "azure", "gold"];
const facebook = socialLinks.find((s) => s.id === "facebook")!;

/**
 * AAM POWER's own Facebook videos. Each card shows a play button first and
 * loads Facebook's player only when tapped, so the page stays fast and
 * Facebook is not contacted until a visitor chooses to watch. Hidden while
 * there are no videos in data/videos.ts.
 */
export function VideoGallery() {
  if (videos.length === 0) return null;
  return (
    <section aria-labelledby="videos-title" className="page-container py-section">
      <SectionHeading
        id="videos-title"
        eyebrow="Videos"
        title="Watch AAM POWER"
        description="Our parts and our work, from the AAM POWER Facebook page."
        action={
          <a href={`${facebook.href}videos/`} target="_blank" rel="noopener noreferrer" className={buttonOutline}>
            <Icon name="facebook" className="text-[18px]" />
            More on Facebook
          </a>
        }
      />
      <ul className="grid grid-cols-1 items-start gap-gutter-lg sm:grid-cols-2 lg:grid-cols-3" data-reveal>
        {videos.map((v, i) => (
          <li key={v.url}>
            <VideoCard video={v} tone={tones[i % tones.length]} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function VideoCard({ video, tone }: { video: FacebookVideo; tone: Tone }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className={cn(toneClass[tone], "flex flex-col overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest shadow-sm")}>
      <div className={cn("relative w-full bg-(--tone-soft)", video.vertical ? "mx-auto aspect-[9/16] max-h-[560px]" : "aspect-video")}>
        {playing ? (
          <iframe
            src={facebookEmbedUrl(video)}
            title={video.title}
            className="absolute inset-0 size-full border-0"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex flex-col items-center justify-center gap-gutter-md p-gutter-lg focus-visible:outline-none"
            aria-label={`Play video: ${video.title}`}
          >
            <Image src={brand.logo} alt="" sizes="160px" className="pointer-events-none absolute inset-x-0 mx-auto h-auto w-2/5 max-w-40 opacity-15" />
            <span className="relative inline-flex size-16 items-center justify-center rounded-full bg-(--tone-strong) text-[32px] text-white shadow-md transition-transform duration-240 ease-state-change group-hover:scale-110 group-focus-visible:ring-4 group-focus-visible:ring-(--tone)/40">
              <Icon name="play" />
            </span>
            <span className="relative font-label text-label-lg text-(--tone-ink)">Tap to play</span>
          </button>
        )}
      </div>
      <figcaption className="flex items-start justify-between gap-gutter-sm p-gutter-md">
        <span className="font-title text-title-md text-light-on-surface">{video.title}</span>
        <a href={video.url} target="_blank" rel="noopener noreferrer" className="shrink-0 font-label text-label-sm text-light-primary hover:underline">
          Facebook
        </a>
      </figcaption>
    </figure>
  );
}
