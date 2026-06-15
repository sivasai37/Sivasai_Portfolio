'use client';

import { Code, Server, Database, Brain, Wrench } from 'lucide-react';

interface SkillItem {
  name: string;
  desc: string;
}

interface CategoryGroup {
  name: string;
  icon: any;
  color: string;
  glow: string;
  spanClass: string;
  skills: SkillItem[];
}

export default function Skills() {
  const categories: CategoryGroup[] = [
    {
      name: 'Frontend',
      icon: Code,
      color: '#6366f1', // Indigo
      glow: 'rgba(99, 102, 241, 0.03)',
      spanClass: 'md:col-span-1',
      skills: [
        { name: 'React', desc: 'Modern UI library for web interfaces' },
        { name: 'Next.js', desc: 'React framework for production apps' },
        { name: 'TypeScript', desc: 'Strongly typed superset of JavaScript' },
        { name: 'JavaScript', desc: 'Core dynamic programming language of the web' },
        { name: 'Tailwind CSS', desc: 'Utility-first CSS styling framework' },
      ],
    },
    {
      name: 'Backend',
      icon: Server,
      color: '#8b5cf6', // Violet
      glow: 'rgba(139, 92, 246, 0.03)',
      spanClass: 'md:col-span-1',
      skills: [
        { name: 'Node.js', desc: 'V8-powered asynchronous server runtime' },
        { name: 'Express.js', desc: 'Minimalist web framework for Node.js APIs' },
        { name: 'REST APIs', desc: 'Architectural style for web service endpoints' },
        { name: 'Authentication', desc: 'JWT and Session based login architectures' },
        { name: 'WebSockets', desc: 'Low-latency bi-directional network communication' },
      ],
    },
    {
      name: 'Problem Solving',
      icon: Brain,
      color: '#10b981', // Emerald
      glow: 'rgba(16, 185, 129, 0.03)',
      spanClass: 'md:col-span-1',
      skills: [
        { name: 'Arrays', desc: 'Contiguous linear data structures' },
        { name: 'Graphs', desc: 'Non-linear interconnected node configurations' },
        { name: 'Dynamic Programming', desc: 'Algorithmic optimization using subproblems' },
        { name: 'Trees', desc: 'Hierarchical parent-child node structures' },
        { name: 'Binary Search', desc: 'Logarithmic sorted list lookup algorithm' },
      ],
    },
    {
      name: 'Database',
      icon: Database,
      color: '#06b6d4', // Cyan
      glow: 'rgba(6, 182, 212, 0.03)',
      spanClass: 'md:col-span-1',
      skills: [
        { name: 'MongoDB', desc: 'Scalable document-oriented NoSQL database' },
        { name: 'SQL', desc: 'Relational database querying and schemas' },
        { name: 'Prisma', desc: 'Type-safe Node.js & TypeScript ORM' },
      ],
    },
    {
      name: 'Tools',
      icon: Wrench,
      color: '#f43f5e', // Rose
      glow: 'rgba(244, 63, 94, 0.03)',
      spanClass: 'md:col-span-2',
      skills: [
        { name: 'Git', desc: 'Distributed version control system' },
        { name: 'GitHub', desc: 'Platform for code hosting & collaboration' },
        { name: 'Postman', desc: 'API client for service integration testing' },
        { name: 'VS Code', desc: 'Premium extensible code editor & IDE' },
      ],
    },
  ];

  return (
    <section id="skills" className="relative min-h-screen w-full py-28 px-6 md:px-12 bg-black flex flex-col justify-center items-center overflow-hidden">
      {/* Subtle background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[500px] w-[600px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto flex flex-col items-center">
        
        {/* Section Title */}
        <div className="text-center mb-16 relative z-10">
          <span className="text-xs font-semibold tracking-widest text-indigo-400 uppercase">Expertise</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mt-3">Skills & Technologies</h2>
          <p className="text-sm text-zinc-450 mt-4 max-w-sm mx-auto">
            Hover over any card badge to reveal capability descriptions and detail contexts.
          </p>
        </div>

        {/* Categories Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full relative z-10">
          {categories.map((cat) => {
            const Icon = cat.icon;

            return (
              <div
                key={cat.name}
                className={`${cat.spanClass} glass-panel rounded-3xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-300 hover:border-zinc-800 hover:bg-zinc-950/40`}
              >
                {/* Subtle backlighting glow on hover */}
                <div
                  className="absolute inset-0 opacity-15 pointer-events-none bg-radial transition-all duration-500"
                  style={{ backgroundImage: `radial-gradient(circle at 50% 30%, ${cat.color}22, transparent 60%)` }}
                />

                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3.5 mb-6 border-b border-zinc-900/60 pb-4">
                    <div
                      className="h-10 w-10 rounded-xl flex items-center justify-center border"
                      style={{
                        backgroundColor: `${cat.color}0a`,
                        borderColor: `${cat.color}25`,
                      }}
                    >
                      <Icon className="h-5 w-5" style={{ color: cat.color }} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white tracking-wide">
                        {cat.name}
                      </h3>
                    </div>
                  </div>

                  {/* Skills badges list */}
                  <div className="flex flex-wrap gap-3">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="relative group/pill cursor-pointer select-none"
                      >
                        <div
                          className="rounded-full px-4 py-2 text-xs font-semibold text-zinc-350 bg-zinc-950/80 border border-zinc-900/80 transition-all duration-300 hover:scale-105 hover:text-white"
                          style={{
                            // Custom border highlighting on hover
                            ['--hover-border' as any]: cat.color,
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = cat.color;
                            e.currentTarget.style.boxShadow = `0 0 12px ${cat.color}25`;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = '';
                            e.currentTarget.style.boxShadow = '';
                          }}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{
                                backgroundColor: cat.color,
                                boxShadow: `0 0 8px ${cat.color}`,
                              }}
                            />
                            <span>{skill.name}</span>
                          </div>
                        </div>

                        {/* CSS Tooltip */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3.5 py-2 rounded-xl border border-zinc-850 bg-zinc-950/95 text-xs text-zinc-400 font-medium whitespace-nowrap opacity-0 pointer-events-none group-hover/pill:opacity-100 transition-opacity duration-200 z-50 shadow-2xl">
                          <div className="font-bold text-white mb-0.5">{skill.name}</div>
                          <div className="text-[9px] opacity-75 uppercase tracking-wider" style={{ color: cat.color }}>
                            {cat.name}
                          </div>
                          <div className="mt-1.5 text-[11px] text-zinc-500 border-t border-zinc-900/60 pt-1 leading-normal font-light">
                            {skill.desc}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
