"use client";

import React from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Navbar from "@/components/core/Navbar";
import Footer from "@/components/core/Footer";
import SmoothScroll from "@/components/core/SmoothScroll";
import AIChatbot from "@/components/sections/AIChatbot";

const ToothScene = dynamic(
  () => import("@/components/canvas/ToothScene"),
  { ssr: false }
);

const services = [
  {
    title: "Smile Makeover",
    desc: "Complete transformation tailored to your face and personality. Using advanced digital smile design, we craft your perfect smile.",
    img: "/assets/images/treatment.png",
    items: ["Digital Smile Design", "Porcelain Veneers", "Composite Bonding", "Gum Contouring"],
  },
  {
    title: "Porcelain Veneers",
    desc: "Ultra-thin custom shells that instantly perfect your smile. Each veneer is handcrafted to match your natural teeth perfectly.",
    img: "/assets/images/modern tools.png",
    items: ["Ultra-thin Porcelain", "Custom Color Matching", "Minimal Enamel Removal", "Natural Translucency"],
  },
  {
    title: "Dental Implants",
    desc: "Permanent, natural-looking replacements that feel like your own teeth. Advanced 3D imaging ensures precise placement.",
    img: "/assets/images/modern technology.png",
    items: ["3D Guided Placement", "Titanium or Zirconia", "Same-Day Options", "Full Arch Restoration"],
  },
  {
    title: "Teeth Whitening",
    desc: "Professional whitening for a radiant, camera-ready smile. Safe, effective, and noticeably brighter in one session.",
    img: "/assets/images/cleaning.png",
    items: ["In-Office Power Bleaching", "Custom Take-Home Kits", "Stain Removal", "Enamel-Safe Formula"],
  },
  {
    title: "Clear Aligners",
    desc: "Straighten your teeth discreetly with custom clear aligners. Digital scanning means no messy impressions.",
    img: "/assets/images/treatment.png",
    items: ["Digital Impressions", "Custom Treatment Plan", "Shorter Treatment Time", "Virtual Monitoring"],
  },
  {
    title: "Gum Sculpting",
    desc: "Reshape your gum line for a balanced, beautiful smile frame. Minimally invasive laser techniques for faster healing.",
    img: "/assets/images/cleaning.png",
    items: ["Laser Gum Contouring", "Crown Lengthening", "Gum Grafting", "Minimal Downtime"],
  },
];

export default function ServicesPage() {
  return (
    <>
      <SmoothScroll />
      <ToothScene />
      <Navbar />
      <AIChatbot />

      <main className="relative z-10 pt-20">
        <section className="w-full px-5 md:px-8 lg:px-16 py-24 md:py-36 bg-surface">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-xl mx-auto mb-16"
            >
              <span className="text-[10px] md:text-xs text-text-muted uppercase tracking-[0.25em] font-medium">Our Expertise</span>
              <h1 className="text-4xl md:text-6xl font-heading font-bold text-text-primary mt-3">
                Premium <span className="italic font-normal">Treatments</span>
              </h1>
              <p className="text-base text-text-secondary mt-3">
                Every procedure is performed with precision, care, and an uncompromising eye for detail.
              </p>
            </motion.div>

            <div className="space-y-20 md:space-y-32">
              {services.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6 }}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center ${
                    i % 2 === 1 ? "lg:direction-rtl" : ""
                  }`}
                >
                  <div className={`${i % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-bg-secondary shadow-lg">
                      <img
                        src={s.img}
                        alt={s.title}
                        className="w-full h-full object-cover"
                        loading={i < 2 ? "eager" : "lazy"}
                      />
                    </div>
                  </div>
                  <div className={`${i % 2 === 1 ? "lg:order-1" : ""}`}>
                    <span className="text-[10px] text-text-muted uppercase tracking-[0.25em] font-medium">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-2xl md:text-4xl font-heading font-bold text-text-primary mt-2">
                      {s.title}
                    </h2>
                    <p className="text-text-secondary leading-relaxed mt-4">{s.desc}</p>
                    <ul className="mt-6 grid grid-cols-2 gap-2">
                      {s.items.map((item, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm text-text-secondary">
                          <span className="w-1 h-1 rounded-full bg-accent shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
