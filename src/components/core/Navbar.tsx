"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes, FaMoon, FaSun } from "react-icons/fa";
import { useStore } from "@/lib/store";

const links = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDark, toggleTheme } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: "-100%", opacity: 0 }}
      animate={
        scrolled
          ? { y: 0, opacity: 1 }
          : { y: "-100%", opacity: 0 }
      }
      transition={{
        type: scrolled ? "spring" : "tween",
        duration: 0.4,
        ease: "easeOut",
      }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-4 mt-4">
        <div className="max-w-7xl mx-auto bg-surface/80 backdrop-blur-xl border border-border rounded-2xl px-6 py-3 flex items-center justify-between">
          <a href="/" className="text-xl font-heading font-bold text-text-primary tracking-tight flex items-center gap-1">
            Den<span className="text-accent">🦷</span>tiq
          </a>
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-text-secondary hover:text-text-primary transition-colors font-medium"
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={toggleTheme}
              className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-text-muted hover:text-text-primary hover:border-text-primary transition-all"
              aria-label="Toggle theme"
            >
              {isDark ? <FaSun size={13} /> : <FaMoon size={13} />}
            </button>
            <a
              href="/contact"
              className="px-5 py-2 rounded-full bg-text-primary text-white text-xs font-semibold uppercase tracking-wider hover:opacity-85 transition-all"
            >
              Book Now
            </a>
          </nav>
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={toggleTheme}
              className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-text-muted"
              aria-label="Toggle theme"
            >
              {isDark ? <FaSun size={12} /> : <FaMoon size={12} />}
            </button>
            <button onClick={() => setOpen(!open)} className="text-text-primary p-1" aria-label="Menu">
              {open ? <FaTimes size={18} /> : <FaBars size={18} />}
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-4 mt-2 overflow-hidden"
          >
            <div className="bg-surface/90 backdrop-blur-xl border border-border rounded-2xl px-6 py-6 flex flex-col gap-3">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-text-secondary hover:text-text-primary transition-colors text-sm font-medium py-2"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 px-6 py-3 rounded-full bg-text-primary text-white text-xs font-semibold uppercase tracking-wider text-center"
              >
                Book Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
