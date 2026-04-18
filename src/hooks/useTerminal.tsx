"use client";

import { useState, useEffect, createContext, useContext } from "react";

interface TerminalContextType {
  isOpen: boolean;
  toggleTerminal: () => void;
  executeCommand: (cmd: string) => string;
  output: string[];
}

const TerminalContext = createContext<TerminalContextType>({
  isOpen: false,
  toggleTerminal: () => {},
  executeCommand: () => "",
  output: [],
});

export function useTerminal() {
  return useContext(TerminalContext);
}

export function TerminalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [output, setOutput] = useState<string[]>([
    "╔════════════════════════════════════╗",
    "║   THE BUTTERFLY CULT - TERMINAL    ║",
    "║   Type 'help' for available commands║",
    "╚════════════════════════════════════╝",
  ]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "~" && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const commands: Record<string, (args?: string) => string> = {
    help: () => {
      const helpText = `Available commands:
  help         - Show this message
  status       - Display system status
  query [name] - Query artist info (e.g., query ari_abdul)
  execute [cmd]- Execute special commands
  clear        - Clear terminal
  exit         - Close terminal`;
      return helpText;
    },
    status: () => {
      const time = new Date().toLocaleTimeString();
      const isInsomniac = new Date().getHours() >= 2 && new Date().getHours() < 5;
      return `SYSTEM STATUS:
  Time: ${time}
  Insomniac Mode: ${isInsomniac ? "ACTIVE" : "INACTIVE"}
  Butterfly Count: ∞
  Cult Rank: LARVA`;
    },
    clear: () => {
      setOutput([]);
      return "";
    },
    exit: () => {
      setIsOpen(false);
      return "Terminating session...";
    },
    query: (args?: string) => {
      if (!args) return "Usage: query [artist_name]";
      const artists: Record<string, string> = {
        ari_abdul: "ARI ABDUL - Collaboration on 'out of order'. Producer notes: The bed was recorded in a single take at 3AM.",
        ellise: "ELLISE - Co-wrote 'neon ghost'. Production credit: synth arrangement by Ella Boh.",
        selena_gomez: "SELENA GOMEZ - Background vocals on 'BLURRY' (unreleased demo).",
        stint: "STINT - Producer on 'sugar & spice'. Fun fact: The drum loop was sampled from a vintage drum machine.",
      };
      return artists[args.toLowerCase()] || `Artist '${args}' not found in database. Try: ari_abdul, ellise, selena_gomez, stint`;
    },
    execute: (args?: string) => {
      if (!args) return "Usage: execute [command]";
      const commands: Record<string, string> = {
        starlet: "CURSOR TRANSFORM: The cursor has transformed into a dark-red spotlight. You've been chosen.",
        butterfly: "ANIMATION TRIGGER: Releasing 100 butterflies into the void...",
        glitch: "EFFECT APPLIED: Glitch overlay enabled. Reality is fracturing.",
        violence: "⚠️ Warning: This command triggers visual effects. Use with caution.",
      };
      return commands[args.toLowerCase()] || `Command '${args}' not recognized. Available: starlet, butterfly, glitch, violence`;
    },
  };

  const executeCommand = (input: string): string => {
    const [cmd, ...args] = input.trim().split(" ");
    const argString = args.join(" ");

    if (cmd === "query" || cmd === "execute") {
      const result = commands[cmd](argString);
      if (result) setOutput((prev) => [...prev, `> ${input}`, result]);
      return result;
    }

    if (commands[cmd]) {
      const result = commands[cmd]();
      if (result) setOutput((prev) => [...prev, `> ${input}`, result]);
      return result;
    }

    const errorMsg = `Command not found: ${cmd}. Type 'help' for available commands.`;
    setOutput((prev) => [...prev, `> ${input}`, errorMsg]);
    return errorMsg;
  };

  const toggleTerminal = () => setIsOpen((prev) => !prev);

  return (
    <TerminalContext.Provider value={{ isOpen, toggleTerminal, executeCommand, output }}>
      {children}
    </TerminalContext.Provider>
  );
}