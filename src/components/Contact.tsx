/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Send, Twitter, Github, Linkedin, Terminal, Shield } from "lucide-react";
import RevealText from "./RevealText";
import type { ReactNode } from "react";

export default function Contact() {
  return (
    <section id="contact" className="py-48 px-6 bg-[#050110] relative overflow-hidden text-white">
      {/* Background colorful glows */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-game-primary/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-game-secondary/10 blur-[150px] rounded-full animate-pulse delay-1000" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 mb-12 px-6 py-2 border-2 border-game-lime/40 bg-game-lime/10 shadow-[0_0_15px_rgba(162,255,0,0.2)]"
        >
          <div className="w-2 h-2 bg-game-lime animate-pulse" />
          <span className="font-pixel text-[10px] text-game-lime">FINAL_BOSS_LEVEL: CONTACT</span>
        </motion.div>

        <h2 className="text-6xl md:text-9xl mb-12 tracking-tighter drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">
          <RevealText text="READY_FOR_MISSION" />
        </h2>
        
        <p className="text-2xl font-mono text-white/60 mb-20 max-w-2xl mx-auto leading-relaxed">
          The server is open for <span className="text-game-orange drop-shadow-[0_0_8px_rgba(255,157,0,0.4)]">legendary</span> collaborations. <br />
          Send a request to <span className="text-game-primary drop-shadow-[0_0_8px_rgba(0,245,255,0.4)]">initialize</span> the next project.
        </p>

        <div className="flex flex-col md:flex-row gap-8 justify-center items-center mb-32">
          <button className="game-button px-16 py-8 text-xl flex items-center gap-4 group hover:bg-white transition-all glow-primary">
            <Send className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            START_COMMS
          </button>
          
          <div className="flex gap-4">
            <SocialLink href="#" icon={<Twitter />} color="theme('colors.game-primary')" />
            <SocialLink href="#" icon={<Github />} color="theme('colors.white')" />
            <SocialLink href="#" icon={<Linkedin />} color="theme('colors.game-secondary')" />
          </div>
        </div>

        {/* System Logs Footer */}
        <div className="grid md:grid-cols-3 gap-12 text-left bg-white/5 p-12 border-4 border-white/10 backdrop-blur-md relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-game-primary/5 to-game-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          
          <div className="space-y-4 relative z-10">
            <div className="flex items-center gap-2 font-pixel text-[10px] text-game-primary">
              <Terminal className="w-3 h-3" />
              <span>TERMINAL_OUTPUT</span>
            </div>
            <div className="font-mono text-[10px] text-white/40 space-y-1">
              <p>{`> Connecting to relay...`}</p>
              <p className="text-game-lime">{`> Success: Ninjahamara v1.0.4`}</p>
              <p className="text-game-orange">{`> Status: Mission Ready`}</p>
            </div>
          </div>

          <div className="space-y-4 relative z-10">
            <div className="flex items-center gap-2 font-pixel text-[10px] text-game-secondary">
              <Shield className="w-3 h-3" />
              <span>SEC_STATUS</span>
            </div>
            <div className="font-mono text-[10px] text-white/40">
              <p>ENCRYPTION: <span className="text-white">256-BIT_AES</span></p>
              <p>NODE: <span className="text-game-primary">GLOBAL_SOUTH</span></p>
              <p>LATENCY: <span className="text-game-lime">0.02ms</span></p>
            </div>
          </div>

          <div className="flex flex-col justify-between items-end relative z-10">
            <div className="text-right">
              <div className="font-pixel text-[10px] text-white/20">CURRENT_TIME</div>
              <div className="font-mono text-xl text-game-orange">{new Date().toLocaleTimeString()}</div>
            </div>
            <span className="font-pixel text-[8px] opacity-20">© 2026_ARCADE_ENGINE</span>
          </div>
        </div>
      </div>

      {/* Extreme Background Grid Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.02]" 
        style={{ 
          backgroundImage: `linear-gradient(theme('colors.game-primary') 1px, transparent 1px), linear-gradient(90deg, theme('colors.game-primary') 1px, transparent 1px)`,
          backgroundSize: '100px 100px'
        }} 
      />
    </section>
  );
}

function SocialLink({ href, icon, color = "white" }: { href: string; icon: React.ReactNode; color?: string }) {
  return (
    <motion.a 
      whileHover={{ y: -5, borderColor: color, color: color }}
      href={href}
      className="w-20 h-20 flex items-center justify-center border-4 border-white/10 bg-white/5 text-white/40 transition-all"
    >
      {icon}
    </motion.a>
  );
}
