"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const variants = {
      primary: "bg-luxury-gold text-white shadow-lg shadow-luxury-gold/10",
      outline: "border border-luxury-gold/30 text-luxury-gold hover:border-luxury-gold hover:bg-luxury-gold/5",
      ghost: "text-luxury-gold hover:bg-luxury-gold/5",
    };

    const sizes = {
      sm: "px-5 py-2 text-xs",
      md: "px-10 py-4 text-sm",
      lg: "px-12 py-5 text-base",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{
          scale: 1.02,
          y: -2,
          transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
        }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "relative inline-flex items-center justify-center rounded-full font-sans font-semibold tracking-[0.2em] transition-colors focus:outline-none focus:ring-2 focus:ring-luxury-gold/30 disabled:opacity-50 disabled:pointer-events-none uppercase",
          variants[variant],
          sizes[size],
          className
        )}
        {...(props as any)}
      >
        <span className="relative z-10">{children}</span>
        {variant === "primary" && (
          <motion.div
            className="absolute inset-0 rounded-full bg-white/10"
            initial={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
      </motion.button>
    );
  }
);

Button.displayName = "Button";

export default Button;
