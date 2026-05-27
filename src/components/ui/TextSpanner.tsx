"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

interface TextSpannerProps {
  text: string;
  mode?: "words" | "letters";
  className?: string;
  letterVariants?: Variants;
  wordVariants?: Variants;
}

function splitText(
  text: string,
  mode: "words" | "letters",
  letterVariants?: Variants,
  wordVariants?: Variants,
) {
  const words = text.split(/(\s+)/);
  return words.map((word, wi) => {
    if (word === " ") {
      return <span key={`space-${wi}`} className="space">&nbsp;</span>;
    }
    if (mode === "letters") {
      return (
        <span key={`word-${wi}`} className="whitespace-nowrap">
          {Array.from(word).map((letter, li) => (
            <motion.span
              key={`letter-${wi}-${li}`}
              className="inline-block"
              variants={letterVariants}
            >
              {letter}
            </motion.span>
          ))}
        </span>
      );
    }
    return (
      <motion.span key={`word-${wi}`} className="whitespace-nowrap inline-block" variants={wordVariants}>
        {word}
      </motion.span>
    );
  });
}

export default function TextSpanner({
  text,
  mode = "letters",
  className = "",
  letterVariants,
  wordVariants,
}: TextSpannerProps) {
  const elements = splitText(text, mode, letterVariants, wordVariants);
  return <span className={`text-spanner ${className}`}>{elements}</span>;
}
