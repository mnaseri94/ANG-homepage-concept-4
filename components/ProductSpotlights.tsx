"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { productSpotlights } from "@/data/content";
import MagneticButton from "./MagneticButton";

export default function ProductSpotlights() {
  return (
    <section id="products" className="bg-bone text-ink">
      {productSpotlights.map((product, i) => (
        <div
          key={product.id}
          className={`relative overflow-hidden border-b border-ink/10 ${
            i % 2 === 0 ? "" : "bg-ink text-bone"
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute -top-6 md:-top-10 ${
              i % 2 === 0 ? "left-0 text-ink/[0.04]" : "right-0 text-bone/[0.06]"
            } font-display text-[40vw] leading-none select-none pointer-events-none`}
          >
            {product.index}
          </span>

          <div className="relative max-w-content mx-auto px-6 md:px-10 py-20 md:py-28 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={i % 2 === 0 ? "md:order-1" : "md:order-2"}
            >
              <span className="eyebrow opacity-50 mb-4 block">
                {product.technicalName}
              </span>
              <h3 className="font-display text-5xl md:text-7xl leading-[0.95] mb-6">
                {product.name}
              </h3>
              <p className="opacity-75 max-w-md mb-8 leading-relaxed">
                {product.statement}
              </p>
              <ul className="flex flex-wrap gap-2 mb-8">
                {product.benefits.map((b) => (
                  <li
                    key={b}
                    className={`text-xs border rounded-full px-3.5 py-1.5 ${
                      i % 2 === 0 ? "border-ink/20" : "border-bone/25"
                    }`}
                  >
                    {b}
                  </li>
                ))}
              </ul>
              <MagneticButton
                as="a"
                href="#contact"
                className={`inline-flex items-center gap-2 text-sm uppercase tracking-wide px-6 py-3.5 ${
                  i % 2 === 0
                    ? "bg-ink text-bone hover:bg-amber hover:text-ink"
                    : "bg-bone text-ink hover:bg-amber"
                } transition-colors`}
              >
                Explore {product.name}
                <ArrowUpRight size={16} />
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className={`relative aspect-[4/5] overflow-hidden ${
                i % 2 === 0 ? "md:order-2" : "md:order-1"
              }`}
            >
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      ))}
    </section>
  );
}
