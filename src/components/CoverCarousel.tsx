'use client';

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ProjectImage } from "@/lib/projects";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
/** How long each slide stays up before sliding to the other one. */
const SLIDE_MS = 5000;

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** A featured card's cover: a muted clip plays for five seconds, then the strip
 *  slides over to a still photo, holds it, and slides back to replay the clip.
 *  It only runs while on screen. Visitors who've asked for reduced motion get the
 *  photo with no rotation; the dots switch slides by hand and stop the rotation. */
export function CoverCarousel({ clip, photo }: { clip: ProjectImage; photo: ProjectImage }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
  // null until the visitor picks a slide; picking one stops the rotation.
  const [picked, setPicked] = useState<0 | 1 | null>(null);
  const [auto, setAuto] = useState<0 | 1>(0);
  const [onScreen, setOnScreen] = useState(false);

  const rotating = picked === null && !reducedMotion;
  const active: 0 | 1 = picked ?? (reducedMotion ? 1 : auto);
  const slides = [clip, photo];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // Play the clip from the start whenever its slide comes up on screen.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (active === 0 && onScreen) {
      if (rotating) video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [active, onScreen, rotating]);

  useEffect(() => {
    if (!rotating || !onScreen) return;
    const timer = window.setTimeout(() => setAuto((s) => (s === 0 ? 1 : 0)), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [rotating, onScreen, auto]);

  return (
    <div ref={rootRef} className="absolute inset-0 overflow-hidden">
      <div
        className="flex h-full w-[200%] transition-transform duration-700 ease-in-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${active * 50}%)` }}
      >
        <div className="relative h-full w-1/2" aria-hidden={active !== 0}>
          <video
            ref={videoRef}
            src={clip.src}
            poster={clip.poster}
            aria-label={clip.alt}
            muted
            loop
            playsInline
            preload="none"
            className="absolute inset-0 w-full h-full object-cover object-[center_35%]"
          />
        </div>
        <div className="relative h-full w-1/2" aria-hidden={active !== 1}>
          <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover object-center" />
        </div>
      </div>

      {/* The figcaption covers the bottom edge, so the slide picker goes top-right. */}
      <div className="absolute top-3 right-3 z-10 flex gap-1.5 bg-background/85 border border-outline-variant px-2 py-1.5">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setPicked(i as 0 | 1)}
            aria-label={`Show ${slide.caption ?? (i === 0 ? "video" : "photo")}`}
            aria-pressed={active === i}
            className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-colors duration-200 ${active === i ? "bg-primary" : "bg-outline-variant hover:bg-on-surface-variant"}`}
          />
        ))}
      </div>

      {slides[active].caption && (
        <p className="absolute left-0 bottom-0 right-0 z-10 px-5 py-3 text-sm text-on-surface bg-background/85" aria-live="polite">
          {slides[active].caption}
        </p>
      )}
    </div>
  );
}
