"use client";

import { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";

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
  const [active, setActive] = useState("");
  const barRef = useRef<HTMLDivElement>(null);

  // Tutup menu saat tombol Escape ditekan
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Menu aktif mengikuti section yang sedang dilihat
  useEffect(() => {
    const sections = navItems
      .map((n) => document.getElementById(n.toLowerCase()))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Progress bar scroll + kasus di paling atas dan paling bawah halaman
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      const p = max > 0 ? el.scrollTop / max : 0;
      barRef.current?.style.setProperty("transform", `scaleX(${p})`);
      if (el.scrollTop < 200) setActive("");
      else if (max - el.scrollTop < 40) setActive("contact");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header>
      <div className="wrap">
        <nav>
          <div className="logo">
            vikaliendry<span>.</span>
          </div>

          <div className="nav-right">
            <div id="menu" className={`links${open ? " open" : ""}`}>
              {navItems.map((n) => {
                const id = n.toLowerCase();
                return (
                  <a
                    key={n}
                    href={`#${id}`}
                    className={active === id ? "active" : undefined}
                    aria-current={active === id ? "true" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {n}
                  </a>
                );
              })}
            </div>

            <ThemeToggle />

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
          </div>
        </nav>
      </div>
      <div className="progress" ref={barRef} aria-hidden="true" />
    </header>
  );
}
