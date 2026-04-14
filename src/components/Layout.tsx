import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Home, Map as MapIcon, History as HistoryIcon } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  hideBottomNav?: boolean;
  transparentHeader?: boolean;
}

export default function Layout({ children, hideBottomNav = false, transparentHeader = false }: LayoutProps) {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-surface font-body text-on-surface overflow-hidden relative">
      {/* TopAppBar */}
      <header className={`w-full top-0 sticky z-[60] flex justify-between items-center px-6 py-4 transition-colors ${transparentHeader ? 'bg-[#f7f9fc]/80 backdrop-blur-md dark:bg-slate-950/80' : 'bg-[#f7f9fc] dark:bg-slate-950'}`}>
        <div className="flex items-center gap-4">
          <button className="hover:opacity-80 transition-opacity active:scale-95 duration-150 text-[#003B73] dark:text-blue-400">
            <Menu size={24} />
          </button>
          <h1 className="font-['Inter'] tracking-tighter font-black text-[#003B73] dark:text-blue-400 text-xl uppercase">GUARD</h1>
        </div>
        <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden border border-outline-variant/15">
          <img 
            alt="User Profile" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsZP96SD-OCYLqRxAiglcN1ygJrsGakqm4dFgB9vfuXpqQMjNiwsbYY_eM8_Mn2pLbBLtVhHeIWaii3plA9eZsLCWDxnHmWP3ZSy57N5ftMi5T_LHZ0PUdqx9TXrOIZblC9OPvfdjm9438hGTuIe7_Ho_FVy5q8rbcdb4PTRYhh2OaeiTbpDv6kjRVLlD-txKQI5MghHmAVYz-uodtIzll1M57s54z5wx5x9Kc9Jpu0UlS1mTzFqY-tuRrel9tRG4lrw33UCUuHweB"
          />
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 relative flex flex-col overflow-y-auto">
        {children}
        {!hideBottomNav && <div className="h-24 shrink-0"></div>}
      </div>

      {/* BottomNavBar */}
      {!hideBottomNav && (
        <nav className="fixed bottom-0 left-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border-t border-[#c3c6d1]/15 shadow-[0_-8px_32px_rgba(0,0,0,0.05)] rounded-t-[2rem] flex justify-around items-center px-4 pb-8 pt-3">
          <Link 
            to="/" 
            className={`flex flex-col items-center justify-center px-4 py-1.5 transition-colors active:scale-90 duration-200 ease-out rounded-[0.75rem] ${location.pathname === '/' ? 'bg-[#a7c8ff] dark:bg-blue-900/40 text-[#003B73] dark:text-blue-200' : 'text-[#737781] dark:text-slate-500 hover:text-[#003B73] dark:hover:text-blue-300'}`}
          >
            <Home size={24} className="mb-1" />
            <span className="font-['Inter'] text-[10px] uppercase tracking-widest font-bold mt-1">Home</span>
          </Link>
          
          <Link 
            to="/map" 
            className={`flex flex-col items-center justify-center px-5 py-2 transition-colors active:scale-90 duration-200 ease-out rounded-2xl ${location.pathname === '/map' ? 'bg-[#a7c8ff] dark:bg-blue-900/40 text-[#003B73] dark:text-blue-200' : 'text-[#737781] dark:text-slate-500 hover:text-[#003B73] dark:hover:text-blue-300'}`}
          >
            <MapIcon size={24} className="mb-1" />
            <span className="font-['Inter'] text-[10px] uppercase tracking-widest font-bold mt-1">Map</span>
          </Link>
          
          <Link 
            to="/history" 
            className={`flex flex-col items-center justify-center px-4 py-1.5 transition-colors active:scale-90 duration-200 ease-out rounded-[0.75rem] ${location.pathname === '/history' ? 'bg-[#a7c8ff] dark:bg-blue-900/40 text-[#003B73] dark:text-blue-200' : 'text-[#737781] dark:text-slate-500 hover:text-[#003B73] dark:hover:text-blue-300'}`}
          >
            <HistoryIcon size={24} className="mb-1" />
            <span className="font-['Inter'] text-[10px] uppercase tracking-widest font-bold mt-1">History</span>
          </Link>
        </nav>
      )}
    </div>
  );
}
