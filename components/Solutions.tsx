
import React, { useState } from 'react';
import { Button } from './UI/Button';
import { MockDashboard } from './UI/MockUI';

export const Solutions: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'channel' | 'market' | 'launch'>('channel');

  const tabs = [
    { id: 'channel' as const, label: 'Channel Growth' },
    { id: 'market' as const, label: 'Market Expansion' },
    { id: 'launch' as const, label: 'Launch Governance' },
  ];

  return (
    <section id="solutions" className="py-20 bg-white dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6 space-y-10">
        
        {/* Tab Navigation */}
        <div className="flex flex-col items-center space-y-6">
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

        {/* Tab Content */}
        <div className="relative min-h-[580px]">
          {/* Channel Growth */}
          <div className={`absolute inset-0 transition-opacity duration-300 ${activeTab === 'channel' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative group">
                <div className="absolute -inset-10 bg-emerald-500/5 dark:bg-emerald-400/5 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                <MockDashboard type="CHANNEL_LOGIC" />
              </div>
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="text-xs font-bold text-emerald-500 uppercase tracking-[0.4em] mono">Solution 01</div>
                  <h2 className="text-4xl md:text-5xl font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight leading-tight">Channel Growth Governance</h2>
                </div>
                <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Zivyo interprets real-time performance signals from DTC, marketplaces, and distributors against your explicit commercial intent.
                </p>
                <div className="space-y-4">
                   <div className="flex items-start space-x-4">
                      <div className="w-6 h-6 rounded-lg bg-zinc-950 dark:bg-zinc-50 flex-shrink-0 mt-1 flex items-center justify-center text-[11px] text-white dark:text-zinc-950 font-bold mono">1</div>
                      <div className="space-y-1">
                         <div className="font-bold text-zinc-900 dark:text-zinc-200">Define Strategic Intent</div>
                         <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">Set margin floors, SOV targets, and pricing rules once within a governed workspace.</p>
                      </div>
                   </div>
                   <div className="flex items-start space-x-4">
                      <div className="w-6 h-6 rounded-lg bg-zinc-950 dark:bg-zinc-50 flex-shrink-0 mt-1 flex items-center justify-center text-[11px] text-white dark:text-zinc-950 font-bold mono">2</div>
                      <div className="space-y-1">
                         <div className="font-bold text-zinc-900 dark:text-zinc-200">Signal Interpretation</div>
                         <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">Zivyo identifies drift between live metrics and target intent across all distributed execution partners.</p>
                      </div>
                   </div>
                </div>
                <Button variant="primary" size="lg" className="bg-zinc-950 dark:bg-zinc-50 text-white dark:text-zinc-950 shadow-xl group">
                  Improve Channel Growth
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </Button>
              </div>
            </div>
          </div>

          {/* Market Expansion */}
          <div className={`absolute inset-0 transition-opacity duration-300 ${activeTab === 'market' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8 order-2 lg:order-1">
                <div className="space-y-3">
                  <div className="text-xs font-bold text-emerald-500 uppercase tracking-[0.4em] mono">Solution 02</div>
                  <h2 className="text-4xl md:text-5xl font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight leading-tight">Market Expansion Control</h2>
                </div>
                <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Structure entry decisions and manage cross-market complexity. Zivyo ensures rollout happens only when structural readiness is verified through explicit gates.
                </p>
                <div className="p-8 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl relative overflow-hidden group">
                   <div className="absolute top-0 right-0 p-4 opacity-5">
                      <svg className="w-16 h-16 text-emerald-500" fill="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                   </div>
                   <p className="text-sm text-zinc-500 dark:text-zinc-400 italic leading-relaxed relative z-10">
                     "Expansion becomes repeatable because the original intent, risks, and assumptions are preserved in every readiness gate review."
                   </p>
                </div>
                <Button variant="primary" size="lg" className="bg-zinc-950 dark:bg-zinc-50 text-white dark:text-zinc-950 shadow-xl group">
                  Explore Market Expansion
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </Button>
              </div>
              <div className="relative group order-1 lg:order-2">
                <div className="absolute -inset-10 bg-emerald-500/5 dark:bg-emerald-400/5 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                <MockDashboard type="EXPANSION_LOGIC" />
              </div>
            </div>
          </div>

          {/* Launch Governance */}
          <div className={`absolute inset-0 transition-opacity duration-300 ${activeTab === 'launch' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative group">
                <div className="absolute -inset-10 bg-emerald-500/5 dark:bg-emerald-400/5 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                <MockDashboard type="LAUNCH_GATE" />
              </div>
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="text-xs font-bold text-emerald-500 uppercase tracking-[0.4em] mono">Solution 03</div>
                  <h2 className="text-4xl md:text-5xl font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight leading-tight">Launch Governance</h2>
                </div>
                <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Standardize market entry through verified readiness gates. Zivyo replaces fragmented checklists with a centralized, auditable source of truth for global commercial readiness.
                </p>
                <div className="grid gap-4">
                   {[
                     { title: 'Cross-Domain Ownership', desc: 'Sync Legal, Supply Chain, and Growth teams in a single gate sequence.' },
                     { title: 'Readiness Verification', desc: 'Lock execution until regulatory, pricing, and logistics gates are cleared.' }
                   ].map((item, i) => (
                     <div key={i} className="flex space-x-5 p-5 rounded-2xl bg-zinc-50/50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800">
                        <div className="w-8 h-8 rounded-lg bg-zinc-950 dark:bg-zinc-50 flex-shrink-0 flex items-center justify-center text-[10px] text-white dark:text-zinc-950 font-bold mono shadow-sm">{i+1}</div>
                        <div className="space-y-1">
                           <h4 className="font-bold text-zinc-950 dark:text-zinc-200 text-sm">{item.title}</h4>
                           <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{item.desc}</p>
                        </div>
                     </div>
                   ))}
                </div>
                <Button variant="primary" size="lg" className="bg-zinc-950 dark:bg-zinc-50 text-white dark:text-zinc-950 shadow-xl group">
                  Verify Market Readiness
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
