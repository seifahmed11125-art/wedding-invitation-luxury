"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { getWeddingData } from "@/lib/data";

type WeddingData = Awaited<ReturnType<typeof getWeddingData>>;

const WeddingDataContext = createContext<WeddingData | null>(null);

export function WeddingDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<WeddingData | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/data");
        if (res.ok) {
          const json = await res.json();
          setData(json);
        }
      } catch (err) {
        console.error("Failed to load wedding data:", err);
      }
    }
    load();
  }, []);

  return (
    <WeddingDataContext.Provider value={data}>
      {children}
    </WeddingDataContext.Provider>
  );
}

export function useWeddingData() {
  const ctx = useContext(WeddingDataContext);
  if (!ctx) {
    return {
      settings: {
        primaryColor: "#FCF9F5",
        accentColor: "#D4AF37",
        enableMusic: true,
        musicUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        seoTitle: "S & A | Wedding Invitation",
        seoDescription: "Join us in celebrating the union of Sarah & Alexander",
        slug: "sarah-alexander",
      },
      hero: {
        groomName: "Alexander",
        brideName: "Sarah",
        subtitle: "Together with their families",
        weddingDate: "Saturday, June 28, 2026",
        location: "New York City",
        backgroundImage: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=2000",
        overlayOpacity: 0.4,
      },
      countdown: {
        targetDate: new Date("2026-06-28T16:00:00Z"),
        title: "The Final Countdown",
        subtitle: "Until our journey begins",
      },
      event: {
        ceremonyTitle: "The Wedding Ceremony",
        ceremonyTime: "4:00 PM",
        venueName: "St. Patrick's Cathedral",
        venueAddress: "5th Ave, New York, NY 10022",
        dressCode: "Black Tie Optional",
      },
      location: {
        title: "Location",
        subtitle: "Getting There",
        description: "The ceremony and reception will be held at the iconic Plaza Hotel in the heart of New York City.",
        venueName: "The Plaza Hotel",
        venueAddress: "768 5th Ave, New York, NY 10019",
        googleMapsUrl: "https://www.google.com/maps/dir/?api=1&destination=The+Plaza+Hotel+New+York",
        buttonText: "Open Google Maps",
      },
      gallery: [],
      closing: {
        title: "Thank You for Celebrating With Us",
        message: "With Love, Sarah & Alexander",
        footerText: "2026",
        endingQuote: "Forever & Always",
      },
    } as WeddingData;
  }
  return ctx;
}
