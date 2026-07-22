"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { applicationLinks } from "@/data/content";

export default function ApplicationsHoverList() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const active = applicationLinks.find((a) => a.id === activeId);

  return (
    <section
      id="applications"
      className="relative bg-bone text-ink py-20 md:py-28"
      onMouseMove={(e) => {
        const bounds = e.currentTarget.getBoundingClientRect();
        setCoords({ x: e.clientX - bounds.left, y: e.clientY - bounds.top });
      }}
    >
      <div className="max-w-content mx-auto px-6 md:px-10">
        <h2 className="font-display text-4xl md:text-6xl leading-[0.95] mb-12 md:mb-16">
          Designed Around Real Applications
        </h2>

        <ul className="border-t border-ink/10">
          {applicationLinks.map((app) => (
            <li key={app.id} className="border-b border-ink/10">
              <a
                href="#contact"
                data-cursor-hover
                onMouseEnter={() => setActiveId(app.id)}
                onMouseLeave={() => setActiveId(null)}
                className="group flex items-center justify-between py-6 md:py-8"
              >
                <span className="font-display text-3xl md:text-5xl group-hover:text-amber transition-colors">
                  {app.name}
                </span>
                <span className="hidden sm:flex items-center gap-3 text-sm text-ink/50">
                  {app.description}
                  <ArrowUpRight
                    size={20}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Cursor-following preview image — desktop only via pointer:fine media query below */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            style={{ left: coords.x, top: coords.y }}
            className="hidden lg:block pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-64 h-44 overflow-hidden z-10"
          >
            <Image
              src={active.image}
              alt={active.imageAlt}
              fill
              sizes="256px"
              className="object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
