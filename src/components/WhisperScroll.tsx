"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface WhisperScrollProps {
  lyrics: string[];
  className?: string;
}

export default function WhisperScroll({ lyrics, className = "" }: WhisperScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {lyrics.map((line, index) => (
        <WhisperLine key={index} line={line} index={index} />
      ))}
    </div>
  );
}

function WhisperLine({ line, index }: { line: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], [0, 0.3, 1, 0.3, 0]);
  const filter = useTransform(
    scrollYProgress,
    [0, 0.3, 0.5, 0.7, 1],
    ["blur(20px)", "blur(10px)", "blur(0px)", "blur(10px)", "blur(20px)"]
  );
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], [0.8, 0.9, 1, 0.9, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [50, 0, -50]);
  const color = useTransform(
    scrollYProgress,
    [0, 0.3, 0.5, 0.7, 1],
    ["#71717A", "#71717A", "#FAF9F6", "#8A0303", "#8A0303"]
  );

  const isWhisper = line.startsWith("(whisper)") || line.startsWith("[whisper]");

  return (
    <motion.div
      ref={ref}
      className={`h-screen flex items-center justify-center px-8 py-16 ${
        isWhisper ? "text-sm tracking-widest" : "text-2xl md:text-4xl"
      }`}
      style={{
        opacity,
        filter,
        scale,
        y,
        color,
      }}
    >
      <span className={isWhisper ? "font-mono" : "font-brutalist"}>
        {isWhisper ? line.replace(/[\(\[\]]/g, "").trim() : line}
      </span>
    </motion.div>
  );
}