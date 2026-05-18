"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WeddingDataProvider } from "@/lib/wedding-context";
import Intro from "@/components/sections/Intro";
import Hero from "@/components/sections/Hero";
import Countdown from "@/components/sections/Countdown";
import EventDetails from "@/components/sections/EventDetails";
import Location from "@/components/sections/Location";
import Gallery from "@/components/sections/Gallery";
import Closing from "@/components/sections/Closing";
import AmbientMusic from "@/components/ui/AmbientMusic";

export default function WeddingInvitation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleOpen = () => {
    setIsOpen(true);
    window.scrollTo(0, 0);
  };

  if (!isLoaded) {
    return (
      <div className="fixed inset-0 bg-luxury-ivory flex items-center justify-center z-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <h2 className="font-serif text-3xl md:text-4xl text-luxury-gold tracking-widest uppercase">
            S & A
          </h2>
          <div className="mt-4 w-12 h-[1px] bg-luxury-gold/30 mx-auto overflow-hidden">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="w-full h-full bg-luxury-gold"
            />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <WeddingDataProvider>
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="intro"
              exit={{
                opacity: 0,
                scale: 1.1,
                filter: "blur(20px)",
                transition: { duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }
              }}
            >
              <Intro onOpen={handleOpen} />
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="relative"
            >
              <AmbientMusic />
              <Hero />
              <Countdown />
              <EventDetails />
              <Gallery />
              <Location />
              <Closing />
            </motion.div>
          )}
        </AnimatePresence>
      </WeddingDataProvider>
    </main>
  );
}
