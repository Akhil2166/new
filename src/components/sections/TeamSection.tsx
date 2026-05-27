"use client";

import React from "react";
import { motion } from "framer-motion";

const team = [
  { name: "Dr. Sarah Chen", role: "Lead Cosmetic Dentist", img: "/assets/images/expert doctorr.png" },
  { name: "Dr. Marcus Weber", role: "Implant Specialist", img: "/assets/images/expert doctor 2.png" },
  { name: "Elena Rossi", role: "Patient Care Director", img: "/assets/images/expert doctorr.png" },
  { name: "Dr. James Park", role: "Orthodontics Specialist", img: "/assets/images/expert doctor 2.png" },
];

export default function TeamSection() {
  return (
    <section id="team" className="w-full px-5 md:px-8 lg:px-16 py-24 md:py-36 bg-bg-secondary">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-xl mx-auto mb-12 md:mb-16"
        >
          <span className="text-[10px] md:text-xs text-text-muted uppercase tracking-[0.25em] font-medium">Our Team</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary mt-2 md:mt-3">The faces behind <span className="italic font-normal">your smile</span></h2>
          <p className="text-sm md:text-base text-text-secondary mt-2 md:mt-3">Meet the people who make it all possible.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
          {team.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group text-center"
            >
              <div className="aspect-[3/4] w-full rounded-xl overflow-hidden bg-bg-secondary shadow-sm mb-4">
                <img src={m.img} alt={m.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy" />
              </div>
              <h3 className="text-base md:text-lg font-heading font-semibold text-text-primary">{m.name}</h3>
              <p className="text-xs text-accent uppercase tracking-wider font-medium mt-0.5">{m.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
