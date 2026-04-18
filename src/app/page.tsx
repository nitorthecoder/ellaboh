import Hero from "@/components/Hero";
import WhisperScroll from "@/components/WhisperScroll";

const loreLyrics = [
  "i can't remember what came first",
  "the dream or the waking",
  "there's a shadow in my mirror",
  "that speaks your name",
  "(whisper) but you're not here anymore",
  "the blur is all i have left",
  "of who we used to be",
  "static fills the spaces",
  "where your voice used to live",
  "(whisper) turn it up... louder...",
  "i'm drowning in the frequency",
  "of everything we never said",
];

export default function Home() {
  return (
    <>
      <Hero />
      <WhisperScroll lyrics={loreLyrics} className="bg-void-black" />
    </>
  );
}