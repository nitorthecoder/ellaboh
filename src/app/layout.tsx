import type { Metadata } from "next";
import "./globals.css";
import { InsomniacProvider } from "@/hooks/useInsomniacMode";
import { TerminalProvider } from "@/hooks/useTerminal";
import Navigation from "@/components/Navigation";
import CursorButterfly from "@/components/CursorButterfly";
import CultTerminal from "@/components/CultTerminal";
import FilmGrain from "@/components/FilmGrain";

export const metadata: Metadata = {
  title: "CHRYSALIS | The Ella Boh Digital Archive",
  description: "An interactive, open-source web archive dedicated to indie/dark-pop artist Ella Boh. A digital sanctuary for The Butterfly Cult.",
  keywords: ["Ella Boh", "music", "artist", "dark pop", "indie", "archive"],
};

if (typeof window !== "undefined") {
  console.log("%c 🌙 CHRYSALIS PROTOCOL INITIATED", "color: #8A0303; font-size: 16px; font-weight: bold;");
  console.log("%c You've found the console. The butterflies are watching.", "color: #71717A;");
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-void-black text-stark-white font-brutalist">
        <InsomniacProvider>
          <TerminalProvider>
            <FilmGrain />
            <CursorButterfly />
            <Navigation />
            <main className="flex-1 pt-16">
              {children}
            </main>
            <CultTerminal />
          </TerminalProvider>
        </InsomniacProvider>
      </body>
    </html>
  );
}