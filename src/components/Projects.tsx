'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, CheckCircle2, Image as ImageIcon, Users, Activity, Eye } from 'lucide-react';
import { GithubIcon } from './Icons';
import Magnetic from './Magnetic';

interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  features: string[];
  github: string;
  demo: string;
}

export default function Projects() {
  const projects: Project[] = [
    {
      id: 0,
      title: 'Collaborative Drawing Application',
      description: 'A real-time collaborative drawing platform that enables multiple users to draw simultaneously on a shared canvas.',
      techStack: ['Next.js', 'Node.js', 'Express.js', 'WebSockets'],
      features: [
        'Real-time synchronization',
        'Room-based collaboration',
        'Shared canvas',
        'Multi-user support'
      ],
      github: 'https://github.com/sivasai37/ExcailDraw',
      demo: 'Add Live Demo URL'
    },
    {
      id: 1,
      title: 'Civic Connect',
      description: 'Civic Connect is a smart digital platform that allows citizens to report civic issues such as potholes, garbage dumps, water leaks, and broken streetlights through web and mobile interfaces. Users can upload images, provide GPS location, and describe issues through text or voice. The platform uses machine learning to identify spam complaints, categorize issues automatically, and prioritize them based on urgency. Verified complaints are routed to the appropriate municipal department through an admin dashboard. Departments can upload proof-of-resolution images and update complaint status, allowing citizens to track progress. The system also includes a gamification mechanism where users earn points for reporting valid issues, encouraging civic participation.',
      techStack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Machine Learning'],
      features: [
        'Complaint reporting',
        'GPS location support',
        'Image uploads',
        'Admin dashboard',
        'Complaint tracking',
        'Issue categorization',
        'Priority detection',
        'Gamification system'
      ],
      github: 'https://github.com/sivasai37/issue-reporting',
      demo: 'https://issue-reporting-pi.vercel.app'
    }
  ];

  // Active tabs for Overview vs Architecture per project
  const [activeTabs, setActiveTabs] = useState<{ [key: number]: 'details' | 'architecture' }>({
    0: 'details',
    1: 'details'
  });

  const toggleTab = (projectId: number, tab: 'details' | 'architecture') => {
    setActiveTabs(prev => ({ ...prev, [projectId]: tab }));
  };

  // Active step for Civic Connect pipeline loop
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep(prev => (prev + 1) % 10);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const civicConnectSteps = [
    { name: 'Citizen', desc: 'User reports local civic issue', color: '#10b981' },
    { name: 'Submit Complaint', desc: 'Details sent to Node/Express API', color: '#3b82f6' },
    { name: 'Image + GPS', desc: 'Metadata & coordinates uploaded', color: '#3b82f6' },
    { name: 'ML Sorting', desc: 'AI filters spam & tags category', color: '#8b5cf6' },
    { name: 'Priority Detect', desc: 'Severity rating set automatically', color: '#8b5cf6' },
    { name: 'Admin Panel', desc: 'Moderators review verified ticket', color: '#f59e0b' },
    { name: 'Dept Assign', desc: 'Routed to correct municipal desk', color: '#f59e0b' },
    { name: 'Resolution', desc: 'Service workers upload final proof', color: '#14b8a6' },
    { name: 'Status Update', desc: 'DB updated to Resolved status', color: '#14b8a6' },
    { name: 'Notification', desc: 'Citizen notified of closed ticket', color: '#10b981' },
  ];

  return (
    <section id="projects" className="relative min-h-screen w-full py-28 px-6 md:px-12 bg-[#09090b]">
      {/* Decorative gradient divider line */}
      <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <span className="text-xs font-semibold tracking-widest text-indigo-400 uppercase">Featured Work</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mt-3">Projects Showcase</h2>
        </div>

        {/* Scrollable list of projects */}
        <div className="flex flex-col gap-24">
          {projects.map((project) => {
            const isProject1 = project.id === 0;
            const currentTab = activeTabs[project.id] || 'details';

            return (
              <div
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-b border-zinc-900 pb-16 last:border-b-0 last:pb-0"
              >
                {/* Left Column - Details & Architecture (7 Cols) */}
                <div className="lg:col-span-7 flex flex-col justify-between glass-panel rounded-3xl p-8 md:p-10 border-beam-container">
                  {/* Animated border beam overlay */}
                  <div className="border-beam" style={{ '--beam-size': '200px', '--beam-duration': '10s' } as React.CSSProperties} />

                  <div>
                    {/* Tabs for Case Study info */}
                    <div className="flex gap-4 border-b border-zinc-850 pb-4 mb-6">
                      <button
                        onClick={() => toggleTab(project.id, 'details')}
                        className={`text-sm font-semibold transition-all relative ${
                          currentTab === 'details' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
                        }`}
                      >
                        Overview
                        {currentTab === 'details' && (
                          <motion.div layoutId={`tab-underline-${project.id}`} className="absolute -bottom-[17px] left-0 right-0 h-[2px] bg-indigo-500" />
                        )}
                      </button>
                      <button
                        onClick={() => toggleTab(project.id, 'architecture')}
                        className={`text-sm font-semibold transition-all relative ${
                          currentTab === 'architecture' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
                        }`}
                      >
                        Architecture
                        {currentTab === 'architecture' && (
                          <motion.div layoutId={`tab-underline-${project.id}`} className="absolute -bottom-[17px] left-0 right-0 h-[2px] bg-indigo-500" />
                        )}
                      </button>
                    </div>

                    <AnimatePresence mode="wait">
                      {currentTab === 'details' ? (
                        <motion.div
                          key={`details-${project.id}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.3 }}
                        >
                          <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
                          <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                            {project.description}
                          </p>

                          <h4 className="text-xs font-semibold uppercase text-zinc-500 tracking-wider mb-3">Key Features</h4>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                            {project.features.map((feat, fidx) => (
                              <li key={fidx} className="flex items-start gap-2 text-sm text-zinc-300">
                                <CheckCircle2 className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      ) : (
                        <motion.div
                          key={`arch-${project.id}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.3 }}
                          className="flex flex-col items-center justify-center py-4"
                        >
                          {isProject1 ? (
                            /* Collaborative Drawing SVG Architecture */
                            <svg className="w-full max-w-lg h-auto" viewBox="0 0 500 220" fill="none" xmlns="http://www.w3.org/2000/svg">
                              {/* Nodes */}
                              <rect x="20" y="70" width="100" height="40" rx="6" fill="#18181b" stroke="#3f3f46" strokeWidth="1" />
                              <text x="70" y="94" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">HTML5 Canvas</text>
                              <text x="70" y="105" fill="#a1a1aa" fontSize="8" textAnchor="middle">Pointer Events</text>

                              <rect x="190" y="70" width="120" height="60" rx="6" fill="#1e1b4b" stroke="#4f46e5" strokeWidth="1.5" />
                              <text x="250" y="95" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">WebSocket Gateway</text>
                              <text x="250" y="110" fill="#a5b4fc" fontSize="9" textAnchor="middle">Express Server</text>
                              <text x="250" y="122" fill="#818cf8" fontSize="8" textAnchor="middle">State Sync Broker</text>

                              <rect x="380" y="30" width="100" height="40" rx="6" fill="#18181b" stroke="#3f3f46" strokeWidth="1" />
                              <text x="430" y="54" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">Node Room State</text>
                              <text x="430" y="65" fill="#a1a1aa" fontSize="8" textAnchor="middle">In-Memory Sync</text>

                              <rect x="380" y="120" width="100" height="40" rx="6" fill="#18181b" stroke="#3f3f46" strokeWidth="1" />
                              <text x="430" y="144" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">Multiple Clients</text>
                              <text x="430" y="155" fill="#a1a1aa" fontSize="8" textAnchor="middle">Room Isolation</text>

                              {/* Connection Arrows */}
                              <path d="M120 90 H190" stroke="#6366f1" strokeWidth="2" strokeDasharray="4 2" />
                              <polygon points="190,90 182,86 182,94" fill="#6366f1" />

                              <path d="M310 90 C345 90, 345 50, 380 50" stroke="#a1a1aa" strokeWidth="1.5" />
                              <polygon points="380,50 372,46 372,54" fill="#a1a1aa" />

                              <path d="M310 105 C345 105, 345 140, 380 140" stroke="#a1a1aa" strokeWidth="1.5" />
                              <polygon points="380,140 372,136 372,144" fill="#a1a1aa" />
                              
                              {/* Legend */}
                              <circle cx="50" cy="190" r="4" fill="#6366f1" />
                              <text x="60" y="193" fill="#a1a1aa" fontSize="10">Bi-directional socket link</text>
                              <circle cx="210" cy="190" r="4" fill="#a1a1aa" />
                              <text x="220" y="193" fill="#a1a1aa" fontSize="10">Internal data pipeline</text>
                            </svg>
                          ) : (
                            /* Civic Connect SVG Architecture */
                            <svg className="w-full max-w-lg h-auto" viewBox="0 0 500 220" fill="none" xmlns="http://www.w3.org/2000/svg">
                              {/* Nodes */}
                              <rect x="10" y="90" width="80" height="35" rx="6" fill="#18181b" stroke="#3f3f46" strokeWidth="1" />
                              <text x="50" y="112" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">React client</text>

                              <rect x="130" y="70" width="100" height="75" rx="6" fill="#0c4a6e" stroke="#0284c7" strokeWidth="1.5" />
                              <text x="180" y="92" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">Express Server</text>
                              <text x="180" y="107" fill="#bae6fd" fontSize="8.5" textAnchor="middle">Complaint Endpoints</text>
                              <text x="180" y="120" fill="#bae6fd" fontSize="8.5" textAnchor="middle">ML Router Integration</text>
                              <text x="180" y="132" fill="#bae6fd" fontSize="8.5" textAnchor="middle">Gamification Rules</text>

                              <rect x="270" y="90" width="90" height="35" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1" />
                              <text x="315" y="107" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">Machine Learning</text>
                              <text x="315" y="118" fill="#cbd5e1" fontSize="7.5" textAnchor="middle">Spam/Priority Model</text>

                              <rect x="400" y="90" width="90" height="35" rx="6" fill="#14532d" stroke="#22c55e" strokeWidth="1" />
                              <text x="445" y="107" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">MongoDB DB</text>
                              <text x="445" y="118" fill="#bbf7d0" fontSize="8" textAnchor="middle">Verified Tickets</text>

                              {/* Connection Arrows */}
                              <path d="M90 107 H130" stroke="#0284c7" strokeWidth="2" />
                              <polygon points="130,107 122,103 122,111" fill="#0284c7" />

                              <path d="M230 107 H270" stroke="#a1a1aa" strokeWidth="1.5" />
                              <polygon points="270,107 262,103 262,111" fill="#a1a1aa" />

                              <path d="M360 107 H400" stroke="#22c55e" strokeWidth="1.5" />
                              <polygon points="400,107 392,103 392,111" fill="#22c55e" />
                              
                              {/* Loop arrows for Async tasks */}
                              <path d="M180 65 C180 40, 220 40, 220 65" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 2" />
                              <text x="200" y="35" fill="#7dd3fc" fontSize="8" textAnchor="middle">GPS & Image Processing</text>
                            </svg>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Links and Stack Footer */}
                  <div className="border-t border-zinc-850 pt-6 mt-8 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                    {/* Tech Stack items */}
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech, tidx) => (
                        <span
                          key={tidx}
                          className="inline-flex items-center rounded-md bg-zinc-900 px-2.5 py-1 text-xs font-medium text-zinc-300 ring-1 ring-inset ring-zinc-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4">
                      {project.github === 'Add GitHub URL' ? (
                        <span className="inline-flex items-center justify-center rounded-full border border-dashed border-zinc-800 bg-zinc-950 px-3 text-[10px] font-semibold text-zinc-500">
                          Add GitHub URL
                        </span>
                      ) : (
                        <Magnetic>
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="glass-panel flex h-10 w-10 items-center justify-center rounded-full text-zinc-400 hover:text-white transition-colors"
                          >
                            <GithubIcon className="h-4 w-4" />
                          </a>
                        </Magnetic>
                      )}

                      {project.demo === 'Add Live Demo URL' ? (
                        <span className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-dashed border-zinc-800 bg-zinc-950 px-5 text-xs font-semibold text-zinc-500 select-none">
                          <span>Add Live Demo URL</span>
                        </span>
                      ) : (
                        <Magnetic>
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-white px-5 text-xs font-semibold text-black transition-all hover:bg-zinc-200"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </Magnetic>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Column - Visual Preview & System Flow (5 Cols) */}
                <div className="lg:col-span-5 glass-panel rounded-3xl p-6 md:p-8 flex flex-col justify-between overflow-hidden relative min-h-[440px]">
                  <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-indigo-500/5 blur-[50px] pointer-events-none" />
                  
                  <div className="mb-4">
                    <span className="text-[10px] font-bold tracking-wider text-indigo-400 uppercase">System Architecture</span>
                    <h4 className="text-sm font-semibold text-white mt-1">
                      {isProject1 ? 'Real-Time Collaboration Flow' : 'Complaint Resolution Flow'}
                    </h4>
                  </div>

                  {/* System Flow Diagram Container */}
                  <div className="flex-1 flex flex-col items-center justify-center bg-black/60 rounded-2xl border border-zinc-900 p-4 relative min-h-[260px]">
                    {isProject1 ? (
                      /* Collaborative Drawing - Real-Time Collaboration Flow */
                      <div className="w-full h-full flex flex-col justify-between">
                        {/* Live indicators header */}
                        <div className="flex justify-between items-center text-[10px] text-zinc-500 mb-2 border-b border-zinc-900/60 pb-2">
                          <div className="flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="font-semibold text-zinc-400">WebSocket Link Active</span>
                          </div>
                          <div className="flex items-center gap-1.5 font-mono text-[9px] text-zinc-400 bg-zinc-900/60 px-2 py-0.5 rounded-full border border-zinc-800">
                            <Users className="h-3 w-3 text-indigo-400" />
                            <span>Active Connections: 4</span>
                          </div>
                        </div>

                        {/* Responsive SVG Architecture */}
                        <svg className="w-full h-auto mt-2" viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                          {/* Pulsing glow filters */}
                          <defs>
                            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                              <feGaussianBlur stdDeviation="3" result="blur" />
                              <feComposite in="SourceGraphic" in2="blur" operator="over" />
                            </filter>
                          </defs>

                          {/* CSS for dash animations */}
                          <style dangerouslySetInnerHTML={{ __html: `
                            @keyframes dash {
                              to {
                                stroke-dashoffset: -20;
                              }
                            }
                            .flow-path {
                              stroke-dasharray: 4, 6;
                              animation: dash 1s linear infinite;
                            }
                          `}} />

                          {/* Connection Lines (Paths) */}
                          {/* User A (55,50) to Canvas Event (175,50) */}
                          <path d="M 95,50 H 135" stroke="rgba(99, 102, 241, 0.4)" strokeWidth="1.5" className="flow-path" />
                          <polygon points="135,50 128,46 128,54" fill="rgba(99, 102, 241, 0.6)" />

                          {/* Canvas Event (175,50) to WS Server (295,50) */}
                          <path d="M 215,50 H 255" stroke="rgba(99, 102, 241, 0.4)" strokeWidth="1.5" className="flow-path" />
                          <polygon points="255,50 248,46 248,54" fill="rgba(99, 102, 241, 0.6)" />

                          {/* WS Server (295,50) <-> Room Manager (425,50) (Bi-directional loop) */}
                          <path d="M 335,42 H 385" stroke="rgba(139, 92, 246, 0.4)" strokeWidth="1.5" className="flow-path" />
                          <polygon points="385,42 378,38 378,46" fill="rgba(139, 92, 246, 0.6)" />
                          
                          <path d="M 385,58 H 335" stroke="rgba(139, 92, 246, 0.4)" strokeWidth="1.5" className="flow-path" style={{ animationDirection: 'reverse' }} />
                          <polygon points="335,58 342,54 342,62" fill="rgba(139, 92, 246, 0.6)" />

                          {/* WS Server (295,50) to Broadcast Event (295,145) */}
                          <path d="M 295,75 V 120" stroke="rgba(99, 102, 241, 0.4)" strokeWidth="1.5" className="flow-path" />
                          <polygon points="295,120 291,113 299,113" fill="rgba(99, 102, 241, 0.6)" />

                          {/* Broadcast Event (295,145) to Canvas Update (175,145) */}
                          <path d="M 255,145 H 215" stroke="rgba(99, 102, 241, 0.4)" strokeWidth="1.5" className="flow-path" />
                          <polygon points="215,145 222,141 222,149" fill="rgba(99, 102, 241, 0.6)" />

                          {/* Canvas Update (175,145) to User B (55,145) */}
                          <path d="M 135,145 H 95" stroke="rgba(99, 102, 241, 0.4)" strokeWidth="1.5" className="flow-path" />
                          <polygon points="95,145 102,141 102,149" fill="rgba(99, 102, 241, 0.6)" />

                          {/* Packets traveling through the system (glowing dot) */}
                          {/* Packet 1 */}
                          <circle r="4" fill="#a855f7" filter="url(#glow)">
                            <animateMotion dur="4.5s" repeatCount="indefinite" path="M 55,50 L 175,50 L 295,50 L 425,50 L 295,50 L 295,145 L 175,145 L 55,145" />
                          </circle>
                          {/* Packet 2 (offset) */}
                          <circle r="4" fill="#6366f1" filter="url(#glow)">
                            <animateMotion dur="4.5s" begin="2.25s" repeatCount="indefinite" path="M 55,50 L 175,50 L 295,50 L 425,50 L 295,50 L 295,145 L 175,145 L 55,145" />
                          </circle>

                          {/* Node visual elements */}
                          {/* Row 1 */}
                          {/* User A */}
                          <g transform="translate(55,50)" className="cursor-pointer group/node">
                            <circle r="18" fill="#18181b" stroke="#3f3f46" strokeWidth="1" className="group-hover/node:stroke-indigo-500 group-hover/node:fill-zinc-900 transition-colors" />
                            <text dy="4" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">User A</text>
                            <title>Initial drawing actor</title>
                          </g>

                          {/* Canvas Event */}
                          <g transform="translate(175,50)" className="cursor-pointer group/node">
                            <rect x="-38" y="-14" width="76" height="28" rx="4" fill="#18181b" stroke="#3f3f46" strokeWidth="1" className="group-hover/node:stroke-indigo-500 group-hover/node:fill-zinc-900 transition-colors" />
                            <text dy="1" fill="#cbd5e1" fontSize="7.5" fontWeight="bold" textAnchor="middle">Canvas Event</text>
                            <text dy="9" fill="#71717a" fontSize="6" textAnchor="middle">Pointer Coordinates</text>
                            <title>Mouse movement captured in vector stroke formats</title>
                          </g>

                          {/* WS Server */}
                          <g transform="translate(295,50)" className="cursor-pointer group/node">
                            <rect x="-38" y="-20" width="76" height="40" rx="4" fill="#1e1b4b" stroke="#4f46e5" strokeWidth="1.5" className="group-hover/node:stroke-indigo-400 group-hover/node:fill-indigo-950/40 transition-colors" />
                            <text dy="-6" fill="#ffffff" fontSize="8" fontWeight="bold" textAnchor="middle">WS Server</text>
                            <text dy="4" fill="#c7d2fe" fontSize="6.5" textAnchor="middle">Node / Socket.io</text>
                            <text dy="12" fill="#818cf8" fontSize="5.5" textAnchor="middle">Relay Broker</text>
                            <title>Socket gateway handling low-latency bi-directional event relay</title>
                          </g>

                          {/* Room Manager */}
                          <g transform="translate(425,50)" className="cursor-pointer group/node">
                            <rect x="-38" y="-14" width="76" height="28" rx="4" fill="#18181b" stroke="#3f3f46" strokeWidth="1" className="group-hover/node:stroke-purple-500 group-hover/node:fill-zinc-900 transition-colors" />
                            <text dy="1" fill="#cbd5e1" fontSize="7.5" fontWeight="bold" textAnchor="middle">Room Manager</text>
                            <text dy="9" fill="#71717a" fontSize="6" textAnchor="middle">Active Rooms</text>
                            <title>Isolates clients in dedicated session rooms</title>
                          </g>

                          {/* Row 2 */}
                          {/* Broadcast Event */}
                          <g transform="translate(295,145)" className="cursor-pointer group/node">
                            <rect x="-38" y="-14" width="76" height="28" rx="4" fill="#18181b" stroke="#3f3f46" strokeWidth="1" className="group-hover/node:stroke-indigo-500 group-hover/node:fill-zinc-900 transition-colors" />
                            <text dy="1" fill="#cbd5e1" fontSize="7.5" fontWeight="bold" textAnchor="middle">Broadcast Event</text>
                            <text dy="9" fill="#71717a" fontSize="6" textAnchor="middle">Room Multicast</text>
                            <title>Broadcasts vector drawings to all clients in the room</title>
                          </g>

                          {/* Canvas Update */}
                          <g transform="translate(175,145)" className="cursor-pointer group/node">
                            <rect x="-38" y="-14" width="76" height="28" rx="4" fill="#18181b" stroke="#3f3f46" strokeWidth="1" className="group-hover/node:stroke-indigo-500 group-hover/node:fill-zinc-900 transition-colors" />
                            <text dy="1" fill="#cbd5e1" fontSize="7.5" fontWeight="bold" textAnchor="middle">Canvas Update</text>
                            <text dy="9" fill="#71717a" fontSize="6" textAnchor="middle">Vector Render</text>
                            <title>Re-renders lines coordinates on recipient whiteboard canvas</title>
                          </g>

                          {/* User B */}
                          <g transform="translate(55,145)" className="cursor-pointer group/node">
                            <circle r="18" fill="#18181b" stroke="#3f3f46" strokeWidth="1" className="group-hover/node:stroke-indigo-500 group-hover/node:fill-zinc-900 transition-colors" />
                            <text dy="4" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">User B</text>
                            <title>Recipient client synced instantly</title>
                          </g>
                        </svg>

                        <div className="text-[10px] text-zinc-550 mt-2 text-center border-t border-zinc-900/60 pt-2 font-light">
                          Data packets travel through socket connections to broadcast vector points.
                        </div>
                      </div>
                    ) : (
                      /* Civic Connect - Complaint Resolution Flow */
                      <div className="w-full h-full flex flex-col justify-between">
                        {/* Progressive pipeline visualizer */}
                        <div className="flex items-center justify-between text-[10px] text-zinc-500 mb-2 border-b border-zinc-900/60 pb-2">
                          <div className="flex items-center gap-1.5">
                            <Activity className="h-3 w-3 text-emerald-400 animate-pulse" />
                            <span className="font-semibold text-zinc-400">Resolution Loop Active</span>
                          </div>
                          <span className="font-mono text-[9px] text-zinc-400">
                            Active Stage: {activeStep + 1} / 10
                          </span>
                        </div>

                        {/* Pipeline grid displaying 10 stages */}
                        <div className="grid grid-cols-5 gap-2 mt-2">
                          {civicConnectSteps.map((step, idx) => {
                            const isActive = activeStep === idx;
                            const isGreen = step.color === '#10b981';
                            const isBlue = step.color === '#3b82f6';
                            const isPurple = step.color === '#8b5cf6';
                            const isAmber = step.color === '#f59e0b';
                            const isTeal = step.color === '#14b8a6';

                            return (
                              <div
                                key={idx}
                                className={`rounded-xl border p-2 flex flex-col items-center justify-center text-center transition-all duration-500 ${
                                  isActive
                                    ? 'bg-zinc-900 scale-103 shadow-md'
                                    : 'bg-zinc-950/40 opacity-40'
                                }`}
                                style={{
                                  borderColor: isActive ? step.color : 'rgba(255, 255, 255, 0.04)',
                                }}
                              >
                                <span
                                  className={`h-1.5 w-1.5 rounded-full mb-1 ${
                                    isActive ? 'animate-pulse scale-125' : ''
                                  }`}
                                  style={{
                                    backgroundColor: step.color,
                                    boxShadow: isActive ? `0 0 8px ${step.color}` : 'none',
                                  }}
                                />
                                <div className="text-[7.5px] font-bold text-zinc-200 leading-tight">
                                  {step.name}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Active stage details panel */}
                        <div className="mt-4 p-3 bg-zinc-950/60 border border-zinc-900 rounded-xl flex items-start gap-2.5 transition-all duration-300">
                          <div
                            className="h-2 w-2 rounded-full mt-1.5 shrink-0"
                            style={{
                              backgroundColor: civicConnectSteps[activeStep].color,
                              boxShadow: `0 0 8px ${civicConnectSteps[activeStep].color}`,
                            }}
                          />
                          <div>
                            <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                              Stage {activeStep + 1}: {civicConnectSteps[activeStep].name}
                            </div>
                            <p className="text-[11px] text-zinc-450 mt-0.5 leading-relaxed font-light">
                              {civicConnectSteps[activeStep].desc}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Screenshot Block (Civic Connect has image; Drawing App has placeholder) */}
                  {!isProject1 ? (
                    <div className="mt-4 border border-zinc-900 bg-zinc-950/50 rounded-2xl overflow-hidden relative flex items-center justify-center group/img">
                      <img
                        src="/civic-connect.png"
                        alt="Civic Connect Dashboard Screenshot"
                        className="w-full h-28 object-cover object-top opacity-80 transition-all duration-300 group-hover/img:scale-102 group-hover/img:opacity-100"
                      />
                    </div>
                  ) : (
                    <div className="mt-4 border border-dashed border-zinc-800/80 bg-zinc-950/40 rounded-2xl p-4 flex flex-col items-center justify-center min-h-[90px] select-none text-center">
                      <ImageIcon className="h-5 w-5 text-zinc-650 mb-1.5" />
                      <span className="text-xs text-zinc-500 font-semibold tracking-wide">Add Project Screenshot</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
