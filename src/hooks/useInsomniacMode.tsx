"use client";

import { useState, useEffect, createContext, useContext } from "react";

interface InsomniacContextType {
  isInsomniac: boolean;
  isLoaded: boolean;
}

const InsomniacContext = createContext<InsomniacContextType>({
  isInsomniac: false,
  isLoaded: false,
});

export function useInsomniac() {
  return useContext(InsomniacContext);
}

export function InsomniacProvider({ children }: { children: React.ReactNode }) {
  const [isInsomniac, setIsInsomniac] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const checkInsomniac = () => {
      const hour = new Date().getHours();
      const isInsomniacMode = hour >= 2 && hour < 5;
      setIsInsomniac(isInsomniacMode);
      setIsLoaded(true);

      if (isInsomniacMode) {
        document.body.classList.add("insomniac-mode");
      } else {
        document.body.classList.remove("insomniac-mode");
      }
    };

    checkInsomniac();
    const interval = setInterval(checkInsomniac, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <InsomniacContext.Provider value={{ isInsomniac, isLoaded }}>
      {children}
    </InsomniacContext.Provider>
  );
}

export function useInsomniacMode() {
  const { isInsomniac, isLoaded } = useInsomniac();
  return { isInsomniac, isLoaded };
}