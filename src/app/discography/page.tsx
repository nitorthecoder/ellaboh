"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Clock, Music2, Disc, Calendar, Mic2 } from "lucide-react";

interface Track {
  id: string;
  title: string;
  bpm: number;
  duration: string;
  credits: string[];
  lyrics: string;
  year: number;
  era: string;
  color: string;
}

const tracks: Track[] = [
  {
    id: "milk-honey",
    title: "Milk & Honey",
    bpm: 92,
    duration: "3:42",
    credits: ["Produced by Stint", "Vocals: Ella Boh", "Mix: AR"],
    lyrics: "honey drip from fingertips\nsilver tongue, cold grip\nmilk white dreams in black\nwe're falling apart",
    year: 2024,
    era: "Milk & Honey",
    color: "#FAF9F6",
  },
  {
    id: "neon-ghost",
    title: "Neon Ghost",
    bpm: 128,
    duration: "3:18",
    credits: ["Co-wrote: Ellise", "Production: Ella Boh", "Synth: vintage analog"],
    lyrics: "i'm just a neon ghost\nflickering in your signal\nyou can't see me\nbut you feel me",
    year: 2024,
    era: "Milk & Honey",
    color: "#DC2626",
  },
  {
    id: "butterfly-effect",
    title: "Butterfly Effect",
    bpm: 140,
    duration: "2:56",
    credits: ["Produced by: Ella Boh", "Mixed by: AR", "Master: @"],
    lyrics: "one wing changes everything\nchaos in the flutter\nthe universe expands\nfrom a single touch",
    year: 2025,
    era: "Midnight Flutter",
    color: "#8A0303",
  },
  {
    id: "blur",
    title: "BLURRY",
    bpm: 85,
    duration: "4:12",
    credits: ["Vocals: Ella Boh", "Background: Selena Gomez (demo)", "Written: EB"],
    lyrics: "everything is blurry now\ni can't tell the difference\nbetween the dream and waking\nhelp me find the edges",
    year: 2026,
    era: "BLURRY",
    color: "#71717A",
  },
  {
    id: "out-of-order",
    title: "out of order",
    bpm: 110,
    duration: "3:33",
    credits: ["Produced with: Ari Abdul", "Written: Ella Boh, Ari", "Vocals: raw take"],
    lyrics: "our love is out of order\nsystem crashing down\ni'm losing all my memory\nof who we were",
    year: 2025,
    era: "Midnight Flutter",
    color: "#DC2626",
  },
  {
    id: "insomniac",
    title: "iNSOMNiAC",
    bpm: 150,
    duration: "2:48",
    credits: ["Written & Produced: Ella Boh", "Recorded: 3AM session", "FX: granular"],
    lyrics: "3am and i can't sleep\nthoughts racing through my brain\nthe ceiling's full of faces\nthat whisper all my mistakes",
    year: 2026,
    era: "BLURRY",
    color: "#FF1F1F",
  },
];

function TrackModal({ track, isOpen, onClose }: { track: Track | null; isOpen: boolean; onClose: () => void }) {
  if (!track) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void-black/95 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="relative w-full max-w-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-deep-grey via-obsidian to-void-black" />
            <div className="absolute inset-0 bg-gradient-to-t from-blood-red/10 to-transparent" />
            
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 text-muted-zinc hover:text-blood-red transition-colors"
            >
              <X size={24} />
            </button>

            <div className="relative p-8">
              <motion.div
                className="flex items-center gap-6 mb-8"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <motion.div
                  className="relative w-24 h-24 flex items-center justify-center"
                  style={{ backgroundColor: track.color + "10", borderColor: track.color }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Disc
                    className="text-blood-red"
                    size={48}
                    style={{ color: track.color }}
                  />
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ borderColor: track.color }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  />
                </motion.div>
                
                <div>
                  <motion.h3
                    className="text-4xl font-bold uppercase tracking-wider mb-2"
                    style={{ color: track.color }}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    {track.title}
                  </motion.h3>
                  <div className="flex items-center gap-4 text-sm font-mono text-muted-zinc">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {track.year}
                    </span>
                    <span className="px-2 py-0.5 border border-blood-red/30 text-blood-red">
                      {track.era}
                    </span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="grid grid-cols-2 gap-4 mb-8"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <div className="bg-void-black/50 p-4 border border-muted-zinc/10">
                  <span className="text-xs text-muted-zinc uppercase tracking-wider block mb-1">BPM</span>
                  <span className="text-2xl font-bold text-blood-red">{track.bpm}</span>
                </div>
                <div className="bg-void-black/50 p-4 border border-muted-zinc/10">
                  <span className="text-xs text-muted-zinc uppercase tracking-wider block mb-1">Duration</span>
                  <span className="text-2xl font-bold text-blood-red">{track.duration}</span>
                </div>
              </motion.div>

              <motion.div
                className="mb-8"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <h4 className="text-sm text-muted-zinc uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Mic2 size={14} />
                  Credits
                </h4>
                <div className="flex flex-wrap gap-2">
                  {track.credits.map((credit, i) => (
                    <span
                      key={i}
                      className="text-sm font-mono text-stark-white/70 bg-muted-zinc/10 px-3 py-1"
                    >
                      {credit}
                    </span>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <h4 className="text-sm text-muted-zinc uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Music2 size={14} />
                  Lyrics
                </h4>
                <p className="font-mono text-sm leading-relaxed text-stark-white/80 whitespace-pre-line bg-void-black/30 p-4 border-l-2 border-blood-red/30">
                  {track.lyrics}
                </p>
              </motion.div>

              <motion.button
                className="w-full mt-8 py-4 flex items-center justify-center gap-3 bg-blood-red text-stark-white font-bold uppercase tracking-wider hover:bg-crimson transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Play size={20} />
                Play Track
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Discography() {
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);

  return (
    <div className="min-h-screen py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <motion.div
            className="inline-block mb-4"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Disc size={48} className="text-blood-red mx-auto" />
          </motion.div>
          
          <h1 className="text-7xl md:text-9xl font-bold tracking-tighter relative inline-block">
            <span className="relative z-10 gradient-text">MILK</span>
            <span className="text-blood-red">&</span>
            <span className="relative z-10 gradient-text ml-2">HONEY</span>
            
            <motion.div
              className="absolute -inset-4 bg-blood-red/10 blur-3xl"
              animate={{ opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-sm font-mono text-muted-zinc tracking-[0.4em]"
          >
            THE DISCOGRAPHY // 2024 — 2026
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tracks.map((track, index) => (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedTrack(track)}
              className="brutalist-card cursor-pointer group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-deep-grey/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative p-6">
                <div className="flex items-center justify-between mb-4">
                  <motion.span
                    className="text-xs font-mono text-muted-zinc"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 3, repeat: Infinity, delay: index * 0.2 }}
                  >
                    {track.year}
                  </motion.span>
                  <motion.span
                    className="text-xs font-mono uppercase tracking-wider px-2 py-1 border"
                    style={{ borderColor: track.color, color: track.color }}
                    whileHover={{ scale: 1.1 }}
                  >
                    {track.era}
                  </motion.span>
                </div>

                <motion.h3
                  className="text-2xl font-bold uppercase mb-3 tracking-wider"
                  whileHover={{ x: 5 }}
                >
                  {track.title}
                </motion.h3>

                <div className="flex items-center gap-6 text-sm font-mono text-muted-zinc">
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {track.duration}
                  </span>
                  <span className="text-blood-red">{track.bpm} BPM</span>
                </div>

                <div className="mt-4 pt-4 border-t border-muted-zinc/10">
                  <div className="flex flex-wrap gap-1">
                    {track.credits.slice(0, 2).map((credit, i) => (
                      <span
                        key={i}
                        className="text-xs font-mono text-muted-zinc/60"
                      >
                        {credit}
                      </span>
                    ))}
                  </div>
                </div>

                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blood-red to-transparent"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.5 }}
                />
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