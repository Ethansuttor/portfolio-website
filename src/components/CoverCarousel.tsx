'use client';

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import type { ProjectImage } from "@/lib/projects";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
/** How long each slide stays up before sliding to the other one. */
const SLIDE_MS = 5000;
/** How far (as a share of the width) a swipe has to travel to change slides. */
const SWIPE_SHARE = 0.18;

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** A featured card's cover: a muted clip plays for five seconds, then the strip
 *  slides over to a still photo, holds it, and slides back to replay the clip.
 *  It only runs while on screen. Swiping (or the dots) picks a slide and stops
 *  the rotation; a plain tap opens the write-up, as the rest of the card does.
 *  Visitors who've asked for reduced motion get the photo with no rotation. */
export function CoverCarousel({ clip, photo, href }: { clip: ProjectImage; photo: ProjectImage; href: string }) {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; moved: boolean; horizontal: boolean | null } | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
  // null until the visitor picks a slide; picking one stops the rotation.
  const [picked, setPicked] = useState<0 | 1 | null>(null);
  const [auto, setAuto] = useState<0 | 1>(0);
  const [onScreen, setOnScreen] = useState(false);
  // Pixels the strip follows the finger while a swipe is in progress (null when not dragging).
  const [dragPx, setDragPx] = useState<number | null>(null);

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
    if (!rotating || !onScreen || dragPx !== null) return;
    const timer = window.setTimeout(() => setAuto((s) => (s === 0 ? 1 : 0)), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [rotating, onScreen, auto, dragPx]);

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false, horizontal: null };
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (d.horizontal === null && Math.hypot(dx, dy) > 8) {
      // Decide once per gesture: sideways drags the strip, up and down scrolls the page.
      d.horizontal = Math.abs(dx) > Math.abs(dy);
      d.moved = true;
      if (d.horizontal) e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (d.horizontal) {
      // Resist dragging past either end.
      const atEdge = (active === 0 && dx > 0) || (active === 1 && dx < 0);
      setDragPx(atEdge ? dx / 3 : dx);
    }
  }

  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    const width = rootRef.current?.clientWidth ?? 1;
    if (d.horizontal) {
      const dx = e.clientX - d.x;
      setPicked(Math.abs(dx) > width * SWIPE_SHARE ? (dx < 0 ? 1 : 0) : active);
      setDragPx(null);
    } else if (!d.moved) {
      router.push(href);
    }
  }

  function onPointerCancel() {
    drag.current = null;
    setDragPx(null);
  }

  return (
    <div
      ref={rootRef}
      className="absolute inset-0 z-10 overflow-hidden cursor-pointer select-none touch-pan-y"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
    >
      <div
        className={`flex h-full w-[200%] ${dragPx === null ? "transition-transform duration-700 ease-in-out" : ""} motion-reduce:transition-none`}
        style={{ transform: `translateX(calc(-${active * 50}% + ${dragPx ?? 0}px))` }}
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
            className="absolute inset-0 w-full h-full object-cover object-[center_45%] pointer-events-none"
          />
        </div>
        <div className="relative h-full w-1/2" aria-hidden={active !== 1}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            draggable={false}
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover object-center pointer-events-none"
          />
        </div>
      </div>

      {/* The caption covers the bottom edge, so the slide picker goes top-right. */}
      <div className="absolute top-3 right-3 z-10 flex gap-1 bg-background/85 border border-outline-variant px-1 py-0.5">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onPointerUp={(e) => e.stopPropagation()}
            onClick={() => setPicked(i as 0 | 1)}
            aria-label={`Show ${slide.caption}`}
            aria-pressed={active === i}
            className="group/dot p-1.5 cursor-pointer"
          >
            <span
              className={`block w-2.5 h-2.5 rounded-full transition-colors duration-200 ${active === i ? "bg-primary" : "bg-outline-variant group-hover/dot:bg-on-surface-variant"}`}
            />
          </button>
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
