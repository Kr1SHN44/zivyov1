
import React from 'react';
import { Button } from './UI/Button';

export const Pricing: React.FC = () => {
  const tiers = [
    {
      name: 'Starter',
      label: 'Growth Control',
      price: '$2,000–$3,000',
      description: 'Foundational governance for brands entering their first major growth phase across 2-3 channels.',
      features: ['Channel Logic Engine', 'Core Decision Workspaces', 'Standard Readiness Gates', 'Email Support']
    },
    {
      name: 'Growth',
      label: 'Expansion Ready',
      price: '$6,000–$9,000',
      description: 'Advanced platform for brands scaling multi-market distribution and complex channel mixes.',
      features: ['Dual-Domain Governance', 'Expansion Strategy Playbooks', 'Decision Memory (Continuity)', 'Priority Implementation'],
      highlight: true
    },
    {
      name: 'Enterprise',
      label: 'Global Governance',
      price: 'Custom',
      description: 'Comprehensive solution for global conglomerates governing 50+ markets and 100+ channels.',
      features: ['Unlimited Scale Nodes', 'Dedicated Readiness Manager', 'API Access & Webhooks', 'Custom Governance Models']
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-white dark:bg-zinc-950 px-6">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-[10px] mono font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">Commercial Tiers</div>
          <h2 className="text-4xl md:text-5xl font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight">Pricing aligned to scale</h2>
          <p className="text-zinc-500 max-w-xl mx-auto leading-relaxed">Structured value-based pricing designed for brands operating with significant complexity.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier) => (
            <div 
              key={tier.name}
              className={`p-10 rounded-[2rem] flex flex-col justify-between transition-all duration-500 relative ring-1 ${
                tier.highlight 
                  ? 'bg-zinc-950 dark:bg-zinc-900 border-zinc-950 dark:border-white/20 shadow-[0_40px_80px_rgba(0,0,0,0.15)] dark:shadow-[0_40px_80px_rgba(0,0,0,0.6)] scale-105 z-10 ring-zinc-800 dark:ring-white/10' 
                  : 'bg-white dark:bg-zinc-900/40 border-zinc-200 dark:border-zinc-800 ring-zinc-950/5 dark:ring-white/5 shadow-sm hover:shadow-xl'
              }`}
            >
              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className={`text-2xl font-bold ${tier.highlight ? 'text-white' : 'text-zinc-950 dark:text-zinc-50'}`}>{tier.name}</h3>
                    {tier.highlight && (
                      <span className="px-3 py-1 rounded-full bg-emerald-500 text-zinc-950 text-[9px] mono font-bold uppercase tracking-widest">Recommended</span>
                    )}
                  </div>
                  <p className={`text-[11px] mono uppercase tracking-widest font-bold ${tier.highlight ? 'text-zinc-400' : 'text-zinc-500'}`}>{tier.label}</p>
                </div>
                
                <div className="space-y-1">
                  <div className={`text-4xl font-bold tracking-tighter ${tier.highlight ? 'text-white' : 'text-zinc-950 dark:text-zinc-50'}`}>{tier.price}</div>
                  <p className={`text-xs ${tier.highlight ? 'text-zinc-500' : 'text-zinc-400'}`}>per month, billed annually</p>
                </div>

                <p className={`text-sm leading-relaxed ${tier.highlight ? 'text-zinc-400' : 'text-zinc-500'}`}>{tier.description}</p>

                <div className="space-y-4 pt-6 border-t border-zinc-200/10 dark:border-white/5">
                  <div className={`text-[10px] mono uppercase font-bold tracking-widest ${tier.highlight ? 'text-zinc-500' : 'text-zinc-400'}`}>Governance Pack</div>
                  {tier.features.map(f => (
                    <div key={f} className="flex items-center space-x-3">
                      <svg className="w-4 h-4 text-emerald-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={`text-xs font-medium ${tier.highlight ? 'text-zinc-300' : 'text-zinc-600 dark:text-zinc-400'}`}>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10">
                <Button 
                  variant={tier.highlight ? 'primary' : 'outline'} 
                  className={`w-full py-4 rounded-xl ${
                    tier.highlight 
                      ? 'bg-white dark:bg-zinc-50 text-zinc-950 hover:bg-zinc-100 dark:hover:bg-white border-none' 
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 hover:bg-zinc-50 dark:hover:bg-zinc-900'
                  }`}
                >
                  {tier.price === 'Custom' ? 'Talk to Sales' : 'Request Early Access'}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
