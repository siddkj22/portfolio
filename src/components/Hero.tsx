/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ChevronRight } from "lucide-react";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const textY = useTransform(smoothProgress, [0, 1], ["0%", "200%"]);
  const opacity = useTransform(smoothProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [1, 0.8]);

  return (
    <section ref={containerRef} id="hero" className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-[20%] left-[10%] w-64 h-64 bg-game-primary/20 blur-[100px] animate-pulse" />
        <div className="absolute bottom-[20%] right-[10%] w-64 h-64 bg-game-secondary/20 blur-[100px] animate-pulse delay-700" />
        <div className="absolute top-[40%] right-[30%] w-48 h-48 bg-game-orange/10 blur-[80px] animate-pulse delay-1000" />
        
        <div className="absolute inset-0 opacity-[0.07]" 
             style={{ 
               backgroundImage: 'linear-gradient(theme("colors.game-primary") 1px, transparent 1px), linear-gradient(90deg, theme("colors.game-primary") 1px, transparent 1px)', 
               backgroundSize: '80px 80px' 
             }} />
      </div>

      <motion.div 
        style={{ y: textY, opacity, scale }}
        className="z-10 text-center px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 inline-block px-6 py-2 border-2 border-game-lime/50 text-game-lime font-pixel text-[10px] bg-game-bg/80 backdrop-blur-md shadow-[0_0_15px_rgba(162,255,0,0.3)]"
        >
          [ MISSION_AVAILABILITY: ONLINE ]
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, letterSpacing: "-0.05em" }}
          animate={{ opacity: 1, letterSpacing: "0em" }}
          transition={{ duration: 1, ease: "circOut" }}
          className="text-6xl md:text-8xl lg:text-9xl mb-8 leading-none tracking-tighter"
        >
          <span className="text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">ENGINEERING</span> <br />
          <span className="text-game-primary drop-shadow-[0_0_30px_rgba(0,245,255,0.6)]">PIXELS</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="max-w-2xl mx-auto mb-14 text-xl md:text-2xl text-white/70 font-mono tracking-tight"
        >
          Transforming complex code into <span className="text-game-secondary">vibrant</span> digital worlds.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap justify-center gap-8"
        >
          <button className="game-button px-10 py-5 text-sm group glow-primary">
            EXPLORE_THE_HUB
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-10 py-5 border-4 border-game-orange/30 font-pixel text-[10px] text-game-orange hover:border-game-orange hover:bg-game-orange hover:text-white transition-all shadow-[0_0_15px_rgba(255,157,0,0.2)]">
            VIEW_METRICS
          </button>
        </motion.div>
      </motion.div>

      {/* Parallax Floating Particles */}
      <FloatingParticle delay={0} x="10%" y="20%" color="theme('colors.game-primary')" />
      <FloatingParticle delay={1} x="85%" y="15%" color="theme('colors.game-secondary')" />
      <FloatingParticle delay={2} x="15%" y="75%" color="theme('colors.game-orange')" />
      <FloatingParticle delay={0.5} x="75%" y="80%" color="theme('colors.game-lime')" />

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
      >
        <span className="text-[8px] font-pixel">PULL_DOWN_FOR_DATA</span>
        <div className="w-[2px] h-12 bg-gradient-to-b from-game-primary to-transparent" />
      </motion.div>
    </section>
  );
}

function FloatingParticle({ delay, x, y, color }: { delay: number; x: string; y: string; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ 
        opacity: [0, 0.5, 0],
        y: ["0%", "-100%"]
      }}
      transition={{ 
        duration: 5, 
        repeat: Infinity, 
        delay,
        ease: "linear"
      }}
      className="absolute w-2 h-2"
      style={{ left: x, top: y, backgroundColor: color }}
    />
  );
}

