
import React, { useState, useEffect } from 'react';
import {Button} from './UI/Button';
interface EarlyAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EarlyAccessModal: React.FC<EarlyAccessModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    role: '',
    workEmail: '',
    primaryInterest: 'Channel Growth',
    markets: ''
  });

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <div 
      className={`fixed inset-0 z-[1000] flex items-center justify-center p-6 animate-fade-in transition-all duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      onClick={(e) => { 
        // Close if clicking the backdrop (outer container)
        if(e.target === e.currentTarget) onClose(); 
      }}
    >
      {/* Backdrop - pointer-events-none so clicks pass through to parent */}
      <div className="absolute inset-0 bg-zinc-950/40 dark:bg-black/60 backdrop-blur-sm pointer-events-none" />
      
      {/* Modal Container */}
      <div 
        className={`pointer-events-auto relative w-full max-w-[560px] bg-white dark:bg-zinc-900 rounded-[2.5rem] shadow-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden transition-all duration-300 transform ${isOpen ? 'scale-100' : 'scale-95'}`}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors p-2"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-10 md:p-14">
          {!submitted ? (
            <div className="space-y-10">
              <div className="space-y-4">
                <div className="text-[10px] mono font-bold text-emerald-500 uppercase tracking-[0.4em]">
                  EARLY ACCESS – LIMITED RELEASE
                </div>
                <h2 className="text-3xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight">
                  Request Early Access to Zivyo
                </h2>
                <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed text-sm">
                  We’re onboarding a limited group of growth leaders before full public release.
                </p>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] mono uppercase font-bold text-zinc-400 dark:text-zinc-500 tracking-widest">Full Name</label>
                    <input 
                      required
                      type="text"
                      className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-zinc-950 dark:text-zinc-50"
                      placeholder="Jane Doe"
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] mono uppercase font-bold text-zinc-400 dark:text-zinc-500 tracking-widest">Company Name</label>
                    <input 
                      required
                      type="text"
                      className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-zinc-950 dark:text-zinc-50"
                      placeholder="Enterprise Brands Inc."
                      value={formData.companyName}
                      onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] mono uppercase font-bold text-zinc-400 dark:text-zinc-500 tracking-widest">Role / Title</label>
                    <input 
                      required
                      type="text"
                      className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-zinc-950 dark:text-zinc-50"
                      placeholder="Head of Growth"
                      value={formData.role}
                      onChange={(e) => setFormData({...formData, role: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] mono uppercase font-bold text-zinc-400 dark:text-zinc-500 tracking-widest">Work Email</label>
                    <input 
                      required
                      type="email"
                      className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-zinc-950 dark:text-zinc-50"
                      placeholder="jane@company.com"
                      value={formData.workEmail}
                      onChange={(e) => setFormData({...formData, workEmail: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] mono uppercase font-bold text-zinc-400 dark:text-zinc-500 tracking-widest">Primary Interest</label>
                  <select 
                    className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-zinc-950 dark:text-zinc-50 appearance-none"
                    value={formData.primaryInterest}
                    onChange={(e) => setFormData({...formData, primaryInterest: e.target.value})}
                  >
                    <option>Channel Growth</option>
                    <option>Market Expansion</option>
                    <option>Full Platform</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] mono uppercase font-bold text-zinc-400 dark:text-zinc-500 tracking-widest">Markets of Interest (Optional)</label>
                  <input 
                    type="text"
                    className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-zinc-950 dark:text-zinc-50"
                    placeholder="e.g. Western Europe, UAE, US Marketplaces"
                    value={formData.markets}
                    onChange={(e) => setFormData({...formData, markets: e.target.value})}
                  />
                </div>

                <button type="submit" className="w-full bg-zinc-950 dark:bg-zinc-50 text-white dark:text-zinc-950 py-4 rounded-xl shadow-xl hover:scale-[1.01] transition-transform">
                  Request Access
                </button>
              </form>
            </div>
          ) : (
            <div className="py-20 text-center space-y-8 animate-reveal">
              <div className="w-20 h-20 bg-emerald-500 rounded-3xl mx-auto flex items-center justify-center shadow-2xl shadow-emerald-500/20">
                <svg className="w-10 h-10 text-zinc-950" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="space-y-3">
                <h2 className="text-3xl font-bold text-zinc-950 dark:text-zinc-50">You’re on the list.</h2>
                <p className="text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto">
                  Our team will review your request and reach out shortly to discuss your growth objectives.
                </p>
              </div>
              <button onClick={onClose} variant="outline" className="px-12 rounded-xl">Close</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
    