"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Palette } from "lucide-react";

interface Pin {
  id: string;
  title: string;
  source: string;
  aspectRatio: number;
  colors: string[];
  lore: string;
}

const pins: Pin[] = [
  { id: "1", title: "Void Aesthetic", source: "pinterest.com", aspectRatio: 0.75, colors: ["#050505", "#8A0303", "#71717A"], lore: "The color palette that started it all" },
  { id: "2", title: "Butterfly Dreams", source: "pinterest.com", aspectRatio: 1.0, colors: ["#0A0A0A", "#DC2626", "#FAF9F6"], lore: "Early concept art for the butterfly effect" },
  { id: "3", title: "Neon Ghost", source: "pinterest.com", aspectRatio: 0.8, colors: ["#050505", "#8A0303", "#FAF9F6"], lore: "Visual reference for the neon ghost era" },
  { id: "4", title: "Milk & Honey", source: "pinterest.com", aspectRatio: 1.2, colors: ["#FAF9F6", "#8A0303", "#71717A"], lore: "The original moodboard" },
  { id: "5", title: "Insomniac Nights", source: "pinterest.com", aspectRatio: 0.66, colors: ["#020202", "#FF1F1F", "#71717A"], lore: "Insomniac mode inspiration" },
  { id: "6", title: "Darkroom", source: "pinterest.com", aspectRatio: 1.5, colors: ["#050505", "#0A0A0A", "#8A0303"], lore: "Photography direction for BLURRY" },
  { id: "7", title: "Glass Wings", source: "pinterest.com", aspectRatio: 0.8, colors: ["#0A0A0A", "#FAF9F6", "#8A0303"], lore: "Glassmorphism in UI design" },
  { id: "8", title: "Terminal", source: "pinterest.com", aspectRatio: 1.0, colors: ["#050505", "#8A0303", "#71717A"], lore: "Cult terminal aesthetic" },
  { id: "9", title: "Glitch Effect", source: "pinterest.com", aspectRatio: 1.33, colors: ["#050505", "#DC2626", "#FAF9F6"], lore: "Post-production glitch FX" },
  { id: "10", title: "Obsidian", source: "pinterest.com", aspectRatio: 0.75, colors: ["#0A0A0A", "#050505", "#71717A"], lore: "Obsidian minimalism" },
  { id: "11", title: "Brutalist", source: "pinterest.com", aspectRatio: 1.0, colors: ["#050505", "#FAF9F6", "#8A0303"], lore: "Brutalist design principles" },
  { id: "12", title: "Film Grain", source: "pinterest.com", aspectRatio: 0.8, colors: ["#050505", "#71717A", "#0A0A0A"], lore: "Film grain texture overlays" },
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void-black/95"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute -top-12 right-0 text-muted-zinc hover:text-blood-red transition-colors"
            >
              <X size={24} />
            </button>

            <div className="bg-deep-grey border-2 border-muted-zinc p-8">
              <div
                className="w-full aspect-video bg-void-black mb-6 flex items-center justify-center"
                style={{ aspectRatio: pin.aspectRatio }}
              >
                <span className="text-muted-zinc font-mono">[IMAGE]</span>
              </div>

              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold uppercase">{pin.title}</h3>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-mono text-blood-red hover:text-crimson transition-colors"
                >
                  <ExternalLink size={14} />
                  {pin.source}
                </a>
              </div>

              <p className="text-muted-zinc mb-6">{pin.lore}</p>

              <div className="flex items-center gap-4">
                <span className="flex items-center gap-2 text-sm font-mono text-muted-zinc">
                  <Palette size={14} />
                  Color Palette:
                </span>
                <div className="flex gap-2">
                  {pin.colors.map((color, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 border border-muted-zinc/30"
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                </div>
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

  return (
    <div className="min-h-screen py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter glitch-text" data-text="THE VISION VAULT">
            THE VISION VAULT
          </h1>
          <p className="text-muted-zinc mt-4 tracking-widest font-mono">PINTEREST ARCHIVE</p>
        </motion.div>

        <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {pins.map((pin, index) => (
            <motion.div
              key={pin.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedPin(pin)}
              className="break-inside-avoid group cursor-pointer"
            >
              <div
                className="relative bg-deep-grey border border-muted-zinc/20 overflow-hidden"
                style={{ aspectRatio: pin.aspectRatio }}
              >
                <div className="absolute inset-0 bg-void-black group-hover:opacity-0 transition-opacity duration-500" />
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-muted-zinc/30 font-mono text-sm">[PIN]</span>
                </div>

                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute inset-0 bg-blood-red/10 animate-pulse" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-void-black to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h4 className="text-sm font-bold">{pin.title}</h4>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <button className="px-8 py-4 border border-muted-zinc/30 text-muted-zinc font-bold uppercase tracking-wider hover:border-blood-red hover:text-blood-red transition-colors">
            Load More Pins
          </button>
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