"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { useWeddingData } from "@/lib/wedding-context";

interface IntroProps {
  onOpen: () => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function Intro({ onOpen }: IntroProps) {
  const data = useWeddingData();
  const hero = data.hero;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.5, ease },
    },
  };

  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-luxury-ivory">
      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, 30, 0],
            y: [0, 20, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-15%] left-[-15%] w-[70%] h-[70%] bg-luxury-blush rounded-full blur-[140px]"
        />
        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.15, 0.3, 0.15],
            x: [0, -30, 0],
            y: [0, -40, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-15%] right-[-15%] w-[80%] h-[80%] bg-luxury-gold-light/20 rounded-full blur-[150px]"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-6"
      >
        <motion.span
          variants={itemVariants}
          className="font-sans text-xs md:text-sm tracking-[0.5em] uppercase text-luxury-gold/70 mb-8 block font-medium"
        >
          The Wedding of
        </motion.span>

        <motion.h1
          variants={itemVariants}
          className="font-serif text-6xl md:text-9xl text-luxury-dark tracking-tight mb-10"
        >
          {hero.brideName} <span className="italic text-luxury-gold">&</span> {hero.groomName}
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="font-sans text-lg md:text-xl text-luxury-dark/40 tracking-[0.4em] uppercase mb-16"
        >
          You&apos;re Invited
        </motion.p>

        <motion.div variants={itemVariants}>
          <Button
            onClick={onOpen}
            size="lg"
            className="group"
          >
            Open Invitation
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.5, ease }}
        className="absolute inset-10 border border-luxury-gold/10 pointer-events-none"
      />
    </div>
  );
}
