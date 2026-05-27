"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store";
import SmoothScroll from "@/components/core/SmoothScroll";
import LoadingOverlay from "@/components/ui/LoadingOverlay";
import Navbar from "@/components/core/Navbar";
import Footer from "@/components/core/Footer";
import HeroSection from "@/components/sections/HeroSection";
import AIFeaturesSection from "@/components/sections/AIFeaturesSection";
import WhyDentiqSection from "@/components/sections/WhyDentiqSection";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import TeamSection from "@/components/sections/TeamSection";
import GallerySection from "@/components/sections/GallerySection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";
import AIChatbot from "@/components/sections/AIChatbot";

const ToothScene = dynamic(
  () => import("@/components/canvas/ToothScene"),
  { ssr: false }
);

export default function HomePage() {
  const [showContent, setShowContent] = useState(false);
  const setIsLoaded = useStore((s) => s.setIsLoaded);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
      setShowContent(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, [setIsLoaded]);

  return (
    <>
      <LoadingOverlay />

      <AnimatePresence>
        {showContent && (
          <>
            <SmoothScroll />
            <ToothScene />
            <Navbar />
            <AIChatbot />

            <main className="relative z-10">
              <HeroSection />
              <AboutSection />
              <AIFeaturesSection />
              <WhyDentiqSection />
              <ServicesSection />
              <GallerySection />
              <TeamSection />
              <TestimonialsSection />
              <ContactSection />
              <Footer />
            </main>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
