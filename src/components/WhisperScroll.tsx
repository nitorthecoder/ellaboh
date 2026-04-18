"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";

interface WhisperScrollProps {
  lyrics: string[];
  className?: string;
}

interface LineData {
  text: string;
  isWhisper: boolean;
  isChorus: boolean;
}

function parseLyrics(lyrics: string[]): LineData[] {
  return lyrics.map((line) => ({
    text: line.replace(/[\(\)\[\]]/g, "").trim(),
    isWhisper: line.startsWith("(whisper)") || line.startsWith("[whisper]"),
    isChorus: line.startsWith("(chorus)") || line.startsWith("[chorus]"),
  }));
}

function LyricLine({ line, index }: { line: LineData; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.8, 1], [0, 0.3, 1, 0.3, 0]);
  const blur = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.8, 1], [30, 15, 0, 15, 30]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], [0.9, 0.95, 1, 0.95, 0.9]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [80, 0, -80]);
  const textColor = useTransform(
    scrollYProgress,
    [0, 0.3, 0.5, 0.7, 1],
    ["#71717A", "#71717A", "#FAF9F6", "#DC2626", "#8A0303"]
  );

  const letterSpacing = line.isWhisper ? "0.3em" : "0.05em";
  const fontSize = line.isWhisper ? "text-lg" : line.isChorus ? "text-5xl" : "text-4xl";

  return (
    <motion.div
      ref={ref}
      className={`h-screen flex items-center justify-center px-8 ${line.isWhisper ? "perspective-1000" : ""}`}
      style={{ opacity: 1 }}
    >
      <motion.div
        className={`
          font-brutalist uppercase tracking-wider
          ${fontSize}
          ${line.isWhisper ? "font-mono" : ""}
        `}
        style={{
          opacity,
          filter: `blur(${blur}px)`,
          scale,
          y,
          color: textColor,
          letterSpacing,
          textShadow: line.isChorus ? "0 0 60px rgba(138, 3, 3, 0.5)" : "none",
        }}
      >
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {line.text}
        </motion.span>
        
        {line.isWhisper && (
          <motion.span
            className="inline-block ml-2 text-xs text-blood-red"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ♪
          </motion.span>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function WhisperScroll({ lyrics, className = "" }: WhisperScrollProps) {
  const parsedLyrics = useRef(parseLyrics(lyrics)).current;

  return (
    <div className={`relative ${className}`}>
      <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-blood-red/20 to-transparent hidden lg:block" />
      <div className="absolute right-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-blood-red/20 to-transparent hidden lg:block" />
      
      <div className="relative">
        {parsedLyrics.map((line, index) => (
          <LyricLine key={index} line={line} index={index} />
        ))}
      </div>
      
      <motion.div
        className="fixed bottom-8 left-8 text-xs font-mono text-muted-zinc/30 hidden lg:block"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        LYRIC_MODE: ACTIVE
      </motion.div>
    </div>
  );
}