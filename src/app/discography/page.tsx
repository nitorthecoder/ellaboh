"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Clock, Music2 } from "lucide-react";

interface Track {
  id: string;
  title: string;
  bpm: number;
  duration: string;
  credits: string[];
  lyrics: string;
  year: number;
  era: string;
}

const tracks: Track[] = [
  {
    id: "milk-honey",
    title: "Milk & Honey",
    bpm: 92,
    duration: "3:42",
    credits: ["Produced by Stint", "Vocals: Ella Boh"],
    lyrics: "honey drip from fingertips\nsilver tongue, cold grip\nmilk white dreams in black\nwe're falling apart",
    year: 2024,
    era: "Milk & Honey",
  },
  {
    id: "neon-ghost",
    title: "Neon Ghost",
    bpm: 128,
    duration: "3:18",
    credits: ["Co-wrote: Ellise", "Production: Ella Boh"],
    lyrics: "i'm just a neon ghost\nflickering in your signal\nyou can't see me\nbut you feel me",
    year: 2024,
    era: "Milk & Honey",
  },
  {
    id: "butterfly-effect",
    title: "Butterfly Effect",
    bpm: 140,
    duration: "2:56",
    credits: ["Produced by: Ella Boh", "Mixed by: AR"],
    lyrics: "one wing changes everything\nchaos in the flutter\nthe universe expands\nfrom a single touch",
    year: 2025,
    era: "Midnight Flutter",
  },
  {
    id: "blur",
    title: "BLURRY",
    bpm: 85,
    duration: "4:12",
    credits: ["Vocals: Ella Boh", "Background: Selena Gomez (demo)"],
    lyrics: "everything is blurry now\ni can't tell the difference\nbetween the dream and waking\nhelp me find the edges",
    year: 2026,
    era: "BLURRY",
  },
  {
    id: "out-of-order",
    title: "out of order",
    bpm: 110,
    duration: "3:33",
    credits: ["Produced with: Ari Abdul", "Written: Ella Boh, Ari"],
    lyrics: "our love is out of order\nsystem crashing down\ni'm losing all my memory\nof who we were",
    year: 2025,
    era: "Midnight Flutter",
  },
  {
    id: "insomniac",
    title: "iNSOMNiAC",
    bpm: 150,
    duration: "2:48",
    credits: ["Written & Produced: Ella Boh"],
    lyrics: "3am and i can't sleep\nthoughts racing through my brain\nthe ceiling's full of faces\nthat whisper all my mistakes",
    year: 2026,
    era: "BLURRY",
  },
];

interface TrackModalProps {
  track: Track | null;
  isOpen: boolean;
  onClose: () => void;
}

function TrackModal({ track, isOpen, onClose }: TrackModalProps) {
  if (!track) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void-black/90 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-2xl bg-deep-grey border-2 border-muted-zinc p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-muted-zinc hover:text-blood-red transition-colors"
            >
              <X size={24} />
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-blood-red/20 flex items-center justify-center">
                <Music2 className="text-blood-red" size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold uppercase tracking-wider">{track.title}</h3>
                <p className="text-muted-zinc text-sm font-mono">{track.era} • {track.year}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6 font-mono text-sm">
              <div className="bg-void-black p-4">
                <span className="text-muted-zinc block mb-1">BPM</span>
                <span className="text-blood-red text-lg">{track.bpm}</span>
              </div>
              <div className="bg-void-black p-4">
                <span className="text-muted-zinc block mb-1">DURATION</span>
                <span className="text-blood-red text-lg">{track.duration}</span>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-sm text-muted-zinc uppercase tracking-wider mb-2">Credits</h4>
              <ul className="space-y-1">
                {track.credits.map((credit, i) => (
                  <li key={i} className="font-mono text-sm">{credit}</li>
                ))}
              </ul>
            </div>

            <div className="mb-6">
              <h4 className="text-sm text-muted-zinc uppercase tracking-wider mb-2">Lyrics</h4>
              <p className="font-mono text-sm leading-relaxed whitespace-pre-line text-stark-white/80">
                {track.lyrics}
              </p>
            </div>

            <button className="w-full py-4 bg-blood-red text-stark-white font-bold uppercase tracking-wider hover:bg-crimson transition-colors flex items-center justify-center gap-2">
              <Play size={20} />
              Play Track
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Discography() {
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);

  const eras = ["All", "Milk & Honey", "Midnight Flutter", "BLURRY"];

  return (
    <div className="min-h-screen py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter glitch-text" data-text="MILK & HONEY">
            MILK & HONEY
          </h1>
          <p className="text-muted-zinc mt-4 tracking-widest font-mono">THE DISCOGRAPHY</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tracks.map((track, index) => (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedTrack(track)}
              className="brutalist-card cursor-pointer p-6 group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-muted-zinc">{track.year}</span>
                <span className="text-xs font-mono text-blood-red uppercase">{track.era}</span>
              </div>
              
              <h3 className="text-2xl font-bold uppercase mb-2 group-hover:text-blood-red transition-colors">
                {track.title}
              </h3>
              
              <div className="flex items-center gap-4 text-sm font-mono text-muted-zinc">
                <span className="flex items-center gap-1">
                  <Clock size={14} />
                  {track.duration}
                </span>
                <span>{track.bpm} BPM</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {track.credits.slice(0, 2).map((credit, i) => (
                  <span key={i} className="text-xs font-mono text-muted-zinc/60 border border-muted-zinc/30 px-2 py-1">
                    {credit}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <TrackModal
          track={selectedTrack}
          isOpen={!!selectedTrack}
          onClose={() => setSelectedTrack(null)}
        />
      </div>
    </div>
  );
}