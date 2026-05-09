/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ExternalLink, Github, Code2, Cpu } from "lucide-react";

interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  color: string;
  stats: { level: number; tech: string; duration: string };
}

const PROJECTS: Project[] = [
  {
    id: "bidsphere",
    title: "BIDSPHERE",
    description: "High-octane real-time bidding infrastructure. Engineered with low-latency sockets for sub-100ms synchronization across thousands of concurrent clients. Features a predictive auto-bidder engine.",
    tags: ["React", "Redis", "WebSockets"],
    image: "https://picsum.photos/seed/bids/800/800",
    color: "#00f5ff",
    stats: { level: 95, tech: "HIGH_AVAILABILITY", duration: "6_MONTHS" }
  },
  {
    id: "handsign",
    title: "SIGN_RECO",
    description: "Advanced AI vision module for American Sign Language translation. Utilizing custom neural network architectures to interpret complex kinetic gestures via standard webcams.",
    tags: ["TensorFlow", "Python", "React"],
    image: "https://picsum.photos/seed/ai/800/800",
    color: "#ff00ff",
    stats: { level: 88, tech: "COMPUTER_VISION", duration: "1_YEAR" }
  },
  {
    id: "carsim",
    title: "NEON_DRIVE",
    description: "Neural network driving simulation. Autonomous agents navigate procedurally generated synthwave cityscapes using reinforcement learning and genetic pathfinding algorithms.",
    tags: ["Neural Nets", "Canvas", "JS"],
    image: "https://picsum.photos/seed/neon/800/800",
    color: "#7000ff",
    stats: { level: 92, tech: "RL_AGENTS", duration: "4_MONTHS" }
  }
];

export default function ScrollingProjects() {
  return (
    <section id="projects" className="relative px-6">
      <div className="max-w-6xl mx-auto py-32">
        <div className="mb-24 space-y-4">
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "100px" }}
            className="h-1 bg-game-primary shadow-[0_0_10px_theme('colors.game-primary')]" 
          />
          <h2 className="text-5xl md:text-7xl lg:text-8xl tracking-tighter">PROJECT_LOG</h2>
          <p className="text-white/40 font-mono">SELECTED_MISSIONS_AND_DEVELOPMENT_LOGS</p>
        </div>

        <div className="space-y-[30vh]">
          {PROJECTS.map((project, i) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={i} 
              total={PROJECTS.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const ProjectCard: React.FC<{ project: Project; index: number; total: number }> = ({ project, index }) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "start start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 40,
    damping: 20,
    restDelta: 0.001
  });

  const scale = useTransform(smoothProgress, [0, 1], [0.8, 1]);
  const opacity = useTransform(smoothProgress, [0, 1], [0, 1]);
  const rotateX = useTransform(smoothProgress, [0, 1], [15, 0]);

  return (
    <div ref={container} className="relative w-full mb-32">
      <div className="sticky top-[15vh] w-full" style={{ perspective: "1000px" }}>
        <motion.div 
          style={{ scale, opacity, rotateX, transformOrigin: "bottom" }}
          className="pixel-card group overflow-hidden will-change-transform"
        >
          <div className="grid lg:grid-cols-2 gap-16 p-4 md:p-12">
          {/* Visual Column: The Vintage Monitor */}
          <div className="relative group/monitor">
            {/* Monitor Frame Hardware */}
            <div className="monitor-frame aspect-square">
              {/* Vents on top */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-2 opacity-20">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="w-8 h-1 bg-black rounded-full" />
                ))}
              </div>

              {/* The actual screen */}
              <div className="monitor-screen h-full border-[8px] border-black/40">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover filter contrast-125 saturate-150 transition-all duration-700 scale-110 group-hover/monitor:scale-100"
                  referrerPolicy="no-referrer"
                />
                
                {/* CRT Overlays inside the monitor */}
                <div className="absolute inset-0 bg-game-bg/10 mix-blend-overlay pointer-events-none" />
                <div className="absolute inset-0 monitor-glass" />
                
                {/* Scanline Effect specifically for the monitor */}
                <div className="absolute inset-0 opacity-[0.15] pointer-events-none"
                  style={{ backgroundImage: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))', backgroundSize: '100% 3px, 3px 100%' }} />

                <div className="absolute top-8 left-8 font-pixel text-[8px] flex flex-col gap-1 z-20">
                  <span className="bg-game-bg/90 px-2 py-1 flex items-center gap-2" style={{ color: project.color }}>
                    <div className="w-1.5 h-1.5 bg-current animate-pulse" />
                    SIGNAL_DETECTED
                  </span>
                  <span className="bg-game-bg/90 px-2 py-1 text-white/50">FRQ: 60Hz</span>
                </div>
              </div>

              {/* Hardware Controls (Bottom) */}
              <div className="absolute bottom-4 left-0 right-0 px-12 flex justify-between items-center h-12">
                <div className="flex gap-4">
                  <div className="w-3 h-3 rounded-full bg-black shadow-inner" />
                  <div className="w-3 h-3 rounded-full bg-black shadow-inner" />
                  <div className="w-3 h-3 rounded-full bg-black shadow-inner" />
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-[6px] font-pixel text-white/20">PWR</div>
                  <div className="w-3 h-3 rounded-full animate-pulse shadow-[0_0_8px_currentcolor]" style={{ backgroundColor: project.color, color: project.color }} />
                </div>
              </div>
            </div>

            {/* Glowing reflection on floor */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-8 blur-3xl opacity-20 pointer-events-none" style={{ backgroundColor: project.color }} />
          </div>

          {/* Info Column */}
          <div className="flex flex-col justify-center">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 border-4 border-white/10 flex items-center justify-center transition-colors group-hover:border-current group-hover:bg-white/5" style={{ color: project.color }}>
                  <Cpu className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-[10px] font-pixel mb-1 opacity-50" style={{ color: project.color }}>METADATA_SRC: {project.stats.tech}</div>
                  <h3 className="text-4xl md:text-5xl lg:text-7xl tracking-tighter group-hover:text-current transition-colors" style={{ color: project.color }}>{project.title}</h3>
                </div>
              </div>
              <div className="text-right hidden md:block">
                <div className="text-[10px] font-pixel text-white/30">RUNTIME</div>
                <div className="text-xl font-mono" style={{ color: project.color }}>{project.stats.duration}</div>
              </div>
            </div>

            <p className="text-xl text-white/60 mb-10 leading-relaxed font-mono">
              {project.description}
            </p>

            {/* Performance Stats */}
            <div className="grid grid-cols-2 gap-8 mb-12">
              <div className="space-y-4">
                <div className="flex justify-between text-[10px] font-pixel opacity-70">
                  <span>COMPLEXITY</span>
                  <span style={{ color: project.color }}>{project.stats.level}%</span>
                </div>
                <div className="h-3 bg-white/5 border-2 border-white/10 p-0.5">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${project.stats.level}%` }}
                    className="h-full" 
                    style={{ backgroundColor: project.color, boxShadow: `0 0 10px ${project.color}` }}
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between text-[10px] font-pixel opacity-70">
                  <span>STABILITY</span>
                  <span className="text-game-lime">98%</span>
                </div>
                <div className="h-3 bg-white/5 border-2 border-white/10 p-0.5">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '98%' }}
                    className="h-full bg-game-lime"
                    style={{ boxShadow: `0 0 10px theme('colors.game-lime')` }}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-auto">
              <button className="game-button px-8 py-5 group group-hover:bg-white transition-colors" style={{ boxShadow: `4px 4px 0px ${project.color}` }}>
                <Code2 className="w-5 h-5" />
                EXTRACT_SOURCE
              </button>
              <button className="p-4 border-4 border-white/10 hover:border-current hover:text-current transition-all" style={{ color: project.color }}>
                <ExternalLink className="w-6 h-6" />
              </button>
              <button className="p-4 border-4 border-white/10 hover:border-white hover:text-white transition-all">
                <Github className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Card Number Overlay */}
        <div className="absolute top-4 right-8 text-9xl font-pixel opacity-[0.03] select-none pointer-events-none">
          0{index + 1}
        </div>
      </motion.div>
      </div>
    </div>
  );
};
