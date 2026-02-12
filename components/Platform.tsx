
import React, { useState } from 'react';
import { MockDashboard } from './UI/MockUI';

export const Platform: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'infra' | 'intel'>('infra');

  const tabs = [
    { id: 'infra' as const, label: 'Zivyo Infrastructure' },
    { id: 'intel' as const, label: 'Workspace Intelligence Support' },
  ];

  return (
    <section id="platform" className="py-20 bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 space-y-10">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-zinc-950 dark:bg-zinc-50 text-white dark:text-zinc-950 text-[10px] mono font-bold uppercase tracking-widest">Architecture</div>
          <h2 className="text-4xl md:text-5xl font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight">The Zivyo Engine</h2>
          <p className="text-lg text-zinc-500 max-w-2xl mx-auto leading-relaxed">
             A stateless logic layer that bridges the gap between central commercial intent and distributed channel execution.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-col items-center">
          <div className="inline-flex p-1.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-x-auto max-w-full">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-8 py-3 text-xs font-bold uppercase tracking-widest rounded-xl transition-all duration-300 whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-zinc-950 dark:bg-zinc-50 text-white dark:text-zinc-950 shadow-lg'
                    : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content Area */}
        <div className="relative min-h-[580px] flex items-center justify-center">
          
          {/* Infrastructure Tab */}
          <div className={`absolute inset-0 transition-opacity duration-500 flex items-center justify-center ${activeTab === 'infra' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
            <div className="grid lg:grid-cols-12 gap-8 items-center w-full max-w-6xl mx-auto">
              {/* Left Steps */}
              <div className="lg:col-span-3 space-y-5 order-2 lg:order-1 relative z-20">
                 <div className="p-7 bg-white dark:bg-zinc-900/60 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 rounded-[2rem] shadow-sm space-y-4 group hover:border-emerald-500/50 transition-all duration-500">
                    <div className="w-10 h-10 bg-zinc-950 dark:bg-zinc-50 rounded-xl flex items-center justify-center text-white dark:text-zinc-950 font-bold mono text-sm shadow-xl">01</div>
                    <div className="space-y-2">
                       <h3 className="font-bold text-zinc-950 dark:text-zinc-50">Intent Ingest</h3>
                       <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                          Structured capture of commercial policy—margins, pricing floors, and risk profiles.
                       </p>
                    </div>
                 </div>
                 <div className="p-7 bg-white dark:bg-zinc-900/60 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 rounded-[2rem] shadow-sm space-y-4 group hover:border-emerald-500/50 transition-all duration-500">
                    <div className="w-10 h-10 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl flex items-center justify-center text-zinc-950 dark:text-zinc-50 font-bold mono text-sm">02</div>
                    <div className="space-y-2">
                       <h3 className="font-bold text-zinc-950 dark:text-zinc-50">Signal Synthesis</h3>
                       <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                          High-velocity signal processing and interpretation against commercial intent.
                       </p>
                    </div>
                 </div>
              </div>

              {/* Central Core Diagram */}
              <div className="lg:col-span-6 order-1 lg:order-2 h-[580px] flex items-center justify-center relative">
                 {/* Radial Depth Background */}
                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-[300px] h-[300px] border border-zinc-200/50 dark:border-zinc-800/30 rounded-full animate-pulse opacity-40 scale-110" />
                    <div className="w-[440px] h-[440px] border border-zinc-100 dark:border-zinc-900 rounded-full opacity-60" />
                    <div className="w-[560px] h-[560px] border border-zinc-50 dark:border-zinc-950 rounded-full opacity-20" />
                 </div>

                 {/* Central Kernel Core */}
                 <div className="relative z-20">
                    <div className="w-64 h-64 bg-zinc-950 dark:bg-zinc-50 rounded-[5rem] shadow-[0_50px_100px_rgba(0,0,0,0.15)] dark:shadow-[0_50px_100px_rgba(0,0,0,0.7)] flex flex-col items-center justify-center p-10 border-[1px] border-white/10 dark:border-zinc-900/10 group transform transition-transform duration-1000 hover:scale-105 ring-1 ring-zinc-800 dark:ring-white/10">
                       <div className="relative w-20 h-20 mb-6">
                          <div className="absolute inset-0 border-[3px] border-emerald-500/20 dark:border-emerald-500/10 rounded-3xl rotate-45 animate-pulse" />
                          <div className="absolute inset-4 border-[3px] border-emerald-500/60 dark:border-emerald-400/60 rounded-3xl rotate-45 animate-spin-slow" />
                          <div className="absolute inset-0 flex items-center justify-center">
                             <div className="w-4 h-4 bg-emerald-500 rounded-full shadow-[0_0_25px_rgba(16,185,129,0.8)]" />
                          </div>
                       </div>
                       <div className="space-y-1 text-center">
                          <div className="text-[14px] mono font-bold text-white dark:text-zinc-950 uppercase tracking-[0.7em] leading-tight">Zivyo</div>
                          <div className="text-[8px] mono text-zinc-500 dark:text-zinc-400 font-bold tracking-widest uppercase">Stateless Logic Layer</div>
                       </div>
                    </div>
                 </div>
                 
                 {/* Connection Paths (Illustrative Flow) */}
                 <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="0 0 600 600">
                    <defs>
                       <linearGradient id="flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="transparent" />
                          <stop offset="50%" stopColor="#10b981" />
                          <stop offset="100%" stopColor="transparent" />
                       </linearGradient>
                    </defs>
                    
                    {/* Paths from steps to center */}
                    <path d="M140 240 L 260 280" stroke="currentColor" strokeWidth="1" fill="none" className="text-zinc-200 dark:text-zinc-800" strokeDasharray="4 6" />
                    <path d="M140 360 L 260 320" stroke="currentColor" strokeWidth="1" fill="none" className="text-zinc-200 dark:text-zinc-800" strokeDasharray="4 6" />
                    <path d="M460 240 L 340 280" stroke="currentColor" strokeWidth="1" fill="none" className="text-zinc-200 dark:text-zinc-800" strokeDasharray="4 6" />
                    <path d="M460 360 L 340 320" stroke="currentColor" strokeWidth="1" fill="none" className="text-zinc-200 dark:text-zinc-800" strokeDasharray="4 6" />
                    
                    {/* Animating Packets along paths */}
                    <circle r="2" fill="#10b981">
                       <animateMotion path="M140 240 L 260 280" dur="3s" repeatCount="indefinite" />
                    </circle>
                    <circle r="2" fill="#10b981">
                       <animateMotion path="M460 240 L 340 280" dur="3.5s" repeatCount="indefinite" />
                    </circle>
                    <circle r="2" fill="#10b981">
                       <animateMotion path="M140 360 L 260 320" dur="2.8s" repeatCount="indefinite" />
                    </circle>
                 </svg>
              </div>

              {/* Right Steps */}
              <div className="lg:col-span-3 space-y-5 order-3 relative z-20">
                 <div className="p-7 bg-white dark:bg-zinc-900/60 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 rounded-[2rem] shadow-sm space-y-4 group hover:border-emerald-500/50 transition-all duration-500">
                    <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white font-bold mono text-sm shadow-lg shadow-emerald-500/20">03</div>
                    <div className="space-y-2">
                       <h3 className="font-bold text-zinc-950 dark:text-zinc-50">Outcome Audit</h3>
                       <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                          Drift detection and automated auditing of distributed channel performance.
                       </p>
                    </div>
                 </div>
                 <div className="p-7 bg-white dark:bg-zinc-900/60 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 rounded-[2rem] shadow-sm space-y-4 group hover:border-emerald-500/50 transition-all duration-500">
                    <div className="w-10 h-10 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl flex items-center justify-center text-zinc-950 dark:text-zinc-50 font-bold mono text-sm">04</div>
                    <div className="space-y-2">
                       <h3 className="font-bold text-zinc-950 dark:text-zinc-50">Continuity Loop</h3>
                       <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                          Compounding decision memory to eliminate systemic growth risks.
                       </p>
                    </div>
                 </div>
              </div>
           </div>
          </div>

          {/* Intelligence Tab */}
          <div className={`absolute inset-0 transition-opacity duration-500 flex items-center justify-center ${activeTab === 'intel' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
            <div className="grid lg:grid-cols-2 gap-16 items-center w-full max-w-6xl mx-auto px-6">
              <div className="relative group">
                <div className="absolute -inset-10 bg-emerald-500/5 dark:bg-emerald-400/5 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                <MockDashboard type="LEARNING_LOGIC" />
              </div>
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="text-xs font-bold text-emerald-500 uppercase tracking-[0.4em] mono">Continuous Intelligence</div>
                  <h2 className="text-4xl md:text-5xl font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight leading-tight">Workspace Support</h2>
                </div>
                <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Zivyo's intelligence layer compounds every decision. It preserves memory across teams, ensuring outcomes are compared against original strategic intent to drive perpetual optimization.
                </p>
                <div className="p-8 bg-zinc-950 dark:bg-zinc-50 rounded-3xl shadow-2xl relative overflow-hidden">
                   <div className="absolute inset-0 grid-pattern opacity-5 pointer-events-none" />
                   <div className="relative z-10 space-y-4">
                      <div className="flex items-center space-x-3">
                         <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                         <span className="text-[10px] mono text-zinc-500 font-bold uppercase tracking-widest">Active Learning Active</span>
                      </div>
                      <p className="text-sm text-zinc-400 dark:text-zinc-600 leading-relaxed">
                        Signals are interpreted in context. Learning compounds over time to reduce future coordination load and eliminate repeatable risks.
                      </p>
                   </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
