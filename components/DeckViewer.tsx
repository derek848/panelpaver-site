"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { deckPdf, deckSlides, slideImage } from "@/lib/deck";

export default function DeckViewer() {
  const [i, setI] = useState(0);
  const n = deckSlides.length;
  const stageRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  const go = useCallback((next: number) => setI(Math.max(0, Math.min(n - 1, next))), [n]);

  // Keep the active thumbnail in view.
  useEffect(() => {
    const el = thumbsRef.current?.children[i] as HTMLElement | undefined;
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [i]);

  // Preload the neighbors so paging feels instant.
  useEffect(() => {
    [i - 1, i + 1].filter((k) => k >= 0 && k < n).forEach((k) => {
      const img = new Image();
      img.src = slideImage(k);
    });
  }, [i, n]);

  function fullscreen() {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen?.();
  }

  return (
    <div
      className="deck"
      tabIndex={0}
      aria-label="Product deck slides. Use the left and right arrow keys to change slides."
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); }
      }}
    >
      <div
        className="deck-stage"
        ref={stageRef}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current == null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={slideImage(i)} alt={`Slide ${i + 1}: ${deckSlides[i].title}`} width={1600} height={900} />
        <button className="deck-nav prev" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous slide">‹</button>
        <button className="deck-nav next" onClick={() => go(i + 1)} disabled={i === n - 1} aria-label="Next slide">›</button>
      </div>

      <div className="deck-bar">
        <span className="deck-count" aria-live="polite">
          {i + 1} / {n} · <span className="deck-title">{deckSlides[i].title}</span>
        </span>
        <span className="deck-actions">
          <button onClick={fullscreen}>Full screen</button>
          <a href={deckPdf} download>Download PDF</a>
        </span>
      </div>

      <div className="deck-thumbs" ref={thumbsRef}>
        {deckSlides.map((s, k) => (
          <button
            key={k}
            className={k === i ? "on" : ""}
            onClick={() => go(k)}
            aria-label={`Go to slide ${k + 1}: ${s.title}`}
            aria-current={k === i ? "true" : undefined}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slideImage(k)} alt="" loading="lazy" width={160} height={90} />
          </button>
        ))}
      </div>
    </div>
  );
}
