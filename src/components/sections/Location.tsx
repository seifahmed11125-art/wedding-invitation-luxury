"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { useWeddingData } from "@/lib/wedding-context";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Location() {
  const data = useWeddingData();
  const location = data.location;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 1.2, ease },
    },
  };

  const mapPreviewImage = (location as any).mapPreviewImage;

  return (
    <section className="py-32 bg-luxury-ivory overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16 lg:gap-24">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex-1 text-center md:text-left"
          >
            <motion.span
              variants={itemVariants}
              className="font-sans text-xs tracking-[0.5em] uppercase text-luxury-gold mb-8 block font-medium"
            >
              {location.subtitle}
            </motion.span>
            <motion.h2
              variants={itemVariants}
              className="font-serif text-5xl md:text-7xl text-luxury-dark mb-10"
            >
              {location.title}
            </motion.h2>

            <motion.div variants={itemVariants} className="space-y-12 mb-16">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 group">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-14 h-14 rounded-full bg-luxury-blush/40 flex items-center justify-center text-luxury-gold flex-shrink-0 transition-transform duration-500 shadow-sm"
                >
                  <MapPin size={28} aria-hidden="true" />
                </motion.div>
                <div className="text-center md:text-left">
                  <h4 className="font-serif text-3xl text-luxury-dark mb-2 tracking-wide">{location.venueName}</h4>
                  <p className="font-sans text-sm text-luxury-dark/40 tracking-[0.2em] uppercase font-medium">{location.venueAddress}</p>
                  <p className="font-sans text-sm text-luxury-dark/30 mt-2 max-w-md">{location.description}</p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="flex justify-center md:justify-start">
              <Button
                onClick={() => window.open(location.googleMapsUrl, "_blank")}
                variant="outline"
                size="lg"
                className="group px-12"
              >
                <Navigation className="mr-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" size={22} aria-hidden="true" />
                {location.buttonText}
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotateY: 10 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.8, ease }}
            viewport={{ once: true, amount: 0.3 }}
            className="flex-1 relative w-full aspect-square md:aspect-[4/5] lg:aspect-square rounded-[4rem] overflow-hidden shadow-2xl shadow-luxury-gold/5 perspective-1000 ring-1 ring-black/[0.02]"
          >
            {mapPreviewImage ? (
              <Image
                src={mapPreviewImage}
                alt="Map preview"
                fill
                className="object-cover"
                sizes="500px"
              />
            ) : (
              <div className="absolute inset-0 bg-luxury-beige flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-luxury-blush/20 via-transparent to-luxury-gold/5 pointer-events-none" aria-hidden="true" />
                <div className="relative z-10 flex flex-col items-center">
                  <motion.div
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="w-24 h-24 rounded-full bg-white shadow-2xl flex items-center justify-center mb-10 border border-luxury-gold/10"
                  >
                    <MapPin className="text-luxury-gold" size={40} strokeWidth={1} aria-hidden="true" />
                  </motion.div>
                  <div className="text-center">
                    <h3 className="font-serif text-4xl text-luxury-dark mb-4 tracking-tight">{location.venueName}</h3>
                    <div className="flex items-center justify-center gap-4" aria-hidden="true">
                      <div className="h-[1px] w-10 bg-luxury-gold/20" />
                      <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-luxury-gold font-bold">Venue</p>
                      <div className="h-[1px] w-10 bg-luxury-gold/20" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
