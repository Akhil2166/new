"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function WhyDentiqSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="w-full px-5 md:px-8 lg:px-16 py-32 md:py-60 bg-surface relative overflow-hidden" ref={ref}>
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-text-primary leading-tight">
          {isInView && (
            <span className="text-spanner">
              <span className="whitespace-nowrap">
                {"Why".split("").map((l, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 + i * 0.05 }}
                  >
                    {l}
                  </motion.span>
                ))}
              </span>
              <span>&nbsp;</span>
              <span className="whitespace-nowrap">
                {"Dentiq".split("").map((l, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 + (4 + i) * 0.05 }}
                  >
                    {l}
                  </motion.span>
                ))}
              </span>
              <span>?</span>
            </span>
          )}
        </h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-base md:text-lg text-text-secondary mt-6 md:mt-8 max-w-2xl mx-auto leading-relaxed"
        >
          Because your smile deserves the perfect blend of artistry, technology, and care.
          We combine premium dentistry with AI-powered precision to deliver results
          that feel as good as they look.
        </motion.p>
      </div>
    </section>
  );
}
