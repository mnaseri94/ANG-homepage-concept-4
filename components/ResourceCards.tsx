"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { resources } from "@/data/content";
import MagneticButton from "./MagneticButton";

export default function ResourceCards() {
  return (
    <section className="bg-bone text-ink pb-20 md:pb-28">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {resources.map((res, i) => (
            <motion.div
              key={res.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="border-t-2 border-ink pt-6"
            >
              <h3 className="font-display text-2xl mb-3">{res.title}</h3>
              <p className="text-ink/60 text-sm leading-relaxed mb-6">
                {res.description}
              </p>
              <MagneticButton
                as="a"
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-ink"
              >
                {res.cta}
                <ArrowUpRight size={15} />
              </MagneticButton>
            </motion.div>
          ))}
        </div>
        <p className="text-xs text-ink/45 mt-10 max-w-xl">
          Final product specifications, test reports and availability are
          subject to confirmation.
        </p>
      </div>
    </section>
  );
}
