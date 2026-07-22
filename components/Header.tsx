"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation } from "@/data/content";
import MagneticButton from "./MagneticButton";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    firstLinkRef.current?.focus();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 mix-blend-difference">
      <div className="max-w-content mx-auto flex items-center justify-between px-6 md:px-10 h-20 text-bone">
        <a href="#top" className="font-display text-3xl tracking-wide">
          ANG
        </a>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="link-underline text-sm uppercase tracking-wide"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <MagneticButton as="a" href="#contact" className="inline-flex items-center gap-2 border border-bone text-bone text-sm uppercase tracking-wide px-5 py-2.5">
            Request Samples
          </MagneticButton>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="lg:hidden p-2"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="lg:hidden fixed inset-0 top-20 bg-ink text-bone flex flex-col justify-between px-6 pb-10 pt-6 overflow-y-auto"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {navigation.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                ref={i === 0 ? firstLinkRef : undefined}
                onClick={() => setMenuOpen(false)}
                className="font-display text-4xl py-4 border-b border-line"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-8 inline-flex items-center justify-center border border-bone text-bone text-sm uppercase tracking-wide px-6 py-4 w-full"
          >
            Request Samples
          </a>
        </div>
      )}
    </header>
  );
}
