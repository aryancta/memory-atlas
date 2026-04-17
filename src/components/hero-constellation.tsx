"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function HeroConstellation() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative"
      >
        <Image
          src="/hero-constellation.svg"
          alt="Memory constellation visualization"
          width={600}
          height={400}
          className="w-full h-auto max-w-2xl"
          priority
        />
        
        {/* Ambient glow effect */}
        <div className="absolute inset-0 bg-memory-gradient rounded-full blur-3xl scale-150 opacity-30" />
      </motion.div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-aurora-cyan rounded-full opacity-30"
            initial={{
              x: Math.random() * 600,
              y: Math.random() * 400,
            }}
            animate={{
              x: Math.random() * 600,
              y: Math.random() * 400,
            }}
            transition={{
              duration: Math.random() * 10 + 20,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "linear"
            }}
          />
        ))}
      </div>
    </div>
  )
}