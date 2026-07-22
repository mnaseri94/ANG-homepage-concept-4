"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

export default function ComparisonSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };
  const onPointerUp = () => {
    draggingRef.current = false;
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPosition((p) => Math.max(0, p - 5));
    if (e.key === "ArrowRight") setPosition((p) => Math.min(100, p + 5));
  };

  return (
    <section className="bg-ink py-20 md:py-28">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <div className="max-w-2xl mb-12">
          <span className="eyebrow text-amber mb-4 block">Material Comparison</span>
          <h2 className="font-display text-4xl md:text-6xl text-bone leading-[0.95] mb-6">
            Drag to compare
          </h2>
          <p className="text-bone/65 leading-relaxed">
            For wet-area cabinetry, bathroom furniture and humid interiors,
            ANG PVC-based panels can help reduce the risks associated with
            swelling and edge deterioration in traditional wood-based boards.
            Application suitability depends on product type, thickness and
            specification.
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden select-none touch-none"
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
        >
          <Image
            src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=2000&auto=format&fit=crop"
            alt="ANG PVC-based panel surface, placeholder photography"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <Image
              src="https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?q=80&w=2000&auto=format&fit=crop"
              alt="MDF/chipboard surface for comparison, placeholder photography"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <span className="absolute top-4 left-4 eyebrow text-bone bg-ink/60 px-3 py-1.5">
              MDF / Chipboard
            </span>
          </div>
          <span className="absolute top-4 right-4 eyebrow text-bone bg-ink/60 px-3 py-1.5">
            ANG PVC-Based Panel
          </span>

          <div
            role="slider"
            aria-label="Comparison slider between MDF and ANG PVC-based panel"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            tabIndex={0}
            onKeyDown={onKeyDown}
            onPointerDown={onPointerDown}
            className="absolute top-0 bottom-0 w-1 bg-amber cursor-ew-resize"
            style={{ left: `${position}%`, transform: "translateX(-50%)" }}
          >
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-amber flex items-center justify-center text-ink">
              <MoveHorizontal size={18} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
