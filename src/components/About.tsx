/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { ReactNode } from "react";
import { motion } from "motion/react";
import RevealText from "./RevealText";
import { User, Shield, Zap, Target } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-32 px-6 bg-[#050110] relative text-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-24">
          <h2 className="text-5xl md:text-8xl tracking-tighter mb-4">
            <RevealText text="DEVELOPER_DEBRIEF" />
          </h2>
          <div className="w-48 h-1 bg-game-secondary" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Bio Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="lg:col-span-2 pixel-card bg-white/5 border-white/10"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-game-primary/20 border-2 border-game-primary">
                <User className="text-game-primary" />
              </div>
              <span className="font-pixel text-[10px]">RECON_DATA // 01</span>
            </div>
            
            <p className="text-2xl md:text-3xl font-mono text-white/80 leading-relaxed mb-12">
              A dedicated <span className="text-game-primary drop-shadow-[0_0_10px_rgba(0,245,255,0.4)]">systems architect</span> and <span className="text-game-secondary drop-shadow-[0_0_10px_rgba(255,0,255,0.4)]">game developer</span>. I specialize in bridging the gap between high-performance backends and delightful frontend experiences.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 border-t border-white/10 pt-12">
              <Stat label="LEVEL" value="24" color="theme('colors.game-lime')" />
              <Stat label="EXP" value="8.5K" color="theme('colors.game-orange')" />
              <Stat label="CLASS" value="FULL_STACK" color="theme('colors.game-primary')" />
            </div>
          </motion.div>

          {/* Skill Bento Cards */}
          <div className="space-y-8">
            <SkillCard icon={<Shield />} title="SECURITY" tags={["OAuth", "JWT", "Encryption"]} color="theme('colors.game-primary')" />
            <SkillCard icon={<Zap />} title="PERFORMANCE" tags={["Redis", "Web Workers", "WASM"]} color="theme('colors.game-orange')" />
            <SkillCard icon={<Target />} title="PRECISION" tags={["TypeScript", "Rust", "Unit Testing"]} color="theme('colors.game-lime')" />
          </div>
        </div>

        {/* Tech Stack Marquee (Static simulation with motion) */}
        <div className="mt-24 overflow-hidden border-y border-white/10 py-12">
          <div className="flex gap-24 font-pixel text-xs text-white/20 whitespace-nowrap">
            {[...Array(10)].map((_, i) => (
              <span key={i} className="hover:text-game-secondary transition-colors cursor-default">
                REACT // NODE.JS // <span className="text-game-orange">THREE.JS</span> // TAILWIND // <span className="text-game-lime">DOCKER</span> // UNITY // <span className="text-game-primary">C#</span> // PIXEL ART
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-[8px] font-pixel text-white/30 mb-2">{label}</span>
      <span className="text-2xl font-mono" style={{ color }}>{value}</span>
      <div className="mt-2 w-12 h-1" style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }} />
    </div>
  );
}

function SkillCard({ icon, title, tags, color }: { icon: React.ReactNode; title: string; tags: string[]; color: string }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.02)" }}
      className="pixel-card bg-game-bg border-white/10 p-6 transition-colors group"
      style={{ boxShadow: `6px 6px 0px ${color}22` }}
    >
      <div className="flex items-center gap-3 mb-4 text-white">
        <div style={{ color }}>{icon}</div>
        <h4 className="font-pixel text-[10px] group-hover:text-white transition-colors" style={{ color: `${color}cc` }}>{title}</h4>
      </div>
      <div className="flex flex-wrap gap-2">
        {tags.map(tag => (
          <span key={tag} className="text-[8px] font-mono border border-white/10 px-2 py-1 text-white/40 group-hover:text-white group-hover:border-white/30 transition-all">
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
