"use client";

import { useInsomniacMode } from "@/hooks/useInsomniacMode";

export default function FilmGrain() {
  const { isInsomniac } = useInsomniacMode();
  
  return (
    <div
      className={`film-grain ${isInsomniac ? "animate-pulse" : ""}`}
      aria-hidden="true"
    />
  );
}