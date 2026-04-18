"use client";

import { motion } from "framer-motion";
import { Mic2, Music, Headphones } from "lucide-react";

interface ProductionCredit {
  id: string;
  artist: string;
  track: string;
  role: string;
  year: number;
  description: string;
  connection: string;
}

const credits: ProductionCredit[] = [
  {
    id: "ari-abdul-1",
    artist: "Ari Abdul",
    track: "out of order",
    role: "Co-Producer",
    year: 2025,
    description: "Collaborative production. The bed vocal was recorded in a single take at 3AM.",
    connection: "close-collaboration",
  },
  {
    id: "ellise-1",
    artist: "Ellise",
    track: "neon ghost",
    role: "Co-Writer / Producer",
    year: 2024,
    description: "Wrote and produced the synth arrangement. Created the ghostly background vocals.",
    connection: "co-write",
  },
  {
    id: "selena-gomez",
    artist: "Selena Gomez",
    track: "BLURRY (Demo)",
    role: "Background Vocals (Unreleased)",
    year: 2026,
    description: "Contributed background vocals to an early demo version that never released.",
    connection: "feature",
  },
  {
    id: "stint-1",
    artist: "Stint",
    track: "sugar & spice",
    role: "Producer",
    year: 2024,
    description: "Produced the track. The drum loop was sampled from a vintage drum machine.",
    connection: "primary-collaboration",
  },
  {
    id: "stint-2",
    artist: "Stint",
    track: "Milk & Honey",
    role: "Producer",
    year: 2024,
    description: "First major production credit. Established the signature sound.",
    connection: "primary-collaboration",
  },
  {
    id: "various",
    artist: "Various",
    track: "Soundtracks",
    role: "Songwriter",
    year: 2024,
    description: "Contributed songs to indie film soundtracks.",
    connection: "expansion",
  },
];

const connections = [
  { from: "ella-boh", to: "ari-abdul", label: "co-producer" },
  { from: "ella-boh", to: "ellise", label: "co-writer" },
  { from: "ella-boh", to: "selena-gomez", label: "feature" },
  { from: "ella-boh", to: "stint", label: "primary-collaboration" },
];

export default function Production() {
  return (
    <div className="min-h-screen py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter glitch-text" data-text="THE ARI ARCHIVES">
            THE ARI ARCHIVES
          </h1>
          <p className="text-muted-zinc mt-4 tracking-widest font-mono">PRODUCTION CREDITS</p>
        </motion.div>

        <div className="relative mb-16">
          <svg className="w-full h-[400px]" viewBox="0 0 800 400">
            <defs>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="7"
                refX="9"
                refY="3.5"
                orient="auto"
              >
                <polygon points="0 0, 10 3.5, 0 7" fill="#8A0303" />
              </marker>
            </defs>
            
            <line x1="400" y1="200" x2="150" y2="100" stroke="#8A0303" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrowhead)" />
            <line x1="400" y1="200" x2="650" y2="100" stroke="#8A0303" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrowhead)" />
            <line x1="400" y1="200" x2="650" y2="300" stroke="#8A0303" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrowhead)" />
            <line x1="400" y1="200" x2="150" y2="300" stroke="#8A0303" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrowhead)" />
            <line x1="400" y1="200" x2="400" y2="350" stroke="#8A0303" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrowhead)" />

            <circle cx="400" cy="200" r="40" fill="#8A0303" className="cursor-pointer hover:fill-crimson transition-colors">
              <title>Ella Boh</title>
            </circle>
            <text x="400" y="205" textAnchor="middle" fill="#FAF9F6" fontSize="12" fontWeight="bold">ELLA</text>

            <circle cx="150" cy="100" r="30" fill="#0A0A0A" stroke="#8A0303" strokeWidth="2" className="cursor-pointer hover:fill-blood-red/30 transition-colors">
              <title>Ari Abdul</title>
            </circle>
            <text x="150" y="105" textAnchor="middle" fill="#FAF9F6" fontSize="10">Ari Abdul</text>

            <circle cx="650" cy="100" r="30" fill="#0A0A0A" stroke="#8A0303" strokeWidth="2" className="cursor-pointer hover:fill-blood-red/30 transition-colors">
              <title>Ellise</title>
            </circle>
            <text x="650" y="105" textAnchor="middle" fill="#FAF9F6" fontSize="10">Ellise</text>

            <circle cx="650" cy="300" r="30" fill="#0A0A0A" stroke="#8A0303" strokeWidth="2" className="cursor-pointer hover:fill-blood-red/30 transition-colors">
              <title>Selena Gomez</title>
            </circle>
            <text x="650" y="305" textAnchor="middle" fill="#FAF9F6" fontSize="10">Selena G.</text>

            <circle cx="150" cy="300" r="30" fill="#0A0A0A" stroke="#8A0303" strokeWidth="2" className="cursor-pointer hover:fill-blood-red/30 transition-colors">
              <title>Stint</title>
            </circle>
            <text x="150" y="305" textAnchor="middle" fill="#FAF9F6" fontSize="10">Stint</text>

            <circle cx="400" cy="350" r="30" fill="#0A0A0A" stroke="#8A0303" strokeWidth="2" className="cursor-pointer hover:fill-blood-red/30 transition-colors">
              <title>Various</title>
            </circle>
            <text x="400" y="355" textAnchor="middle" fill="#FAF9F6" fontSize="10">Various</text>
          </svg>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {credits.map((credit, index) => (
            <motion.div
              key={credit.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="brutalist-card p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-muted-zinc">{credit.year}</span>
                <span className="text-xs font-mono text-blood-red uppercase">{credit.connection.replace("-", " ")}</span>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blood-red/20 flex items-center justify-center">
                  <Mic2 className="text-blood-red" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{credit.artist}</h3>
                  <p className="text-sm text-muted-zinc font-mono">{credit.role}</p>
                </div>
              </div>

              <h4 className="text-lg text-blood-red mb-2">{credit.track}</h4>
              <p className="text-sm text-muted-zinc leading-relaxed">{credit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}