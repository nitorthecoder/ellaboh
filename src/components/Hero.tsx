"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { useInsomniacMode } from "@/hooks/useInsomniacMode";
import { Volume2, VolumeX, Play, ChevronDown } from "lucide-react";

interface Star {
  id: number;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
}

function generateStars(count: number): Star[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: Math.random() * 2 + 1,
    duration: Math.random() * 4 + 3,
    delay: Math.random() * 3,
  }));
}

function Particle({ x, y }: { x: number; y: number }) {
  const offsetX = useMemo(() => Math.random() * 100 - 50, []);
  const delay = useMemo(() => Math.random() * 2, []);
  
  return (
    <motion.div
      className="absolute w-1 h-1 bg-blood-red rounded-full"
      style={{ left: `${x}%`, top: `${y}%` }}
      animate={{
        opacity: [0, 1, 0],
        scale: [0, 1, 0],
        y: [0, -200],
        x: [0, offsetX],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        delay,
      }}
    />
  );
}

export default function Hero() {
  const { isInsomniac } = useInsomniacMode();
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPrompt, setShowPrompt] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const stars = useMemo(() => generateStars(80), []);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const [windowSize, setWindowSize] = useState({ width: 1920, height: 1080 });
  
  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const xParallax = useTransform(mouseX, [0, windowSize.width], [-50, 50]);
  const yParallax = useTransform(mouseY, [0, windowSize.height], [-30, 30]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      audioRef.current = new Audio("/ambient.mp3");
      audioRef.current.loop = true;
      audioRef.current.volume = 0.3;
    }
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
    setShowPrompt(false);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const particles = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 20; i++) {
      arr.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
      });
    }
    return arr;
  }, []);

  return (
    <div ref={containerRef} className="relative overflow-hidden">
      <motion.div 
        className="fixed inset-0 z-0"
        style={{ y }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-void-black via-deep-grey/30 to-void-black" />
        
        <motion.div 
          className="absolute inset-0"
          style={{ x: xParallax, y: yParallax }}
        >
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px]">
            <motion.div
              className="w-full h-full bg-gradient-to-br from-blood-red/40 via-crimson/20 to-transparent rounded-full blur-[100px]"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.4, 0.7, 0.4],
                rotate: [0, 30, 0],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
          
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px]">
            <motion.div
              className="w-full h-full bg-gradient-to-tl from-crimson/30 via-blood-red/20 to-transparent rounded-full blur-[80px]"
              animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>

        <div className="absolute inset-0 overflow-hidden">
          {stars.map((star) => (
            <motion.div
              key={star.id}
              className="absolute bg-stark-white rounded-full"
              style={{
                left: `${star.left}%`,
                top: `${star.top}%`,
                width: star.size,
                height: star.size,
              }}
              animate={{
                opacity: [0, 0.8, 0],
                y: [0, -150],
                scale: [0.5, 1.5, 0.5],
              }}
              transition={{
                duration: star.duration,
                repeat: Infinity,
                delay: star.delay,
                ease: "linear",
              }}
            />
          ))}
        </div>

        {isPlaying && (
          <div className="absolute inset-0">
            {particles.map((p, i) => (
              <Particle key={i} x={p.x} y={p.y} />
            ))}
          </div>
        )}

        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 400 400%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')] opacity-[0.03] mix-blend-overlay" />
      </motion.div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-center"
        >
          <motion.div
            className="mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span className="inline-block px-4 py-1 border border-blood-red/30 text-blood-red text-xs font-mono tracking-[0.3em]">
              THE 2026 ERA
            </span>
          </motion.div>

          <h1 className="text-[15vw] md:text-[12vw] leading-[0.85] font-bold tracking-[-0.05em] relative">
            <motion.span
              className="inline-block bg-gradient-to-b from-stark-white via-stark-white/80 to-muted-zinc bg-clip-text text-transparent"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              BLURRY
            </motion.span>
            
            <motion.span
              className="absolute -inset-4 blur-[50px] bg-blood-red/30"
              animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.1, 1],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              style={{ zIndex: -1 }}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-6 text-lg md:text-xl text-muted-zinc tracking-[0.3em] font-light"
          >
            E L L A &nbsp; B O H
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-16 flex flex-col items-center gap-6"
        >
          {showPrompt && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm text-muted-zinc/60 font-mono flex items-center gap-2"
            >
              <span className="w-2 h-2 bg-blood-red rounded-full animate-pulse" />
              [ click to enter ]
            </motion.p>
          )}

          <motion.button
            onClick={toggleAudio}
            className="group relative px-10 py-5 bg-transparent border-2 border-blood-red overflow-hidden"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              className="absolute inset-0 bg-blood-red"
              initial={{ x: "-100%" }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
            <span className="relative z-10 flex items-center gap-4 text-stark-white font-bold tracking-[0.2em] uppercase group-hover:text-void-black transition-colors">
              <span className={`w-2.5 h-2.5 rounded-full ${isPlaying ? "bg-void-black animate-pulse" : "bg-stark-white"}`} />
              {isPlaying ? "Now Playing" : "Enter The Void"}
            </span>
          </motion.button>

          {isPlaying && (
            <motion.button
              onClick={toggleMute}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-muted-zinc hover:text-blood-red transition-colors"
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </motion.button>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-muted-zinc/50"
          >
            <span className="text-xs font-mono tracking-widest">SCROLL</span>
            <ChevronDown size={16} />
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute top-1/2 left-8 hidden lg:block"
          animate={{ rotate: -90 }}
        >
          <span className="text-xs font-mono text-muted-zinc/30 tracking-[0.5em]">VERSE 1</span>
        </motion.div>
        <motion.div
          className="absolute top-1/2 right-8 hidden lg:block"
          animate={{ rotate: 90 }}
        >
          <span className="text-xs font-mono text-muted-zinc/30 tracking-[0.5em]">CHORUS</span>
        </motion.div>
      </div>
    </div>
  );
}