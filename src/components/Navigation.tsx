/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, useMotionValueEvent, useSpring } from "motion/react";
import { Terminal, Gamepad2, User, Mail, ShieldAlert } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  const [syncProgress, setSyncProgress] = useState(0);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    setSyncProgress(Math.floor(latest * 100));
  });

  const navItems = [
    { name: "START", icon: <Gamepad2 className="w-4 h-4" />, href: "#hero" },
    { name: "DATA", icon: <Terminal className="w-4 h-4" />, href: "#projects" },
    { name: "SPECS", icon: <User className="w-4 h-4" />, href: "#about" },
    { name: "COMMS", icon: <Mail className="w-4 h-4" />, href: "#contact" },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 w-full z-50 bg-game-bg/60 backdrop-blur-xl border-b-2 border-white/5 px-8 py-6 flex justify-between items-center"
    >
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-game-primary/20 flex items-center justify-center border-2 border-game-primary group cursor-pointer">
          <ShieldAlert className="text-game-primary group-hover:scale-110 transition-transform" />
        </div>
        <div className="flex flex-col">
          <span className="font-pixel text-xs tracking-tighter text-white">ARCADE_OS</span>
          <span className="text-[8px] font-mono text-game-primary">CORE_SYSTEM: STABLE</span>
        </div>
      </div>

      <div className="hidden md:flex gap-12">
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="flex items-center gap-2 font-pixel text-[8px] text-white/50 hover:text-game-secondary transition-colors group relative"
          >
            <span className="absolute -left-4 opacity-0 group-hover:opacity-100 transition-opacity text-game-secondary">{`>`}</span>
            {item.name}
          </a>
        ))}
      </div>

      <div className="flex gap-8 items-center">
        <div className="flex flex-col items-end gap-1">
          <div className="flex justify-between w-32 font-pixel text-[6px] opacity-40">
            <span>HP</span>
            <motion.span>{`100%`}</motion.span>
          </div>
          <div className="w-32 h-2 bg-white/5 border border-white/10 p-0.5">
            <motion.div 
              style={{ width: "100%" }}
              className="h-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" 
            />
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <div className="flex justify-between w-32 font-pixel text-[6px] opacity-40">
            <span>DATA_SYNC</span>
            <motion.span>{syncProgress}%</motion.span>
          </div>
          <div className="w-32 h-2 bg-white/5 border border-white/10 p-0.5">
            <motion.div 
              style={{ width: `${syncProgress}%` }}
              className="h-full bg-game-primary shadow-[0_0_10px_theme('colors.game-primary')]" 
            />
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

