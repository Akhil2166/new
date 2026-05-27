"use client";

import React from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from "react-icons/fa";
import Navbar from "@/components/core/Navbar";
import Footer from "@/components/core/Footer";
import SmoothScroll from "@/components/core/SmoothScroll";
import AIChatbot from "@/components/sections/AIChatbot";

const ToothScene = dynamic(
  () => import("@/components/canvas/ToothScene"),
  { ssr: false }
);

export default function ContactPage() {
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
              <span className="text-[10px] md:text-xs text-text-muted uppercase tracking-[0.25em] font-medium">Get in Touch</span>
              <h1 className="text-4xl md:text-6xl font-heading font-bold text-text-primary mt-3">
                Let&apos;s talk about <span className="italic font-normal">your smile</span>
              </h1>
              <p className="text-base text-text-secondary mt-3">
                Book your free consultation today. We&apos;re here to help.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-start">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="space-y-6"
              >
                {[
                  { icon: FaMapMarkerAlt, label: "Address", value: "123 Luxury Lane, Beverly Hills, CA 90210" },
                  { icon: FaPhone, label: "Call Us", value: "+1 (310) 555-0198" },
                  { icon: FaEnvelope, label: "Email", value: "hello@dentiq.com" },
                  { icon: FaClock, label: "Hours", value: "Mon – Fri: 9:00 AM – 6:00 PM\nSat: 10:00 AM – 2:00 PM" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.08 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-surface border border-border flex items-center justify-center text-text-muted shrink-0">
                      <item.icon size={18} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-text-muted font-medium">{item.label}</p>
                      <p className="text-sm md:text-base text-text-primary whitespace-pre-line">{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="bg-surface rounded-2xl p-8 border border-border shadow-sm"
              >
                <h2 className="text-xl font-heading font-semibold text-text-primary mb-6">Book a Free Consultation</h2>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input type="text" placeholder="First Name"
                      className="w-full px-4 py-3 rounded-xl bg-bg-secondary border border-border focus:outline-none focus:border-text-primary transition-colors text-sm" />
                    <input type="text" placeholder="Last Name"
                      className="w-full px-4 py-3 rounded-xl bg-bg-secondary border border-border focus:outline-none focus:border-text-primary transition-colors text-sm" />
                  </div>
                  <input type="email" placeholder="Email"
                    className="w-full px-4 py-3 rounded-xl bg-bg-secondary border border-border focus:outline-none focus:border-text-primary transition-colors text-sm" />
                  <input type="tel" placeholder="Phone"
                    className="w-full px-4 py-3 rounded-xl bg-bg-secondary border border-border focus:outline-none focus:border-text-primary transition-colors text-sm" />
                  <textarea placeholder="Message (optional)"
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl bg-bg-secondary border border-border focus:outline-none focus:border-text-primary transition-colors text-sm resize-none" />
                  <select
                    className="w-full px-4 py-3 rounded-xl bg-bg-secondary border border-border focus:outline-none focus:border-text-primary transition-colors text-sm text-text-muted">
                    <option value="">I&apos;m interested in...</option>
                    <option>Smile Makeover</option>
                    <option>Porcelain Veneers</option>
                    <option>Dental Implants</option>
                    <option>Teeth Whitening</option>
                    <option>Clear Aligners</option>
                    <option>General Consultation</option>
                  </select>
                  <button type="submit"
                    className="w-full py-3.5 rounded-full bg-text-primary text-white text-sm font-semibold uppercase tracking-wider hover:opacity-85 transition-all">
                    Send Request
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
