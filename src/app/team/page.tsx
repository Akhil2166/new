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

const team = [
  {
    name: "Dr. Sarah Chen",
    role: "Lead Cosmetic Dentist",
    bio: "With over 15 years of experience in cosmetic dentistry, Dr. Chen has transformed thousands of smiles. Her artistic eye and technical precision make her one of the most sought-after dentists in the country.",
    img: "/assets/images/expert doctorr.png",
  },
  {
    name: "Dr. Marcus Weber",
    role: "Implant Specialist",
    bio: "Dr. Weber is a board-certified implantologist with advanced training in full-arch rehabilitation. He combines surgical expertise with a gentle approach to deliver exceptional results.",
    img: "/assets/images/expert doctor 2.png",
  },
  {
    name: "Elena Rossi",
    role: "Patient Care Director",
    bio: "Elena ensures every patient feels welcomed and cared for from the moment they walk in. Her warm personality and attention to detail set the tone for the entire DENTIQ experience.",
    img: "/assets/images/expert doctorr.png",
  },
  {
    name: "Dr. James Park",
    role: "Orthodontics Specialist",
    bio: "Dr. Park specializes in clear aligner therapy and early intervention orthodontics. He is passionate about using the latest digital technology to straighten teeth efficiently and comfortably.",
    img: "/assets/images/expert doctor 2.png",
  },
  {
    name: "Lisa Thompson",
    role: "Lead Dental Hygienist",
    bio: "Lisa has been helping patients achieve healthier smiles for over a decade. She believes preventive care is the foundation of lifelong dental health.",
    img: "/assets/images/expert doctorr.png",
  },
  {
    name: "Dr. Michael Torres",
    role: "Periodontics Specialist",
    bio: "Dr. Torres focuses on gum health and soft tissue management. His minimally invasive techniques ensure comfortable treatment with optimal healing.",
    img: "/assets/images/expert doctor 2.png",
  },
];

export default function TeamPage() {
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
              className="text-center max-w-2xl mx-auto mb-16"
            >
              <span className="text-[10px] md:text-xs text-text-muted uppercase tracking-[0.25em] font-medium">Our Team</span>
              <h1 className="text-4xl md:text-6xl font-heading font-bold text-text-primary mt-3">
                Meet the <span className="italic font-normal">experts</span>
              </h1>
              <p className="text-base text-text-secondary mt-3">
                A team of passionate professionals dedicated to perfecting your smile.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
              {team.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group"
                >
                  <div className="aspect-[3/4] rounded-xl overflow-hidden bg-bg-secondary shadow-sm mb-4">
                    <img
                      src={m.img}
                      alt={m.name}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                      loading={i < 2 ? "eager" : "lazy"}
                    />
                  </div>
                  <h2 className="text-lg md:text-xl font-heading font-semibold text-text-primary">{m.name}</h2>
                  <p className="text-xs text-accent uppercase tracking-wider font-medium mt-0.5">{m.role}</p>
                  <p className="text-sm text-text-secondary leading-relaxed mt-3">{m.bio}</p>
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
