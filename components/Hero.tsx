
import React, { useState, useEffect } from 'react';
import { Button } from './UI/Button';

interface HeroProps {
  onRequestAccess?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onRequestAccess }) => {
  const [statusText, setStatusText] = useState('Initializing Engine...');
  
  useEffect(() => {
    const sequence = [
      { time: 1500, text: 'Calibrating Logic Nodes...' },
      { time: 3500, text: 'Synchronizing Governance Fabric...' },
      { time: 5500, text: 'Finalizing Structural Readiness...' },
      { time: 7500, text: 'Zivyo Online' },
    ];
    
    const timers = sequence.map(step => {
      return setTimeout(() => setStatusText(step.text), step.time);
    });

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 px-6 overflow-hidden bg-white dark:bg-zinc-950">
      {/* Structural Decor */}
      <div className="absolute inset-0 grid-pattern opacity-[0.12] dark:opacity-[0.08] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-zinc-100 dark:bg-zinc-900 rounded-full blur-[140px] -z-10 translate-x-1/3 -translate-y-1/3 opacity-40 dark:opacity-20" />
      
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <div className="space-y-10">
          {/* System Metadata Header */}
          <div className="space-y-6">
            <div className="animate-reveal inline-flex items-center space-x-3 px-4 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md shadow-sm group hover:border-emerald-500/50 transition-colors cursor-default">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-bold">L-LAYER: OPERATIONAL</span>
              <span className="h-3 w-px bg-zinc-200 dark:bg-zinc-800" />
              <span className="text-[10px] mono text-emerald-600 dark:text-emerald-400 font-bold transition-all duration-700 w-48">{statusText}</span>
            </div>
            
            <h1 className="animate-reveal delay-1s text-6xl md:text-7xl lg:text-[6rem] font-semibold tracking-tighter text-zinc-950 dark:text-zinc-50 leading-[0.95] pb-2">
              The Growth <br/>
              Platform <span className="text-zinc-300 dark:text-zinc-700">for</span> <br/>
              <span className="text-zinc-300 dark:text-zinc-700">Brands at Scale</span>
            </h1>
            
            <div className="space-y-4">
              <p className="animate-reveal delay-[1.5s] text-xl text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed">
                Govern growth across channels and markets through one connected system for decisions, alignment, and outcomes.
              </p>
              <p className="animate-reveal delay-[1.7s] text-sm text-zinc-400 dark:text-zinc-500 max-w-lg leading-relaxed">
                From improving performance in existing channels to expanding deliberately into new markets, Zivyo keeps growth aligned as complexity increases.
              </p>
            </div>
          </div>
          
          {/* Main CTA Group */}
          <div className="animate-reveal delay-[2s] flex flex-col xl:flex-row gap-4">
            <Button 
              onClick={onRequestAccess}
              variant="primary" 
              size="lg" 
              className="bg-zinc-950 dark:bg-zinc-50 text-zinc-50 dark:text-zinc-950 hover:bg-black dark:hover:bg-white shadow-xl dark:shadow-white/10 px-8 group hover:scale-[1.02] transition-transform whitespace-nowrap"
            >
              Request Early Access
            </Button>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="outline" size="lg" className="border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 hover:border-zinc-400 dark:hover:border-zinc-600 px-6 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all whitespace-nowrap">Improve Channel Growth</Button>
              <Button variant="outline" size="lg" className="border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 hover:border-zinc-400 dark:hover:border-zinc-600 px-6 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all whitespace-nowrap">Explore Market Expansion</Button>
            </div>
          </div>
        </div>
        
        {/* Zivyo Governance System Visual */}
        <div className="relative lg:h-[700px] flex items-center justify-center">
          <div className="relative w-full max-w-2xl aspect-[4/3] animate-engine-boot-8 group/system cursor-default">
            
            {/* Zivyo Governance Boundary */}
            <div className="absolute inset-0 bg-white/40 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 rounded-[4rem] shadow-[0_50px_100px_rgba(0,0,0,0.06)] dark:shadow-[0_50px_100px_rgba(0,0,0,0.4)] overflow-hidden flex flex-col items-center justify-center p-12 transition-all duration-700 group-hover/system:border-emerald-500/30">
               <div className="absolute inset-0 grid-pattern opacity-[0.05] pointer-events-none" />
               
               {/* Label: Zivyo Boundary */}
               <div className="absolute top-8 left-10 flex items-center space-x-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[9px] mono text-zinc-400 font-bold uppercase tracking-widest">Platform Boundary</span>
               </div>

               {/* Internal Workspaces */}
               <div className="w-full h-full grid grid-cols-2 gap-8 relative z-10">
                  {/* Channel Workspace */}
                  <div className="bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-[2.5rem] p-8 shadow-sm flex flex-col justify-between group/workspace hover:border-emerald-500/40 transition-all duration-500 translate-y-4">
                     <div className="space-y-4">
                        <div className="text-[8px] mono text-emerald-500 font-bold uppercase tracking-[0.3em]">Workspace 01</div>
                        <h4 className="text-xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight leading-tight">Channel <br/>Growth</h4>
                     </div>
                     <div className="space-y-3 pt-6">
                        {['Context', 'Ownership', 'History'].map(tag => (
                           <div key={tag} className="flex items-center space-x-2">
                              <div className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                              <span className="text-[10px] mono text-zinc-400 dark:text-zinc-500 font-bold">{tag}</span>
                           </div>
                        ))}
                     </div>
                  </div>

                  {/* Market Expansion Workspace */}
                  <div className="bg-zinc-950 dark:bg-zinc-50 border border-zinc-800 dark:border-zinc-200 rounded-[2.5rem] p-8 shadow-2xl flex flex-col justify-between group/workspace hover:scale-[1.02] transition-all duration-500 -translate-y-4">
                     <div className="space-y-4">
                        <div className="text-[8px] mono text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-[0.3em]">Workspace 02</div>
                        <h4 className="text-xl font-bold text-white dark:text-zinc-950 tracking-tight leading-tight">Market <br/>Expansion</h4>
                     </div>
                     <div className="space-y-3 pt-6">
                        {['Constraints', 'Alignment', 'Gates'].map(tag => (
                           <div key={tag} className="flex items-center space-x-2">
                              <div className="w-1 h-1 rounded-full bg-zinc-700 dark:bg-zinc-300" />
                              <span className="text-[10px] mono text-zinc-500 dark:text-zinc-400 font-bold">{tag}</span>
                           </div>
                        ))}
                     </div>
                  </div>
               </div>

               {/* Raster Scan Overlay */}
               <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent h-32 w-full animate-scan-fast pointer-events-none" />
            </div>

            {/* External Growth Surfaces (Outside Boundary) */}
            <div className="absolute -left-16 top-1/2 -translate-y-1/2 space-y-4 animate-reveal delay-[3s]">
               {['DTC', 'Amazon', 'Distrib.'].map((label, i) => (
                  <div key={label} className="flex items-center space-x-4 group/node">
                     <div className="w-12 h-12 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl flex items-center justify-center shadow-lg group-hover/node:border-emerald-500 transition-colors">
                        <div className="w-4 h-4 rounded-sm border border-zinc-400" />
                     </div>
                     <span className="text-[9px] mono text-zinc-400 font-bold uppercase tracking-widest opacity-0 group-hover/node:opacity-100 transition-opacity">{label}</span>
                     {/* Data Path to Boundary */}
                     <div className="absolute left-14 w-10 h-px bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                        <div className="h-full bg-emerald-500 w-2 animate-data-flow" style={{ animationDelay: `${i * 0.4}s` }} />
                     </div>
                  </div>
               ))}
               <div className="absolute -top-12 left-0 text-[10px] mono font-bold text-zinc-400 uppercase tracking-widest">Growth Surfaces</div>
            </div>

            {/* Execution Entities (Outside Boundary) */}
            <div className="absolute -right-16 top-1/2 -translate-y-1/2 space-y-4 animate-reveal delay-[4s]">
               {['Strategy', 'Outcome'].map((label, i) => (
                  <div key={label} className="flex flex-row-reverse items-center space-x-4 space-x-reverse group/node">
                     <div className="w-12 h-12 bg-white dark:bg-zinc-950 border border-emerald-500/30 rounded-full flex items-center justify-center shadow-2xl group-hover/node:scale-110 transition-transform">
                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                     </div>
                     <span className="text-[9px] mono text-zinc-400 font-bold uppercase tracking-widest opacity-0 group-hover/node:opacity-100 transition-opacity">{label}</span>
                     {/* Path from Boundary */}
                     <div className="absolute right-14 w-10 h-px bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                        <div className="h-full bg-emerald-500 w-2 animate-data-flow" style={{ animationDelay: `${i * 0.5}s` }} />
                     </div>
                  </div>
               ))}
               <div className="absolute -top-12 right-0 text-[10px] mono font-bold text-zinc-400 uppercase tracking-widest text-right">Execution Entities</div>
            </div>

            {/* Central Governance Hub Visual */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 p-6 bg-zinc-950 dark:bg-zinc-50 rounded-2xl shadow-3xl flex items-center space-x-6 animate-reveal delay-[5s] border border-white/10 dark:border-zinc-900/10">
               <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center">
                  <svg className="w-5 h-5 text-zinc-950" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.312-2.84.873-4.085" /></svg>
               </div>
               <div className="space-y-1">
                  <div className="text-[10px] mono text-zinc-500 font-bold uppercase tracking-[0.2em]">Decision Engine</div>
                  <div className="text-white dark:text-zinc-950 font-bold text-xs">Human Ownership Preserved</div>
               </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Discovery Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-0 animate-reveal delay-[8s]">
         <div className="flex flex-col items-center space-y-4">
            <span className="text-[10px] mono text-zinc-400 dark:text-zinc-500 font-bold uppercase tracking-[0.5em]">System Live</span>
            <div className="w-px h-16 bg-gradient-to-b from-zinc-200 dark:from-zinc-800 to-transparent" />
         </div>
      </div>
    </section>
  );
};
