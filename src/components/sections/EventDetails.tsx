"use client";

import { motion } from "framer-motion";
import { Clock, Sparkles } from "lucide-react";
import { useWeddingData } from "@/lib/wedding-context";

export default function EventDetails() {
  const data = useWeddingData();
  const event = data.event;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const ease = [0.22, 1, 0.36, 1] as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease },
    },
  };

  return (
    <section className="py-32 bg-luxury-ivory overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-sans text-xs tracking-[0.5em] uppercase text-luxury-gold mb-6 block font-medium">
            The Celebration
          </span>
          <h2 className="font-serif text-4xl md:text-7xl text-luxury-dark">Join Us For Our Special Day</h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-2xl mx-auto"
        >
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -8, transition: { duration: 0.4, ease } }}
            className="relative p-10 md:p-20 bg-white rounded-[4rem] border border-luxury-blush shadow-2xl shadow-luxury-gold/5 text-center overflow-hidden group transition-shadow duration-700 hover:shadow-luxury-gold/10 ring-1 ring-black/[0.02]"
          >
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.05, 0.1, 0.05],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 right-0 w-48 h-48 bg-luxury-blush rounded-bl-full -z-10"
              aria-hidden="true"
            />

            <motion.div
              variants={itemVariants}
              className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-luxury-blush/30 mb-10 group-hover:scale-110 transition-transform duration-700"
            >
              <Sparkles className="text-luxury-gold" size={32} />
            </motion.div>

            <div className="space-y-10">
              <motion.div variants={itemVariants}>
                <h3 className="font-serif text-4xl md:text-5xl text-luxury-dark mb-6">{event.ceremonyTitle}</h3>
                <div className="flex flex-col items-center gap-3">
                  <div className="flex items-center gap-2 text-luxury-gold">
                    <Clock size={18} aria-hidden="true" />
                    <span className="font-sans text-xs tracking-[0.3em] uppercase font-bold">{event.ceremonyTime}</span>
                  </div>
                  <p className="font-serif text-3xl text-luxury-dark/90 italic tracking-tight">{event.venueName}</p>
                  <p className="font-sans text-sm text-luxury-dark/40 tracking-wider">{event.venueAddress}</p>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="flex items-center justify-center gap-6"
                aria-hidden="true"
              >
                <div className="h-[1px] w-20 bg-gradient-to-r from-transparent to-luxury-gold/30" />
                <div className="w-2 h-2 rounded-full border border-luxury-gold/40 rotate-45" />
                <div className="h-[1px] w-20 bg-gradient-to-l from-transparent to-luxury-gold/30" />
              </motion.div>

              <motion.div variants={itemVariants} className="pt-4">
                <div className="font-sans text-xs tracking-[0.5em] uppercase text-luxury-gold font-bold">
                  {event.dressCode}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
