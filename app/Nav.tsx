"use client";

import { useEffect, useState } from "react";

const navItems = [
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Education",
  "Contact",
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  // Tutup menu saat tombol Escape ditekan
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header>
      <div className="wrap">
        <nav>
          <div className="logo">
            vikaliendry a<span>.</span>
          </div>

          <button
            className="burger"
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
            <span />
          </button>

          <div id="menu" className={`links${open ? " open" : ""}`}>
            {navItems.map((n) => (
              <a
                key={n}
                href={`#${n.toLowerCase()}`}
                onClick={() => setOpen(false)}
              >
                {n}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
