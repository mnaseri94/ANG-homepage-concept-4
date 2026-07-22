"use client";

import { useRef } from "react";
import Image from "next/image";
import { swatches } from "@/data/content";

export default function SampleStrip() {
  const trackRef = useRef<HTMLDivElement>(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);

  const onPointerDown = (e: React.PointerEvent) => {
    const el = trackRef.current;
    if (!el) return;
    isDown.current = true;
    startX.current = e.clientX;
    scrollStart.current = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const el = trackRef.current;
    if (!el || !isDown.current) return;
    el.scrollLeft = scrollStart.current - (e.clientX - startX.current);
  };
  const onPointerUp = () => {
    isDown.current = false;
  };

  return (
    <section id="resources" className="bg-bone text-ink py-20 md:py-28">
      <div className="max-w-content mx-auto px-6 md:px-10 mb-10 flex items-end justify-between gap-4">
        <div>
          <span className="eyebrow text-amber mb-4 block">Colour Collections</span>
          <h2 className="font-display text-4xl md:text-6xl leading-[0.95]">
            Drag to explore finishes
          </h2>
        </div>
        <span className="hidden sm:block text-xs uppercase tracking-wide text-ink/40">
          Drag with mouse or swipe
        </span>
      </div>

      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className="flex gap-5 overflow-x-auto no-scrollbar px-6 md:px-10 pb-4 cursor-grab active:cursor-grabbing"
      >
        {swatches.map((s) => (
          <div key={s.id} className="shrink-0 w-52 md:w-64">
            <div className="relative aspect-square overflow-hidden mb-3 pointer-events-none">
              <Image
                src={s.image}
                alt={`${s.name} finish sample, placeholder photography`}
                fill
                sizes="260px"
                className="object-cover"
                draggable={false}
              />
            </div>
            <p className="font-display text-xl">{s.name}</p>
          </div>
        ))}
        <div className="shrink-0 w-2" aria-hidden="true" />
      </div>

      <p className="max-w-content mx-auto px-6 md:px-10 text-xs text-ink/45 mt-6 max-w-xl">
        Illustrative finishes shown for layout purposes — replace with
        ANG&rsquo;s verified colour collection before publishing.
      </p>
    </section>
  );
}
