"use client";

// SCROLL ANIMATION
import React from "react";
import { motion, useReducedMotion } from "framer-motion";

type ScrollRevealProps = {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right";
  once?: boolean;
  className?: string;
};

export default function ScrollReveal({
  children,
  delay = 0,
  duration = 0.5,
  direction = "up",
  once = true,
  className = "",
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  const getVariants = () => {
    if (shouldReduceMotion) {
      return {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
      };
    }

    let x = 0;
    let y = 0;

    switch (direction) {
      case "up":
        y = 40;
        break;
      case "down":
        y = -40;
        break;
      case "left":
        x = -40;
        break;
      case "right":
        x = 40;
        break;
    }

    return {
      hidden: { x, y, opacity: 0 },
      visible: { x: 0, y: 0, opacity: 1 },
    };
  };

  const variants = getVariants();

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-10% 0px -10% 0px" }}
      transition={{ duration, delay, ease: "easeOut" }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
