import { useEffect, useRef, useState } from "react";
import { parseFotos } from "../fotos";

export default function FotoCarousel({ fotos, alt = "", variant = "detalle" }) {
  const urls = parseFotos(fotos);
  const [index, setIndex] = useState(0);
  const startX = useRef(null);

  useEffect(() => {
    setIndex(0);
  }, [fotos]);

  if (urls.length === 0) return null;

  const ir = (delta) => {
    setIndex((i) => (i + delta + urls.length) % urls.length);
  };

  const stop = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div
      className={`foto-carousel foto-carousel-${variant}`}
      onTouchStart={(e) => {
        startX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (startX.current == null || urls.length < 2) return;
        const dx = e.changedTouches[0].clientX - startX.current;
        if (dx > 40) ir(-1);
        if (dx < -40) ir(1);
        startX.current = null;
      }}
    >
      <img src={urls[index]} alt={alt} />

      {urls.length > 1 && (
        <>
          <button
            type="button"
            className="foto-carousel-btn left"
            aria-label="Foto anterior"
            onMouseDown={stop}
            onClick={(e) => {
              stop(e);
              ir(-1);
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M15 5 8 12l7 7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            className="foto-carousel-btn right"
            aria-label="Foto siguiente"
            onMouseDown={stop}
            onClick={(e) => {
              stop(e);
              ir(1);
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M9 5l7 7-7 7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <div className="foto-carousel-dots">
            {urls.map((_, i) => (
              <span
                key={i}
                className={`foto-carousel-dot${i === index ? " active" : ""}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
