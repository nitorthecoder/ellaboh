"use client";

import Hero from "@/components/Hero";
import WhisperScroll from "@/components/WhisperScroll";

const loreLyrics = [
  "(whisper) i can't remember what came first",
  "the dream or the waking",
  "there's a shadow in my mirror",
  "that speaks your name",
  "(whisper) but you're not here anymore",
  "(chorus) the blur is all i have left",
  "of who we used to be",
  "static fills the spaces",
  "where your voice used to live",
  "(whisper) turn it up... louder...",
  "(chorus) i'm drowning in the frequency",
  "of everything we never said",
  "the lines are getting blurry",
  "i can't tell night from day",
  "(whisper) maybe this is who we were",
  "all along",
  "(chorus) BLURRY",
  "like a memory fading",
  "BLURRY",
  "like the space between",
  "(whisper) i see your face everywhere",
  "in the static",
  "in the noise",
  "in the between",
];

export default function Home() {
  return (
    <>
      <Hero />
      <WhisperScroll lyrics={loreLyrics} className="bg-void-black" />
    </>
  );
}