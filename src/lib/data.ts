import { prisma } from "@/lib/prisma";

export async function getWeddingData() {
  const [
    settings,
    hero,
    countdown,
    event,
    location,
    gallery,
    closing
  ] = await Promise.all([
    prisma.siteSettings.findUnique({ where: { id: "settings" } }),
    prisma.heroSection.findUnique({ where: { id: "hero" } }),
    prisma.countdownSection.findUnique({ where: { id: "countdown" } }),
    prisma.eventDetailsSection.findUnique({ where: { id: "event" } }),
    prisma.locationSection.findUnique({ where: { id: "location" } }),
    prisma.galleryImage.findMany({ orderBy: { order: "asc" } }),
    prisma.closingSection.findUnique({ where: { id: "closing" } }),
  ]);

  return {
    settings: settings || {
      primaryColor: "#FCF9F5",
      accentColor: "#D4AF37",
      enableMusic: true,
      musicUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      seoTitle: "S & A | Wedding Invitation",
      seoDescription: "Join us in celebrating the union of Sarah & Alexander",
      slug: "sarah-alexander",
    },
    hero: hero || {
      groomName: "Alexander",
      brideName: "Sarah",
      subtitle: "Together with their families",
      weddingDate: "Saturday, June 28, 2026",
      location: "New York City",
      backgroundImage: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=2000",
      overlayOpacity: 0.4,
    },
    countdown: countdown || {
      targetDate: new Date("2026-06-28T16:00:00Z"),
      title: "The Final Countdown",
      subtitle: "Until our journey begins",
    },
    event: event || {
      ceremonyTitle: "The Wedding Ceremony",
      ceremonyTime: "4:00 PM",
      venueName: "St. Patrick's Cathedral",
      venueAddress: "5th Ave, New York, NY 10022",
      dressCode: "Black Tie Optional",
    },
    location: location || {
      title: "Location",
      subtitle: "Getting There",
      description: "The ceremony and reception will be held at the iconic Plaza Hotel in the heart of New York City.",
      venueName: "The Plaza Hotel",
      venueAddress: "768 5th Ave, New York, NY 10019",
      googleMapsUrl: "https://www.google.com/maps/dir/?api=1&destination=The+Plaza+Hotel+New+York",
      buttonText: "Open Google Maps",
    },
    gallery: gallery.length > 0 ? gallery : [
      { id: "1", url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1200", caption: "Always Together" },
      { id: "2", url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200", caption: "Captured Love" },
      { id: "3", url: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=1200", caption: "Forever" },
    ],
    closing: closing || {
      title: "Thank You for Celebrating With Us",
      message: "With Love, Sarah & Alexander",
      footerText: "2026",
      endingQuote: "Forever & Always",
    }
  };
}
