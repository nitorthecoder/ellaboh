"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTerminal } from "@/hooks/useTerminal";
import { X } from "lucide-react";

export default function CultTerminal() {
  const { isOpen, executeCommand, output } = useTerminal();
  const [input, setInput] = useState("");
  const [localOutput, setLocalOutput] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [localOutput]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const result = executeCommand(input);
    setInput("");
  };

  const displayOutput = output.concat(localOutput);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-4 right-4 w-[500px] max-w-[90vw] h-[400px] glassmorphism z-[9999] flex flex-col"
        >
          <div className="flex items-center justify-between px-4 py-2 border-b border-muted-zinc/20">
            <span className="text-xs font-mono text-blood-red tracking-wider">
              ~TERMINAL_
            </span>
            <button
              onClick={() => executeCommand("exit")}
              className="text-muted-zinc hover:text-blood-red transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          <div
            ref={outputRef}
            className="flex-1 p-4 overflow-y-auto font-mono text-xs space-y-1"
          >
            {displayOutput.map((line, index) => (
              <div
                key={index}
                className={`${
                  line.startsWith(">")
                    ? "text-stark-white"
                    : line.includes("Warning")
                    ? "text-crimson"
                    : "text-muted-zinc"
                }`}
              >
                {line}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="p-4 border-t border-muted-zinc/20">
            <span className="text-blood-red mr-2">$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="terminal-input w-full text-xs"
              placeholder="Enter command..."
              autoComplete="off"
            />
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}