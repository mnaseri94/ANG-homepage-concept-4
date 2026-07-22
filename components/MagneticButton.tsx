"use client";

import { ReactNode, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function MagneticButton({
  children,
  className = "",
  as = "button",
  href,
  type,
  onClick,
  ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  as?: "button" | "a";
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  ariaLabel?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * 0.25, y: relY * 0.3 });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const Comp = as === "a" ? motion.a : motion.button;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 200, damping: 15, mass: 0.3 }}
      className="inline-block"
    >
      <Comp
        href={as === "a" ? href : undefined}
        type={as === "button" ? type ?? "button" : undefined}
        onClick={onClick}
        aria-label={ariaLabel}
        className={className}
      >
        {children}
      </Comp>
    </motion.div>
  );
}
