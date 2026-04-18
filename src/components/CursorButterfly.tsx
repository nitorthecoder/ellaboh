"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorButterfly() {
  const [isVisible, setIsVisible] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.5 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed pointer-events-none z-[9998]"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      <motion.svg
        width="40"
        height="40"
        viewBox="0 0 100 100"
        className="opacity-70"
        animate={{
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <defs>
          <linearGradient id="wingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8A0303" />
            <stop offset="100%" stopColor="#DC2626" />
          </linearGradient>
        </defs>
        
        <path
          d="M50 50 Q30 20 10 30 Q0 40 20 60 Q30 50 50 50"
          fill="url(#wingGradient)"
          opacity="0.8"
        >
          <animate
            attributeName="d"
            values="M50 50 Q30 20 10 30 Q0 40 20 60 Q30 50 50 50;M50 50 Q25 15 5 25 Q-5 35 15 55 Q25 45 50 50;M50 50 Q30 20 10 30 Q0 40 20 60 Q30 50 50 50"
            dur="0.5s"
            repeatCount="indefinite"
          />
        </path>
        
        <path
          d="M50 50 Q70 20 90 30 Q100 40 80 60 Q70 50 50 50"
          fill="url(#wingGradient)"
          opacity="0.8"
        >
          <animate
            attributeName="d"
            values="M50 50 Q70 20 90 30 Q100 40 80 60 Q70 50 50 50;M50 50 Q75 15 95 25 Q105 35 85 55 Q75 45 50 50;M50 50 Q70 20 90 30 Q100 40 80 60 Q70 50 50 50"
            dur="0.5s"
            repeatCount="indefinite"
          />
        </path>
        
        <ellipse
          cx="50"
          cy="50"
          rx="3"
          ry="8"
          fill="#FAF9F6"
        />
        
        <line
          x1="50"
          y1="58"
          x2="50"
          y2="75"
          stroke="#71717A"
          strokeWidth="1"
        />
        
        <line
          x1="48"
          y1="62"
          x2="45"
          y2="72"
          stroke="#71717A"
          strokeWidth="0.5"
        />
        
        <line
          x1="52"
          y1="62"
          x2="55"
          y2="72"
          stroke="#71717A"
          strokeWidth="0.5"
        />
      </motion.svg>
    </motion.div>
  );
}