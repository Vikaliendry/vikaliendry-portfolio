"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Screenshot } from "./data";

export default function Screenshots({ items }: { items: Screenshot[] }) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight")
        setActive((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft")
        setActive((i) =>
          i === null ? i : (i - 1 + items.length) % items.length,
        );
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, items.length]);

  return (
    <>
      <p className="muted shots-cap">Mobile app screens · tap to enlarge</p>
      <div className="shots">
        {items.map((s, i) => (
          <button
            key={s.src}
            type="button"
            className="phone"
            onClick={() => setActive(i)}
            aria-label={`Enlarge screenshot: ${s.alt}`}
          >
            <span className="screen">
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes="(max-width: 700px) 62vw, 220px"
              />
            </span>
          </button>
        ))}
      </div>

      {active !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot viewer"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            className="lb-close"
            aria-label="Close"
            onClick={() => setActive(null)}
          >
            ✕
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={items[active].src}
            alt={items[active].alt}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
