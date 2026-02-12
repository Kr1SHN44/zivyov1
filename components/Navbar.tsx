
import React, { useState, useEffect } from 'react';
import { Button } from './UI/Button';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
  onRequestAccess?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isDark, toggleTheme, onRequestAccess }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
      window.history.pushState(null, '', href);
    }
  };

  const navItems = [
    { label: 'Solutions', href: '#solutions' },
    { label: 'Platform', href: '#platform' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Resources', href: '#resources' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'py-4 glass border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 shadow-sm' 
        : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
        <div className="flex items-center space-x-12">
          <a href="/" className="text-xl font-bold tracking-tighter text-zinc-950 dark:text-zinc-50 flex items-center group">
            <span className="mr-2 bg-zinc-950 dark:bg-zinc-50 text-zinc-50 dark:text-zinc-950 w-6 h-6 flex items-center justify-center rounded-sm text-sm group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">Z</span>
            ZIVYO
          </a>
          
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <a 
                key={item.label}
                href={item.href} 
                onClick={(e) => handleNavClick(e, item.href)}
                className="relative text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors duration-300 font-bold group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-emerald-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>
        </div>
        
        <div className="flex items-center space-x-6">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors text-zinc-500 dark:text-zinc-400 group"
            title="Toggle Theme"
          >
            {isDark ? (
              <svg className="w-5 h-5 group-hover:rotate-45 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 18v1m9-9h1M3 12h1m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5 group-hover:-rotate-12 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          <a href="#" className="hidden sm:block text-[11px] mono uppercase tracking-widest text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors hover:underline underline-offset-4 decoration-emerald-500">Log In</a>
          <Button onClick={onRequestAccess} variant="primary" size="sm" className="bg-zinc-950 dark:bg-zinc-50 text-zinc-50 dark:text-zinc-950 hover:bg-black dark:hover:bg-white hover:scale-105 transition-transform active:scale-95">
            Request Early Access
          </Button>
        </div>
      </div>
    </nav>
  );
};
