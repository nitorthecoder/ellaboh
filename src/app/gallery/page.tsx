"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Palette, Grid, List, ZoomIn, Sparkles, Eye } from "lucide-react";

interface Pin {
  id: string;
  title: string;
  source: string;
  aspectRatio: number;
  colors: string[];
  lore: string;
  category: string;
}

const pins: Pin[] = [
  { id: "1", title: "Void Aesthetic", source: "pinterest.com", aspectRatio: 0.75, colors: ["#050505", "#8A0303", "#71717A"], lore: "The color palette that started it all. Obsidian meets blood.", category: "moodboard" },
  { id: "2", title: "Butterfly Dreams", source: "pinterest.com", aspectRatio: 1.0, colors: ["#0A0A0A", "#DC2626", "#FAF9F6"], lore: "Early concept art for the butterfly effect. First sketches from 2024.", category: "concept" },
  { id: "3", title: "Neon Ghost", source: "pinterest.com", aspectRatio: 0.8, colors: ["#050505", "#8A0303", "#FAF9F6"], lore: "Visual reference for the neon ghost era. Synth-wave influences.", category: "moodboard" },
  { id: "4", title: "Milk & Honey", source: "pinterest.com", aspectRatio: 1.2, colors: ["#FAF9F6", "#8A0303", "#71717A"], lore: "The original moodboard. First photoshoot direction.", category: "photoshoot" },
  { id: "5", title: "Insomniac Nights", source: "pinterest.com", aspectRatio: 0.66, colors: ["#020202", "#FF1F1F", "#71717A"], lore: "Insomniac mode inspiration. 3AM sessions.", category: "moodboard" },
  { id: "6", title: "Darkroom", source: "pinterest.com", aspectRatio: 1.5, colors: ["#050505", "#0A0A0A", "#8A0303"], lore: "Photography direction for BLURRY. High contrast, gritty.", category: "photography" },
  { id: "7", title: "Glass Wings", source: "pinterest.com", aspectRatio: 0.8, colors: ["#0A0A0A", "#FAF9F6", "#8A0303"], lore: "Glassmorphism in UI design. Transparency meets opacity.", category: "design" },
  { id: "8", title: "Terminal", source: "pinterest.com", aspectRatio: 1.0, colors: ["#050505", "#8A0303", "#71717A"], lore: "Cult terminal aesthetic. Code as art.", category: "design" },
  { id: "9", title: "Glitch Effect", source: "pinterest.com", aspectRatio: 1.33, colors: ["#050505", "#DC2626", "#FAF9F6"], lore: "Post-production glitch FX. Digital decay.", category: "effects" },
  { id: "10", title: "Obsidian", source: "pinterest.com", aspectRatio: 0.75, colors: ["#0A0A0A", "#050505", "#71717A"], lore: "Obsidian minimalism. Less is more.", category: "moodboard" },
  { id: "11", title: "Brutalist", source: "pinterest.com", aspectRatio: 1.0, colors: ["#050505", "#FAF9F6", "#8A0303"], lore: "Brutalist design principles. Raw, unfiltered.", category: "design" },
  { id: "12", title: "Film Grain", source: "pinterest.com", aspectRatio: 0.8, colors: ["#050505", "#71717A", "#0A0A0A"], lore: "Film grain texture overlays. Analog warmth.", category: "texture" },
];

function DarkroomModal({ pin, isOpen, onClose }: { pin: Pin | null; isOpen: boolean; onClose: () => void }) {
  if (!pin) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void-black/98 backdrop-blur-2xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, rotate: -2 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.8, opacity: 0, rotate: 2 }}
            transition={{ type: "spring", damping: 20 }}
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute -top-12 right-0 text-muted-zinc hover:text-blood-red transition-colors"
            >
              <X size={28} />
            </button>

            <div className="relative overflow-hidden bg-deep-grey border border-muted-zinc/20">
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-void-black/80 via-transparent to-transparent z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              />
              
              <div
                className="w-full bg-void-black flex items-center justify-center"
                style={{ aspectRatio: pin.aspectRatio }}
              >
                <motion.div
                  className="text-8xl font-bold text-blood-red/20"
                  animate={{ opacity: [0.1, 0.3, 0.1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  {pin.title.charAt(0)}
                </motion.div>
              </div>

              <div className="relative p-8 z-20">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <motion.h3
                      className="text-3xl font-bold uppercase tracking-wider mb-2"
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                    >
                      {pin.title}
                    </motion.h3>
                    <motion.span
                      className="text-xs font-mono text-blood-red uppercase tracking-wider"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      {pin.category}
                    </motion.span>
                  </div>
                  <motion.a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-mono text-muted-zinc hover:text-blood-red transition-colors"
                    whileHover={{ scale: 1.05 }}
                  >
                    <ExternalLink size={16} />
                    {pin.source}
                  </motion.a>
                </div>

                <motion.p
                  className="text-muted-zinc mb-8 max-w-xl"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {pin.lore}
                </motion.p>

                <motion.div
                  className="flex items-center gap-4"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <span className="flex items-center gap-2 text-sm font-mono text-muted-zinc">
                    <Palette size={16} />
                    Color Palette:
                  </span>
                  <div className="flex gap-3">
                    {pin.colors.map((color, i) => (
                      <motion.div
                        key={i}
                        className="relative group"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.4 + i * 0.1 }}
                      >
                        <div
                          className="w-12 h-12 border border-muted-zinc/30 cursor-pointer transition-transform group-hover:scale-110"
                          style={{ backgroundColor: color }}
                          title={color}
                        />
                        <motion.span
                          className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-mono text-muted-zinc opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          {color}
                        </motion.span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Gallery() {
  const [selectedPin, setSelectedPin] = useState<Pin | null>(null);
  const [viewMode, setViewMode] = useState<"masonry" | "grid">("masonry");
  const [filter, setFilter] = useState<string>("all");

  const categories = useMemo(() => {
    const cats = new Set(pins.map(p => p.category));
    return ["all", ...Array.from(cats)];
  }, []);

  const filteredPins = useMemo(() => {
    if (filter === "all") return pins;
    return pins.filter(p => p.category === filter);
  }, [filter]);

  return (
    <div className="min-h-screen py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            className="inline-block mb-4 relative"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Eye size={48} className="text-blood-red mx-auto" />
            <motion.div
              className="absolute -inset-4 bg-blood-red/20 blur-xl"
              animate={{ opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
          
          <h1 className="text-7xl md:text-9xl font-bold tracking-tighter relative inline-block">
            <span className="relative z-10 gradient-text">V I S I O N</span>
            <br />
            <span className="text-blood-red text-6xl md:text-8xl">V A U L T</span>
            
            <motion.div
              className="absolute -inset-4 bg-blood-red/10 blur-3xl"
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-sm font-mono text-muted-zinc tracking-[0.4em]"
          >
            PINTEREST ARCHIVE // {pins.length} PINS
          </motion.p>
        </motion.div>

        <motion.div
          className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all ${
                  filter === cat
                    ? "bg-blood-red text-stark-white"
                    : "bg-void-black border border-muted-zinc/30 text-muted-zinc hover:border-blood-red hover:text-blood-red"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              onClick={() => setViewMode("masonry")}
              className={`p-2 ${viewMode === "masonry" ? "text-blood-red" : "text-muted-zinc"}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Grid size={20} />
            </motion.button>
            <motion.button
              onClick={() => setViewMode("grid")}
              className={`p-2 ${viewMode === "grid" ? "text-blood-red" : "text-muted-zinc"}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <List size={20} />
            </motion.button>
          </div>
        </motion.div>

        {viewMode === "masonry" ? (
          <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {filteredPins.map((pin, index) => (
              <motion.div
                key={pin.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedPin(pin)}
                className="break-inside-avoid group cursor-pointer"
              >
                <div
                  className="relative bg-deep-grey border border-muted-zinc/10 overflow-hidden"
                  style={{ aspectRatio: pin.aspectRatio }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-void-black via-deep-grey to-void-black"
                    animate={{ opacity: [0.8, 0.6, 0.8] }}
                    transition={{ duration: 4, repeat: Infinity, delay: index * 0.2 }}
                  />
                  
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.span
                      className="text-6xl font-bold text-blood-red/10"
                      animate={{ opacity: [0.1, 0.2, 0.1], scale: [1, 1.1, 1] }}
                      transition={{ duration: 3, repeat: Infinity, delay: index * 0.3 }}
                    >
                      {pin.title.charAt(0)}
                    </motion.span>
                  </div>

                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-void-black via-void-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h4 className="text-sm font-bold uppercase tracking-wider mb-1">{pin.title}</h4>
                      <p className="text-xs font-mono text-muted-zinc">{pin.category}</p>
                    </div>
                  </motion.div>

                  <motion.div
                    className="absolute top-3 right-3 p-2 bg-void-black/50 opacity-0 group-hover:opacity-100 transition-opacity"
                    whileHover={{ scale: 1.1 }}
                  >
                    <ZoomIn size={16} className="text-blood-red" />
                  </motion.div>

                  <motion.div
                    className="absolute top-3 left-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <span className="text-xs font-mono text-muted-zinc/50 px-2 py-1 bg-void-black/50">
                      {index + 1}
                    </span>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredPins.map((pin, index) => (
              <motion.div
                key={pin.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedPin(pin)}
                className="group cursor-pointer"
              >
                <div
                  className="relative aspect-square bg-deep-grey border border-muted-zinc/10 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-void-black to-deep-grey" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-bold text-blood-red/20">{pin.title.charAt(0)}</span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-void-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <h4 className="text-sm font-bold uppercase">{pin.title}</h4>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.button
            className="px-8 py-4 border border-muted-zinc/30 text-muted-zinc font-bold uppercase tracking-wider hover:border-blood-red hover:text-blood-red transition-colors flex items-center gap-2 mx-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Sparkles size={18} />
            Load More Pins
          </motion.button>
        </motion.div>

        <DarkroomModal
          pin={selectedPin}
          isOpen={!!selectedPin}
          onClose={() => setSelectedPin(null)}
        />
      </div>
    </div>
  );
}