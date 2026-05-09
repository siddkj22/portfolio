/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import ScrollingProjects from "./components/ScrollingProjects";
import About from "./components/About";
import Contact from "./components/Contact";
import CRTOverlay from "./components/CRTOverlay";

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative bg-game-bg text-white overflow-x-hidden selection:bg-game-primary selection:text-game-bg cursor-none">
      <CRTOverlay />
      <Navigation />
      
      {/* Custom Crosshair Cursor */}
      <motion.div 
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[100] mix-blend-difference hidden md:block"
        animate={{ x: mousePos.x - 16, y: mousePos.y - 16 }}
        transition={{ type: "spring", damping: 20, stiffness: 400, mass: 0.5 }}
      >
        <div className="w-full h-full relative">
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-game-primary" />
          <div className="absolute top-0 left-1/2 w-[2px] h-full bg-game-primary" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white shadow-[0_0_10px_theme('colors.game-primary')]" />
        </div>
      </motion.div>

      <main className="relative z-10">
        <Hero />
        <div className="relative">
          <ScrollingProjects />
        </div>
        <About />
        <Contact />
      </main>

      {/* Global Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-game-primary z-[60] origin-left shadow-[0_0_10px_theme('colors.game-primary')]"
        style={{ scaleX }}
      />
      
      <footer className="py-12 text-center bg-[#050110] border-t border-white/5 font-pixel text-[8px] opacity-30">
        SYSTEM STATUS: ONLINE // BUILD VERSION 1.0.4
      </footer>
    </div>
  );
}


