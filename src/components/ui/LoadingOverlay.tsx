"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store";
import TextSpanner from "./TextSpanner";

const letterReveal = {
  initial: { opacity: 1, y: 0 },
  animate: { opacity: 0, y: 8, transition: { duration: 0, delay: 0.6 } },
  exit: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.8, ease: "easeOut" as const },
  },
};

export default function LoadingOverlay() {
  const isLoaded = useStore((s) => s.isLoaded);

  return (
    <AnimatePresence initial={true}>
      {!isLoaded && (
        <motion.div
          key="overlay"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ ease: "easeInOut", duration: 0.75 }}
          className="pointer-events-none fixed left-0 top-0 z-50 flex h-screen w-screen flex-col items-center justify-center bg-surface text-text-primary"
        >
          <div className="relative flex aspect-square w-[220px] items-center justify-center rounded-full border border-current">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 240 240"
              width="220"
              height="220"
              className="absolute left-1/2 top-1/2 size-[calc(100%+20px)] -translate-x-1/2 -translate-y-1/2"
            >
              <motion.circle
                cx="120"
                cy="120"
                r="110"
                strokeWidth="1"
                fill="none"
                stroke="currentColor"
                pathLength={1}
                strokeDasharray="1.05px 1px"
                variants={{
                  initial: { pathLength: 1.05 },
                  animate: {
                    pathLength: 0,
                    transition: { duration: 0, delay: 0.6 },
                  },
                  exit: {
                    pathLength: 1.05,
                    transition: {
                      duration: 1.5,
                      delay: 0.8,
                      ease: "easeInOut",
                    },
                  },
                }}
                initial="initial"
                animate="animate"
              />
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 30 40"
              className="h-auto w-[30px] text-accent"
            >
              <path d="M2.62.13C-1.16.7-.03 4.33 1.01 6.07 2.62 8.43 3.3 17.14 3.89 19.8c.58 2.66 3.12 9.02 4.5 13.83 1.12 3.85 3.78 5.23 4.97 5.43.62-.58 1.9-1.9 2.08-2.56.23-.82.35-6.25.7-8.6.27-1.9.6-5.32 1.5-6.26.89-.93 2.88 7.48 2.88 10.46 0 2.97 1.85 5.32 3.93 5.22 1.66-.08 2.62-1.74 2.89-2.56l1.85-8.3c.27-2.77.64-8.83 0-10.96-.81-2.67.92-5.64.8-8-.11-2.35-2.77-6.14-4.5-6.76-1.73-.61-7.5.62-10.62.92C11.75 1.97 7.36-.59 2.62.13" />
            </svg>
          </div>
          <div className="mt-8 text-3xl font-heading font-bold tracking-tight">
            <TextSpanner
              text="Den"
              letterVariants={letterReveal}
            />
            <span className="text-accent">🦷</span>
            <TextSpanner
              text="tiq"
              letterVariants={letterReveal}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
