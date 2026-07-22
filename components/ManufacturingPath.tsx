"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { manufacturingStages } from "@/data/content";

export default function ManufacturingPath() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "end 0.4"],
  });

  return (
    <section id="manufacturing" ref={sectionRef} className="bg-ink text-bone py-20 md:py-28">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <div className="max-w-2xl mb-16">
          <span className="eyebrow text-amber mb-4 block">Manufacturing</span>
          <h2 className="font-display text-4xl md:text-6xl leading-[0.95] mb-6">
            Manufactured with Control at Every Stage
          </h2>
          <p className="text-bone/65 leading-relaxed">
            From material preparation to extrusion, co-extrusion,
            lamination, cutting, inspection and export packing, ANG focuses
            on consistent production for trade customers.
          </p>
        </div>

        <div className="relative grid md:grid-cols-[auto_1fr] gap-6 md:gap-12">
          <div className="relative hidden md:block w-px bg-bone/10">
            <svg
              width="2"
              height="100%"
              viewBox="0 0 2 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full"
              aria-hidden="true"
            >
              <motion.line
                x1="1"
                y1="0"
                x2="1"
                y2="100"
                stroke="#D98F2B"
                strokeWidth="2"
                style={{ pathLength: scrollYProgress }}
              />
            </svg>
          </div>

          <ol className="space-y-10 md:space-y-14">
            {manufacturingStages.map((stage, i) => (
              <motion.li
                key={stage.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
                className="flex items-baseline gap-6"
              >
                <span className="font-display text-3xl text-amber w-12 shrink-0">
                  {stage.number}
                </span>
                <span className="text-xl md:text-2xl">{stage.title}</span>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
