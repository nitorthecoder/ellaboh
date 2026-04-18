"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Music, Mic2, Users, GalleryHorizontal } from "lucide-react";

const navItems = [
  { href: "/", label: "The Blur", icon: null },
  { href: "/discography", label: "Milk & Honey Vault", icon: Music },
  { href: "/production", label: "The Ari Archives", icon: Mic2 },
  { href: "/community", label: "The Butterfly Cult", icon: Users },
  { href: "/gallery", label: "The Vision Vault", icon: GalleryHorizontal },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glassmorphism">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-wider">
            <span className="text-blood-red">CHRYSALIS</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navItems.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm uppercase tracking-widest transition-colors hover:text-blood-red ${
                  pathname === item.href ? "text-blood-red" : "text-muted-zinc"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-stark-white"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-void-black pt-20"
          >
            <div className="flex flex-col items-center gap-8 pt-12">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-3xl font-brutalist uppercase tracking-widest hover:text-blood-red transition-colors ${
                      pathname === item.href ? "text-blood-red" : "text-stark-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}