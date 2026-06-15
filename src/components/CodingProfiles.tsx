'use client';

import { motion } from 'framer-motion';
import { Code2, GitBranch, Shield, ArrowUpRight } from 'lucide-react';
import Magnetic from './Magnetic';

interface ProfileCard {
  name: string;
  url: string;
  username?: string;
  icon: any;
  color: string;
  accentColor: string;
  detailLabel?: string;
  detailValue?: string;
}

export default function CodingProfiles() {
  const profiles: ProfileCard[] = [
    {
      name: 'GitHub',
      username: 'sivasai37',
      url: 'https://github.com/sivasai37',
      icon: GitBranch,
      color: '#a855f7', // Purple
      accentColor: 'rgba(168, 85, 247, 0.1)',
      detailLabel: 'Profile',
      detailValue: 'sivasai37'
    },
    {
      name: 'LeetCode',
      username: 'mokara_siva',
      url: 'https://leetcode.com/mokara_siva',
      icon: Code2,
      color: '#eab308', // Yellow
      accentColor: 'rgba(234, 179, 8, 0.1)',
      detailLabel: 'Problems Solved',
      detailValue: '700+ DSA Problems'
    },
    {
      name: 'GeeksforGeeks',
      url: 'https://www.geeksforgeeks.org/user/mokarasivasai',
      icon: Shield,
      color: '#22c55e', // Green
      accentColor: 'rgba(34, 197, 94, 0.1)',
      detailLabel: 'Profile',
      detailValue: 'mokarasivasai'
    },
  ];

  return (
    <section id="profiles" className="relative min-h-[70vh] w-full py-28 px-6 md:px-12 bg-black">
      {/* Top boundary separator */}
      <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      
      {/* Dynamic background glow */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        
        {/* Title */}
        <div className="text-center mb-20">
          <span className="text-xs font-semibold tracking-widest text-indigo-400 uppercase">Coding Profiles</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mt-3">Verified Platforms</h2>
          <p className="text-sm text-zinc-400 mt-4 max-w-sm mx-auto">
            Direct access to official profiles, solved problems, and repositories.
          </p>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {profiles.map((profile, idx) => {
            const Icon = profile.icon;

            return (
              <motion.div
                key={profile.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="glass-panel rounded-3xl p-8 flex flex-col justify-between border-beam-container min-h-[300px] group relative"
              >
                {/* Border Beam hover indicator */}
                <div
                  className="border-beam"
                  style={{
                    '--beam-size': '120px',
                    '--beam-duration': '6s',
                    background: `linear-gradient(to right, ${profile.color}, transparent)`,
                  } as any}
                />

                {/* Card Header */}
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className="h-12 w-12 rounded-2xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-105"
                      style={{
                        backgroundColor: profile.accentColor,
                        borderColor: `${profile.color}20`,
                      }}
                    >
                      <Icon className="h-5 w-5" style={{ color: profile.color }} />
                    </div>

                    <Magnetic>
                      <a
                        href={profile.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </Magnetic>
                  </div>

                  <h3 className="text-2xl font-bold text-white mt-6 group-hover:text-indigo-200 transition-colors">
                    {profile.name}
                  </h3>
                  
                  {profile.username && (
                    <p className="text-sm text-zinc-550 font-mono mt-1 select-all">
                      @{profile.username}
                    </p>
                  )}
                </div>

                {/* Profile Stats / Data Info */}
                <div className="mt-8 border-t border-zinc-900 pt-6">
                  {profile.detailLabel && profile.detailValue && (
                    <div className="flex flex-col">
                      <span className="text-[10px] text-zinc-500 uppercase font-semibold tracking-wider">
                        {profile.detailLabel}
                      </span>
                      <span className="text-base font-bold text-zinc-200 mt-1 select-none">
                        {profile.detailValue}
                      </span>
                    </div>
                  )}
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
