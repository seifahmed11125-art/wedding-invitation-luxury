"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useWeddingData } from "@/lib/wedding-context";

export default function Gallery() {
  const data = useWeddingData();
  const images = data.gallery;

  if (images.length === 0) {
    return (
      <section className="py-24 bg-luxury-beige overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-center mb-16"
          >
            <span className="font-sans text-xs tracking-[0.5em] uppercase text-luxury-gold mb-4 block font-medium">
              Our Moments
            </span>
            <h2 className="font-serif text-4xl md:text-6xl text-luxury-dark">Captured Love</h2>
          </motion.div>
          <p className="text-center text-luxury-dark/30 font-sans">Gallery coming soon...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-luxury-beige overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <span className="font-sans text-xs tracking-[0.5em] uppercase text-luxury-gold mb-4 block font-medium">
            Our Moments
          </span>
          <h2 className="font-serif text-4xl md:text-6xl text-luxury-dark">Captured Love</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px] md:auto-rows-[400px] max-w-6xl mx-auto">
          {images.slice(0, 3).map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 1.2,
                delay: index * 0.2,
                ease: [0.22, 1, 0.36, 1]
              }}
              viewport={{ once: true, amount: 0.1 }}
              className={`relative group overflow-hidden rounded-[3rem] border-[8px] border-white/95 shadow-xl ring-1 ring-black/5 ${index === 0 ? "md:col-span-2 md:row-span-2" : "md:col-span-1 md:row-span-1"}`}
            >
              <motion.div
                whileHover={{ scale: 1.08, filter: "brightness(0.9)" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full h-full"
              >
                <Image
                  src={image.url}
                  alt={image.caption || "Wedding moment"}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                  loading="lazy"
                />
              </motion.div>

              <div className="absolute inset-0 bg-black/0 pointer-events-none group-hover:bg-black/10 transition-colors duration-700" />

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileHover={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute inset-0 flex items-center justify-center p-8 pointer-events-none"
              >
                <div className="w-full h-full border border-white/30 rounded-[2.5rem] flex items-center justify-center backdrop-blur-[2px]">
                  <span className="font-serif text-white text-xl md:text-2xl italic tracking-wide">
                    {image.caption || "Forever Together"}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {images.length > 3 && (
          <div className="text-center mt-10">
            <p className="text-xs text-luxury-dark/30 font-sans tracking-wider">
              +{images.length - 3} more photos in the gallery
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
