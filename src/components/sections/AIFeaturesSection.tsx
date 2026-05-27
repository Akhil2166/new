"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaBrain, FaSearch, FaClipboardList, FaCalendarCheck } from "react-icons/fa";

const features = [
  { icon: FaBrain, title: "AI Smile Preview", desc: "Upload a photo and preview your new smile instantly with our AI-powered simulation." },
  { icon: FaSearch, title: "AI Symptom Check", desc: "Describe your symptoms — get intelligent treatment suggestions tailored to you." },
  { icon: FaClipboardList, title: "AI Treatment Plan", desc: "A personalized care plan designed by AI, reviewed by our experts." },
  { icon: FaCalendarCheck, title: "AI Smart Booking", desc: "Find the perfect appointment time in seconds with intelligent scheduling." },
];

export default function AIFeaturesSection() {
  return (
    <section className="w-full px-5 md:px-8 lg:px-16 py-24 md:py-36 bg-surface">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-xl mx-auto mb-12 md:mb-16"
        >
          <span className="text-[10px] md:text-xs text-text-muted uppercase tracking-[0.25em] font-medium">AI-Powered</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary mt-2 md:mt-3">
            Intelligence meets <span className="italic font-normal">dentistry</span>
          </h2>
          <p className="text-sm md:text-base text-text-secondary mt-2 md:mt-3">Cutting-edge AI tools to enhance your dental experience.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group rounded-2xl border border-border bg-surface/40 backdrop-blur-xl p-6 md:p-8"
            >
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent mb-4">
                <f.icon size={18} />
              </div>
              <h3 className="text-lg md:text-xl font-heading font-semibold text-text-primary">{f.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed mt-2">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
