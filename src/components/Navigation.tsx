"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { href: "/", label: "The Blur", data: "entry" },
  { href: "/discography", label: "Milk & Honey", data: "vault" },
  { href: "/production", label: "Ari Archives", data: "network" },
  { href: "/community", label: "Butterfly Cult", data: "sanctuary" },
  { href: "/gallery", label: "Vision Vault", data: "archives" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glassmorphism py-3" : "bg-transparent py-6"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative"
          >
            <Link href="/" className="text-xl font-bold tracking-wider relative">
              <span className="relative z-10 gradient-text-glow">CHRYSALIS</span>
              <motion.span
                className="absolute -inset-2 bg-blood-red/20 blur-xl"
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </Link>
          </motion.div>

          <div className="hidden md:flex items-center gap-1">
            {navItems.slice(1).map((item, index) => (
              <motion.div
                key={item.href}
                whileHover={{ scale: 1.05 }}
                className="relative"
              >
                <Link
                  href={item.href}
                  className={`px-5 py-2 text-sm uppercase tracking-[0.15em] transition-all duration-300 relative ${
                    pathname === item.href ? "text-blood-red" : "text-muted-zinc hover:text-stark-white"
                  }`}
                >
                  {item.label}
                  <motion.span
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px bg-blood-red"
                    initial={{ width: 0 }}
                    animate={{ width: pathname === item.href ? "80%" : 0 }}
                    whileHover={{ width: "80%" }}
                    transition={{ duration: 0.3 }}
                  />
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative p-2"
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle menu"
          >
            <motion.div
              animate={{ rotate: isOpen ? 90 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isOpen ? (
                <X size={24} className="text-stark-white" />
              ) : (
                <div className="space-y-1.5">
                  <motion.span
                    className="block w-6 h-0.5 bg-stark-white"
                    animate={{ width: isOpen ? 0 : 24 }}
                  />
                  <motion.span
                    className="block w-6 h-0.5 bg-stark-white"
                    animate={{ width: isOpen ? 24 : 18 }}
                  />
                  <motion.span
                    className="block w-6 h-0.5 bg-stark-white"
                    animate={{ width: isOpen ? 0 : 12 }}
                  />
                </div>
              )}
            </motion.div>
          </motion.button>
        </div>

        <motion.div
          className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blood-red/30 to-transparent"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
            animate={{ opacity: 1, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
            exit={{ opacity: 0, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-void-black/98 backdrop-blur-xl"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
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
                    className="relative group"
                  >
                    <motion.span
                      className="text-5xl md:text-7xl font-bold uppercase tracking-widest gradient-text"
                      animate={{
                        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                      }}
                      style={{
                        backgroundSize: "200% auto",
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      {item.label}
                    </motion.span>
                    <motion.span
                      className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-xs font-mono text-blood-red tracking-wider"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    >
                      [{item.data}]
                    </motion.span>
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-muted-zinc hover:text-blood-red transition-colors"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <X size={32} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}