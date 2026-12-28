"use client";
import { useCallback, useEffect, useRef, useState } from "react";

export default function AppCarousel({ apps }) {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const drag = useRef(null);

  const goTo = useCallback((i, smooth = true) => {
    const track = trackRef.current;
    if (!track) return;
    const n = apps.length;
    const next = ((i % n) + n) % n;
    const card = track.children[next];
    if (!card) return;
    track.scrollTo({
      left: card.offsetLeft - (track.clientWidth - card.clientWidth) / 2,
      behavior: smooth ? "smooth" : "auto",
    });
    setIndex(next);
  }, [apps.length]);

  // auto-advance every 4s, loop; pause on hover/touch/focus/reduced-motion
  useEffect(() => {
    if (paused) return;
    if (typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => goTo(index + 1), 4000);
    return () => clearInterval(id);
  }, [index, paused, goTo]);

  // keep dots in sync when user swipes/scrolls manually
  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let best = 0, bestDist = Infinity;
    [...track.children].forEach((card, i) => {
      const d = Math.abs(card.offsetLeft + card.clientWidth / 2 - center);
      if (d < bestDist) { bestDist = d; best = i; }
    });
    if (best !== index) setIndex(best);
  };

  // mouse drag (touch uses native swipe)
  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse") return;
    drag.current = { x: e.clientX, left: trackRef.current.scrollLeft };
    setPaused(true);
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    trackRef.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  };
  const endDrag = () => {
    if (!drag.current) return;
    drag.current = null;
    goTo(index); // snap to nearest card
    setPaused(false);
  };

  return (
    <div
      className="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setTimeout(() => setPaused(false), 2500)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="carousel-track"
        ref={trackRef}
        onScroll={onScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        aria-label="AI apps carousel, auto sliding"
      >
        {apps.map((a, i) => (
          <article
            className={`carousel-card${i === index ? " is-active" : ""}`}
            key={a.name}
            style={{ "--accent": a.color }}
            aria-label={`${a.name}, ${i + 1} of ${apps.length}`}
          >
            <div className="carousel-screens" aria-hidden="true">
              {[1, 0, 2].map((j) => (
                <div key={a.screens[j]}
                     className={`cs-phone ${j === 0 ? "cs-center" : j === 1 ? "cs-left" : "cs-right"}`}>
                  <span className="cs-btn cs-btn-a" />
                  <span className="cs-btn cs-btn-b" />
                  <span className="cs-btn cs-btn-c" />
                  <div className="cs-screen">
                    <span className="cs-island" />
                    <img src={a.screens[j]} alt="" loading={i === 0 ? "eager" : "lazy"}
                         draggable="false" />
                  </div>
                </div>
              ))}
            </div>
            <div className="carousel-copy">
              <p className="carousel-app">{a.name}</p>
              <h3>{a.heading}</h3>
              <p className="carousel-line">{a.line}</p>
              <ul className="carousel-features">
                {a.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className="carousel-controls">
        <button type="button" className="car-arrow" aria-label="Previous app"
                onClick={() => goTo(index - 1)}>←</button>
        <div className="car-dots" role="tablist" aria-label="Choose app">
          {apps.map((a, i) => (
            <button key={a.name} type="button" role="tab"
                    aria-selected={i === index} aria-label={a.name}
                    className={`car-dot${i === index ? " is-active" : ""}`}
                    onClick={() => goTo(i)} />
          ))}
        </div>
        <button type="button" className="car-arrow" aria-label="Next app"
                onClick={() => goTo(index + 1)}>→</button>
      </div>
      <div className="car-progress" aria-hidden="true">
        <span key={`${index}-${paused}`} className={paused ? "is-paused" : ""} />
      </div>
      <p className="carousel-hint">{apps[index].name} · {index + 1} / {apps.length}</p>
    </div>
  );
}
