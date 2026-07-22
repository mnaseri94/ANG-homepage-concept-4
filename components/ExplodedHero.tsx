"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function ExplodedHero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Three layers separate as the user scrolls through the pinned section.
  const filmY = useTransform(scrollYProgress, [0, 0.55], [0, reducedMotion ? 0 : -140]);
  const coreY = useTransform(scrollYProgress, [0, 0.55], [0, 0]);
  const backingY = useTransform(scrollYProgress, [0, 0.55], [0, reducedMotion ? 0 : 140]);

  const labelOpacity = useTransform(scrollYProgress, [0.15, 0.35, 0.55, 0.75], [0, 1, 1, 0]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const headlineY = useTransform(scrollYProgress, [0, 0.2], [0, reducedMotion ? 0 : -40]);

  return (
    <section id="top" ref={sectionRef} className="relative h-[240vh] bg-ink">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Layer stack */}
        <div className="relative w-full max-w-2xl aspect-square mx-auto">
          <motion.div
            style={{ y: backingY }}
            className="absolute inset-8 md:inset-12 overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1600&auto=format&fit=crop"
              alt="PVC foam core layer, placeholder photography"
              fill
              sizes="600px"
              className="object-cover opacity-80"
            />
          </motion.div>
          <motion.div
            style={{ y: coreY }}
            className="absolute inset-16 md:inset-24 overflow-hidden border border-line"
          >
            <Image
              src="https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=1600&auto=format&fit=crop"
              alt="Dense core structure layer, placeholder photography"
              fill
              sizes="500px"
              className="object-cover"
            />
          </motion.div>
          <motion.div
            style={{ y: filmY }}
            className="absolute inset-24 md:inset-36 overflow-hidden border-2 border-amber"
          >
            <Image
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop"
              alt="Decorative film surface layer, placeholder photography"
              fill
              sizes="400px"
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* Layer labels */}
        <motion.div
          style={{ opacity: labelOpacity }}
          className="absolute inset-0 pointer-events-none"
        >
          <span className="absolute left-[8%] top-[18%] eyebrow text-bone/70">
            Decorative Film
          </span>
          <span className="absolute right-[8%] top-1/2 -translate-y-1/2 eyebrow text-bone/70">
            PVC Foam Core
          </span>
          <span className="absolute left-[8%] bottom-[18%] eyebrow text-bone/70">
            Structural Backing
          </span>
        </motion.div>

        {/* Headline, fades as layers separate */}
        <motion.div
          style={{ opacity: headlineOpacity, y: headlineY }}
          className="absolute inset-x-0 bottom-24 md:bottom-28 text-center px-6"
        >
          <h1 className="font-display text-bone text-[16vw] sm:text-8xl md:text-9xl leading-[0.85] tracking-wide">
            Inside every panel
          </h1>
          <p className="text-bone/60 text-sm md:text-base mt-4 max-w-md mx-auto">
            Decorative panel solutions for cabinetry, interiors and
            commercial joinery — engineered layer by layer.
          </p>
        </motion.div>

        <motion.div
          style={{ opacity: headlineOpacity }}
          className="absolute bottom-8 inset-x-0 flex justify-center"
        >
          <ArrowDown className="text-bone/50 animate-bounce" size={20} aria-hidden="true" />
          <span className="sr-only">Scroll to explore</span>
        </motion.div>
      </div>
    </section>
  );
}
