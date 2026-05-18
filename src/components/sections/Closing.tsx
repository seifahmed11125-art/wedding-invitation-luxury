"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import { useWeddingData } from "@/lib/wedding-context";

export default function Closing() {
  const data = useWeddingData();
  const closing = data.closing;

  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      const duration = 4 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 45, spread: 360, ticks: 100, zIndex: 0 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: NodeJS.Timeout = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 60 * (timeLeft / duration);
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.4), y: Math.random() - 0.2 },
          colors: ['#D4AF37', '#E2C499', '#F7E7E2'],
          scalar: 1.2,
          gravity: 0.8
        });
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.6, 0.9), y: Math.random() - 0.2 },
          colors: ['#D4AF37', '#E2C499', '#F7E7E2'],
          scalar: 1.2,
          gravity: 0.8
        });
      }, 300);

      return () => clearInterval(interval);
    }
  }, [isInView]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center bg-luxury-beige py-32 overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          animate={{
            opacity: [0.15, 0.3, 0.15],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-wedding-gradient opacity-25"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ rotate: -10, opacity: 0 }}
            whileInView={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-24 h-24 mx-auto mb-16"
          >
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M100 0C100 55.2285 55.2285 100 0 100C55.2285 100 100 144.771 100 200C100 144.771 144.771 100 200 100C144.771 100 100 55.2285 100 0Z" fill="#D4AF37" className="opacity-40" />
            </svg>
          </motion.div>

          <h2 className="font-serif text-5xl md:text-8xl text-luxury-dark mb-10 leading-tight">
            {closing.title}
          </h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1.5 }}
            className="font-sans text-luxury-dark/40 tracking-[0.4em] uppercase text-sm md:text-lg mb-20 font-medium"
          >
            {closing.message}
          </motion.p>

          <div className="flex flex-col items-center gap-8">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 160 }}
              transition={{ duration: 1.5, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="h-[1px] bg-luxury-gold/30"
            />
            <p className="font-serif text-3xl italic text-luxury-gold tracking-widest opacity-80">
              {closing.endingQuote || closing.footerText}
            </p>
            <p className="font-sans text-xs text-luxury-dark/20 tracking-wider">
              {closing.footerText}
            </p>
          </div>
        </motion.div>
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%",
              opacity: 0
            }}
            animate={{
              opacity: [0, 0.5, 0],
              scale: [0, 1.2, 0],
            }}
            transition={{
              duration: Math.random() * 6 + 6,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            className="absolute w-1.5 h-1.5 bg-luxury-gold/50 rounded-full blur-[1px]"
          />
        ))}
      </div>
    </section>
  );
}
