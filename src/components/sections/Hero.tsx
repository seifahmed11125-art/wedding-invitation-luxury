"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { useWeddingData } from "@/lib/wedding-context";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const data = useWeddingData();
  const hero = data.hero;

  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.98]);
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, 50]);

  return (
    <section ref={ref} className="relative h-screen flex items-center justify-center overflow-hidden bg-luxury-ivory">
      <motion.div
        style={{ opacity, y: backgroundY }}
        className="absolute inset-0 z-0"
      >
        <Image
          src={hero.backgroundImage}
          alt="Wedding Background"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-luxury-ivory" aria-hidden="true" />
        <div className="absolute inset-0 bg-luxury-ivory/30 backdrop-blur-[1px]" aria-hidden="true" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ scale, y: contentY }}
          transition={{ duration: 1.8, ease }}
          className="max-w-4xl"
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            animate={{ opacity: 1, letterSpacing: "0.5em" }}
            transition={{ delay: 0.6, duration: 1.5, ease }}
            className="font-sans text-xs md:text-sm uppercase text-white drop-shadow-md mb-8 block font-semibold"
          >
            {hero.subtitle}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1.5, ease }}
            className="font-serif text-7xl md:text-9xl text-luxury-dark mb-10 leading-tight drop-shadow-sm"
          >
            {hero.brideName} <br className="md:hidden" />
            <span className="italic serif-font text-luxury-gold drop-shadow-[0_2px_10px_rgba(0,0,0,0.1)]">&</span>{" "}
            <br className="md:hidden" />
            {hero.groomName}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1.5 }}
            className="flex flex-col items-center justify-center gap-6 mt-12"
          >
            <div className="h-[1px] w-32 bg-luxury-gold/40" />
            <div className="text-center">
              <p className="font-serif text-3xl md:text-4xl text-luxury-dark/90 tracking-wide mb-2">
                {hero.weddingDate}
              </p>
              <p className="font-sans text-xs md:text-sm tracking-[0.3em] uppercase text-luxury-gold font-bold bg-white/40 backdrop-blur-sm px-4 py-1 rounded-full border border-white/50">
                {hero.location}
              </p>
            </div>
            <div className="h-[1px] w-32 bg-luxury-gold/40" />
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
          opacity: [0.05, 0.15, 0.05],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-[10%] w-[40vw] h-[40vw] bg-luxury-blush rounded-full blur-[120px] pointer-events-none"
      />
    </section>
  );
}
