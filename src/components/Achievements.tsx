'use client';

import { motion } from 'framer-motion';
import { Award, Trophy, Flag, Star, Target } from 'lucide-react';
import confetti from 'canvas-confetti';

interface TimelineItem {
  id: number;
  title: string;
  subtitle: string;
  award: string;
  date: string;
  icon: any;
  color: string;
}

export default function Achievements() {
  const items: TimelineItem[] = [
    {
      id: 1,
      title: 'Data Structures and Algorithms',
      subtitle: 'LeetCode, GeeksforGeeks & Coding Platforms',
      award: '700+ DSA Problems Solved',
      date: 'Ongoing',
      icon: Target,
      color: '#a855f7', // Purple
    },
    {
      id: 2,
      title: 'Samyuktha Hackathon',
      subtitle: 'Innovation Hackathon',
      award: '1st Prize',
      date: '2025',
      icon: Trophy,
      color: '#fbbf24', // Gold
    },
    {
      id: 3,
      title: 'Citizen Hack 2025',
      subtitle: 'Civic Tech Hackathon',
      award: '2nd Place',
      date: '2025',
      icon: Award,
      color: '#94a3b8', // Silver
    },
    {
      id: 4,
      title: 'TECHNOVA',
      subtitle: 'Tech Pitch & Coding Contest',
      award: 'Top 5 Finalist',
      date: '2025',
      icon: Star,
      color: '#6366f1', // Indigo
    },
    {
      id: 5,
      title: 'Smart India Hackathon Internal',
      subtitle: 'Internal Selection Screening',
      award: '1st Prize',
      date: '2024',
      icon: Flag,
      color: '#10b981', // Emerald
    },
  ];

  const handleTriggerConfetti = (itemColor: string) => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: [itemColor, '#ffffff', '#6366f1', '#a78bfa'],
    });
  };

  return (
    <section id="achievements" className="relative min-h-screen w-full py-28 px-6 md:px-12 bg-[#09090b]">
      {/* Decorative vertical divider lines */}
      <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      
      {/* Background soft glow */}
      <div className="absolute bottom-10 right-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-violet-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        
        {/* Title */}
        <div className="text-center mb-20">
          <span className="text-xs font-semibold tracking-widest text-indigo-400 uppercase">Milestones</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mt-3">Achievements</h2>
          <p className="text-sm text-zinc-400 mt-4 max-w-sm mx-auto">
            Click on any milestone card to trigger celebrations!
          </p>
        </div>

        {/* Timeline body */}
        <div className="relative border-l border-zinc-800 md:ml-32">
          
          {items.map((item, idx) => {
            const Icon = item.icon;
            
            return (
              <div key={item.id} className="mb-16 md:mb-20 last:mb-0 relative pl-8 md:pl-12">
                
                {/* Year Badge on the Left (only md and up) */}
                <div className="hidden md:block absolute -left-36 top-1.5 text-right w-24">
                  <span className="text-sm font-mono font-bold text-zinc-650 uppercase tracking-widest">{item.date}</span>
                </div>

                {/* Outer Timeline Dot Indicator */}
                <div
                  className="absolute -left-[17px] top-1.5 h-8 w-8 rounded-full bg-zinc-950 border flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110"
                  style={{ borderColor: item.color }}
                  onClick={() => handleTriggerConfetti(item.color)}
                >
                  <Icon className="h-4.5 w-4.5" style={{ color: item.color }} />
                </div>

                {/* Achievement Card */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  onClick={() => handleTriggerConfetti(item.color)}
                  className="glass-panel glass-panel-hover rounded-3xl p-6 md:p-8 cursor-pointer select-none relative overflow-hidden group"
                >
                  {/* Subtle inner card glow color bar */}
                  <div
                    className="absolute left-0 top-0 bottom-0 w-[3px]"
                    style={{ backgroundColor: item.color }}
                  />

                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider" style={{ color: item.color }}>
                        {item.award}
                      </span>
                      <h3 className="text-xl font-bold text-white mt-1 group-hover:text-indigo-200 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-zinc-550 font-medium mt-1">{item.subtitle}</p>
                    </div>

                    {/* Compact mobile year badge */}
                    <div className="md:hidden block self-start">
                      <span className="text-xs font-mono font-bold bg-zinc-900 border border-zinc-800 text-zinc-400 px-2.5 py-0.5 rounded-full">
                        {item.date}
                      </span>
                    </div>
                  </div>
                </motion.div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
