
import React from 'react';

export const PlatformAnchor: React.FC = () => {
  return (
    <section className="pt-20 pb-10 px-6 bg-white dark:bg-zinc-950">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <div className="space-y-4">
          <div className="text-[10px] mono font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.4em]">
            THE ZIVYO PLATFORM
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight">
            The system behind governed growth
          </h2>
        </div>
        
        <div className="space-y-4 text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-2xl mx-auto">
          <p>
            Zivyo is composed of connected workspaces. Each workspace holds context, ownership, constraints, and history.
          </p>
          <p>
            From improving performance in existing channels to expanding deliberately into new markets, Zivyo keeps growth aligned as complexity increases.
          </p>
        </div>
        
        <div className="pt-10 max-w-md mx-auto">
          <div className="h-px bg-zinc-100 dark:bg-zinc-900" />
        </div>
      </div>
    </section>
  );
};
