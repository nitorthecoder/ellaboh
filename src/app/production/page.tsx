"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Mic2, Link2, Music, Headphones, Sparkles } from "lucide-react";

interface Node {
  id: string;
  label: string;
  role: string;
  x: number;
  y: number;
  connections: string[];
  color: string;
  glow: string;
}

const nodes: Node[] = [
  { id: "ella", label: "ELLA BOH", role: "Producer / Artist", x: 400, y: 200, connections: ["ari", "ellise", "stint", "selena"], color: "#8A0303", glow: "#DC2626" },
  { id: "ari", label: "Ari Abdul", role: "Co-Producer", x: 150, y: 80, connections: ["ella"], color: "#FAF9F6", glow: "#8A0303" },
  { id: "ellise", label: "Ellise", role: "Co-Writer", x: 650, y: 80, connections: ["ella"], color: "#FAF9F6", glow: "#8A0303" },
  { id: "stint", label: "Stint", role: "Producer", x: 150, y: 350, connections: ["ella"], color: "#FAF9F6", glow: "#8A0303" },
  { id: "selena", label: "Selena Gomez", role: "Feature", x: 650, y: 350, connections: ["ella"], color: "#FAF9F6", glow: "#8A0303" },
];

interface Connection {
  from: string;
  to: string;
}

const connections: Connection[] = [
  { from: "ella", to: "ari" },
  { from: "ella", to: "ellise" },
  { from: "ella", to: "stint" },
  { from: "ella", to: "selena" },
];

interface ProductionCredit {
  id: string;
  artist: string;
  track: string;
  role: string;
  year: number;
  description: string;
}

const credits: ProductionCredit[] = [
  { id: "ari-1", artist: "Ari Abdul", track: "out of order", role: "Co-Producer", year: 2025, description: "The bed vocal recorded in a single take at 3AM. Raw emotion, no edits." },
  { id: "ellise-1", artist: "Ellise", track: "neon ghost", role: "Co-Writer / Producer", year: 2024, description: "Synth arrangement and ghostly background vocals. Created in a single session." },
  { id: "selena-1", artist: "Selena Gomez", track: "BLURRY (Demo)", role: "Background Vocals", year: 2026, description: "Early demo version, unreleased. The chemistry was immediate." },
  { id: "stint-1", artist: "Stint", track: "sugar & spice", role: "Producer", year: 2024, description: "The drum loop sampled from a vintage Roland TR-909. Classic analog warmth." },
  { id: "stint-2", artist: "Stint", track: "Milk & Honey", role: "Producer", year: 2024, description: "First major production credit. Established the signature sound that defined an era." },
  { id: "various-1", artist: "Various", track: "Soundtracks", role: "Songwriter", year: 2024, description: "Contributed songs to indie film soundtracks. Exploring new narrative mediums." },
];

function NetworkGraph() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const rect = svgRef.current?.getBoundingClientRect();
      if (rect) {
        setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }
    };
    svgRef.current?.addEventListener("mousemove", handleMouseMove);
    return () => svgRef.current?.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <motion.div
      className="relative w-full h-[500px] bg-void-black/50 border border-muted-zinc/10 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <svg ref={svgRef} className="w-full h-full">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8A0303" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#8A0303" stopOpacity="1" />
            <stop offset="100%" stopColor="#8A0303" stopOpacity="0.3" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {connections.map((conn, i) => {
          const from = nodes.find(n => n.id === conn.from)!;
          const to = nodes.find(n => n.id === conn.to)!;
          return (
            <motion.line
              key={i}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke="url(#lineGradient)"
              strokeWidth="2"
              strokeDasharray="5,10"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: i * 0.2 }}
              filter="url(#glow)"
            />
          );
        })}

        {nodes.map((node) => (
          <g key={node.id}>
            <motion.circle
              cx={node.x}
              cy={node.y}
              r="45"
              fill="#0A0A0A"
              stroke={node.color}
              strokeWidth="2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 15, stiffness: 200, delay: 0.3 }}
              whileHover={{ scale: 1.1 }}
              style={{ cursor: "pointer" }}
            />
            <motion.text
              x={node.x}
              y={node.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#FAF9F6"
              fontSize="12"
              fontWeight="bold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {node.label}
            </motion.text>
            <motion.text
              x={node.x}
              y={node.y + 15}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#71717A"
              fontSize="9"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {node.role}
            </motion.text>

            <motion.circle
              cx={node.x}
              cy={node.y}
              r="55"
              fill="none"
              stroke={node.glow}
              strokeWidth="1"
              opacity="0.3"
              animate={{
                r: [50, 60, 50],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{ duration: 3, repeat: Infinity, delay: node.x * 0.01 }}
            />
          </g>
        ))}
      </svg>

      <motion.div
        className="absolute top-4 left-4 text-xs font-mono text-muted-zinc/50"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        NETWORK_MODE: ACTIVE
      </motion.div>
    </motion.div>
  );
}

export default function Production() {
  return (
    <div className="min-h-screen py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <motion.div
            className="inline-block mb-4"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Mic2 size={48} className="text-blood-red mx-auto" />
          </motion.div>
          
          <h1 className="text-7xl md:text-9xl font-bold tracking-tighter relative inline-block">
            <span className="relative z-10 gradient-text">A R I</span>
            <span className="text-blood-red ml-2">A R C H I V E S</span>
            
            <motion.div
              className="absolute -inset-4 bg-blood-red/10 blur-3xl"
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-sm font-mono text-muted-zinc tracking-[0.4em]"
          >
            PRODUCTION CREDITS // THE NETWORK
          </motion.p>
        </motion.div>

        <div className="mb-16">
          <NetworkGraph />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {credits.map((credit, index) => (
            <motion.div
              key={credit.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="brutalist-card p-6 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <motion.div
                    className="w-12 h-12 flex items-center justify-center bg-blood-red/10 border border-blood-red/30"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Music className="text-blood-red" size={20} />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-bold uppercase tracking-wider">{credit.artist}</h3>
                    <p className="text-sm font-mono text-muted-zinc">{credit.role}</p>
                  </div>
                </div>
                <motion.span
                  className="text-xs font-mono text-blood-red px-2 py-1 border border-blood-red/30"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                >
                  {credit.year}
                </motion.span>
              </div>

              <div className="mb-4">
                <h4 className="text-lg text-blood-red font-bold mb-2">{credit.track}</h4>
                <p className="text-sm text-muted-zinc leading-relaxed">{credit.description}</p>
              </div>

              <motion.div
                className="flex items-center gap-2 text-xs font-mono text-muted-zinc/50"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                <Link2 size={12} />
                <span>CONNECTION_ESTABLISHED</span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}