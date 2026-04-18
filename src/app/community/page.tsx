"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Send, Heart, Image as ImageIcon, Users, Sparkles, Zap } from "lucide-react";

interface Confession {
  id: string;
  text: string;
  timestamp: string;
  likes: number;
  glow: string;
}

interface FanArt {
  id: string;
  title: string;
  artist: string;
}

const initialConfessions: Confession[] = [
  { id: "1", text: "i think about her music every time it rains. the blur becomes real.", timestamp: "2:34 AM", likes: 42, glow: "#8A0303" },
  { id: "2", text: "she saved me during my darkest month. thank you, Ella. the butterflies are real.", timestamp: "1:12 AM", likes: 128, glow: "#DC2626" },
  { id: "3", text: "the butterfly effect isn't just a song, it's a lifestyle. one flutter changes everything.", timestamp: "3:45 AM", likes: 67, glow: "#FAF9F6" },
  { id: "4", text: "i don't know how to explain it but her music feels like coming home to a place that doesn't exist.", timestamp: "4:20 AM", likes: 89, glow: "#71717A" },
];

const initialFanArt: FanArt[] = [
  { id: "1", title: "Neon Dreams", artist: "@butterfly_kween" },
  { id: "2", title: "Milk & Honey", artist: "@void_aesthetic" },
  { id: "3", title: "BLURRY Era", artist: "@echo_collective" },
  { id: "4", title: "Butterfly Effect", artist: "@glitch_queen" },
  { id: "5", title: "Insomniac", artist: "@midnight_visions" },
  { id: "6", title: "Glass Wings", artist: "@ethereal_art" },
];

function ConfessionCard({ confession }: { confession: Confession }) {
  return (
    <motion.div
      className="relative p-4 border-l-2"
      style={{ borderColor: confession.glow }}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ x: 5 }}
    >
      <motion.div
        className="absolute -inset-2 rounded-lg opacity-0"
        style={{ backgroundColor: confession.glow + "10" }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
      
      <p className="text-sm mb-3 relative z-10">{confession.text}</p>
      
      <div className="flex items-center justify-between text-xs font-mono text-muted-zinc">
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-blood-red animate-pulse" />
          {confession.timestamp}
        </span>
        <span className="flex items-center gap-1">
          <Heart size={12} className="text-blood-red" />
          {confession.likes}
        </span>
      </div>
    </motion.div>
  );
}

function FanArtCard({ art, index }: { art: FanArt; index: number }) {
  const colors = ["#8A0303", "#DC2626", "#FAF9F6", "#71717A", "#8A0303", "#DC2626"];
  
  return (
    <motion.div
      className="relative aspect-square bg-deep-grey border border-muted-zinc/10 overflow-hidden group cursor-pointer"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
    >
      <div
        className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500"
        style={{ backgroundColor: colors[index % colors.length] }}
      />
      
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="text-4xl opacity-30 font-bold text-stark-white"
          style={{ fontFamily: "Syne, sans-serif" }}
          animate={{ opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 3, repeat: Infinity, delay: index * 0.2 }}
        >
          {art.title.charAt(0)}
        </motion.div>
      </div>
      
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h4 className="text-sm font-bold uppercase tracking-wider">{art.title}</h4>
          <p className="text-xs font-mono text-muted-zinc">{art.artist}</p>
        </div>
      </motion.div>
      
      <motion.div
        className="absolute top-2 right-2 w-2 h-2 rounded-full"
        style={{ backgroundColor: colors[index % colors.length] }}
        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
      />
    </motion.div>
  );
}

export default function Community() {
  const [confession, setConfession] = useState("");
  const [confessions, setConfessions] = useState<Confession[]>(initialConfessions);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfessionForm, setShowConfessionForm] = useState(false);
  
  const colors = ["#8A0303", "#DC2626", "#FAF9F6", "#71717A"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!confession.trim()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const newConfession: Confession = {
        id: Date.now().toString(),
        text: confession,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        likes: 0,
        glow: colors[Math.floor(Math.random() * colors.length)],
      };
      setConfessions([newConfession, ...confessions]);
      setConfession("");
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <div className="min-h-screen py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <motion.div
            className="relative inline-block mb-4"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Users size={48} className="text-blood-red mx-auto" />
            <motion.div
              className="absolute -inset-4 bg-blood-red/20 blur-xl"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
          
          <h1 className="text-7xl md:text-9xl font-bold tracking-tighter relative inline-block">
            <span className="relative z-10 gradient-text">B U T T E R F L Y</span>
            <br />
            <span className="text-blood-red text-6xl md:text-8xl">C U L T</span>
            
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
            JOIN THE MOVEMENT // {confessions.length.toLocaleString()} MEMBERS
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="brutalist-card p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold uppercase tracking-wider flex items-center gap-3">
                <MessageSquare size={20} className="text-blood-red" />
                Confessions
              </h2>
              <motion.button
                onClick={() => setShowConfessionForm(!showConfessionForm)}
                className="text-sm font-mono text-blood-red hover:text-crimson transition-colors flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Zap size={14} />
                {showConfessionForm ? "[close]" : "[add confession]"}
              </motion.button>
            </div>

            <AnimatePresence>
              {showConfessionForm && (
                <motion.form
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  onSubmit={handleSubmit}
                  className="mb-6"
                >
                  <textarea
                    value={confession}
                    onChange={(e) => setConfession(e.target.value)}
                    placeholder="Tell the cult your truth... (max 280 chars)"
                    className="w-full h-32 bg-void-black/50 border border-muted-zinc/20 p-4 font-mono text-sm text-stark-white resize-none focus:border-blood-red focus:outline-none"
                    maxLength={280}
                  />
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs font-mono text-muted-zinc">
                      {confession.length}/280
                    </span>
                    <motion.button
                      type="submit"
                      disabled={isSubmitting || !confession.trim()}
                      className="flex items-center gap-2 px-6 py-2 bg-blood-red text-stark-white text-sm font-bold uppercase tracking-wider hover:bg-crimson transition-colors disabled:opacity-50"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {isSubmitting ? (
                        <span className="animate-pulse flex items-center gap-2">
                          <Sparkles size={14} />
                          Sending...
                        </span>
                      ) : (
                        <>
                          <Send size={14} />
                          Submit
                        </>
                      )}
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
              {confessions.map((c, index) => (
                <ConfessionCard key={c.id} confession={c} />
              ))}
            </div>

            <motion.div
              className="mt-4 pt-4 border-t border-muted-zinc/10 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <span className="text-xs font-mono text-muted-zinc/50">
                Press ~ for terminal access
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="brutalist-card p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold uppercase tracking-wider flex items-center gap-3">
                <ImageIcon size={20} className="text-blood-red" />
                Fan Art Feed
              </h2>
              <motion.span
                className="text-xs font-mono text-muted-zinc flex items-center gap-2"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="w-2 h-2 bg-blood-red rounded-full animate-pulse" />
                [live]
              </motion.span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {initialFanArt.map((art, index) => (
                <FanArtCard key={art.id} art={art} index={index} />
              ))}
            </div>

            <motion.button
              className="w-full mt-6 py-3 border border-muted-zinc/30 text-muted-zinc text-sm font-mono hover:border-blood-red hover:text-blood-red transition-colors flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Sparkles size={14} />
              Load More
            </motion.button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <motion.a
            href="https://discord.gg/ellaboh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-12 py-6 bg-blood-red text-stark-white text-xl font-bold uppercase tracking-widest"
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(138, 3, 3, 0.5)" }}
            whileTap={{ scale: 0.98 }}
          >
            Join The Discord
          </motion.a>
          
          <motion.p
            className="mt-4 text-sm font-mono text-muted-zinc"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            The butterfly effect starts with you
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}