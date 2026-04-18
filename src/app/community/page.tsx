"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Send, Heart, Image as ImageIcon } from "lucide-react";

interface Confession {
  id: string;
  text: string;
  timestamp: string;
  likes: number;
}

interface FanArt {
  id: string;
  title: string;
  artist: string;
  imageUrl: string;
}

const initialConfessions: Confession[] = [
  { id: "1", text: "i think about her music every time it rains", timestamp: "2:34 AM", likes: 42 },
  { id: "2", text: "she saved me during my darkest month. thank you, Ella.", timestamp: "1:12 AM", likes: 128 },
  { id: "3", text: "the butterfly effect isn't just a song, it's a lifestyle", timestamp: "3:45 AM", likes: 67 },
];

const initialFanArt: FanArt[] = [
  { id: "1", title: "Neon Dreams", artist: "@butterfly_kween", imageUrl: "/placeholder-1.jpg" },
  { id: "2", title: "Milk & Honey", artist: "@void_aesthetic", imageUrl: "/placeholder-2.jpg" },
  { id: "3", title: "BLURRY Era", artist: "@echo_collective", imageUrl: "/placeholder-3.jpg" },
];

export default function Community() {
  const [confession, setConfession] = useState("");
  const [confessions, setConfessions] = useState<Confession[]>(initialConfessions);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfessionForm, setShowConfessionForm] = useState(false);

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
      };
      setConfessions([newConfession, ...confessions]);
      setConfession("");
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter glitch-text" data-text="THE BUTTERFLY CULT">
            THE BUTTERFLY CULT
          </h1>
          <p className="text-muted-zinc mt-4 tracking-widest font-mono">JOIN THE MOVEMENT</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="brutalist-card p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold uppercase tracking-wider flex items-center gap-2">
                <MessageSquare size={24} className="text-blood-red" />
                Confessions
              </h2>
              <button
                onClick={() => setShowConfessionForm(!showConfessionForm)}
                className="text-sm font-mono text-blood-red hover:text-crimson transition-colors"
              >
                {showConfessionForm ? "[close]" : "[add confession]"}
              </button>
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
                    placeholder="Tell the cult your truth..."
                    className="w-full h-32 bg-void-black border border-muted-zinc/30 p-4 font-mono text-sm text-stark-white resize-none focus:border-blood-red focus:outline-none"
                    maxLength={280}
                  />
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs font-mono text-muted-zinc">{confession.length}/280</span>
                    <button
                      type="submit"
                      disabled={isSubmitting || !confession.trim()}
                      className="flex items-center gap-2 px-4 py-2 bg-blood-red text-stark-white text-sm font-bold uppercase tracking-wider hover:bg-crimson transition-colors disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span className="animate-pulse">Sending...</span>
                      ) : (
                        <>
                          <Send size={14} />
                          Submit
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            <div className="space-y-4 max-h-[400px] overflow-y-auto">
              {confessions.map((c, index) => (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border-l-2 border-muted-zinc/30 pl-4 py-2"
                >
                  <p className="text-sm mb-2">{c.text}</p>
                  <div className="flex items-center gap-4 text-xs font-mono text-muted-zinc">
                    <span>{c.timestamp}</span>
                    <span className="flex items-center gap-1">
                      <Heart size={12} className="text-blood-red" />
                      {c.likes}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="brutalist-card p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold uppercase tracking-wider flex items-center gap-2">
                <ImageIcon size={24} className="text-blood-red" />
                Fan Art Feed
              </h2>
              <span className="text-xs font-mono text-muted-zinc">[live]</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {initialFanArt.map((art, index) => (
                <motion.div
                  key={art.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="aspect-square bg-deep-grey border border-muted-zinc/20 relative group cursor-pointer overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-void-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <h4 className="text-sm font-bold">{art.title}</h4>
                    <p className="text-xs font-mono text-muted-zinc">{art.artist}</p>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ImageIcon className="text-muted-zinc/30" size={48} />
                  </div>
                </motion.div>
              ))}
            </div>

            <button className="w-full mt-4 py-3 border border-muted-zinc/30 text-muted-zinc text-sm font-mono hover:border-blood-red hover:text-blood-red transition-colors">
              Load More
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <a
            href="https://discord.gg/ellaboh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-12 py-6 bg-blood-red text-stark-white text-xl font-bold uppercase tracking-widest hover:bg-crimson transition-colors"
          >
            Join The Discord
          </a>
          <p className="mt-4 text-sm font-mono text-muted-zinc">
            Press ~ anytime to access the Cult Terminal
          </p>
        </motion.div>
      </div>
    </div>
  );
}