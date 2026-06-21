import React from 'react';

export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px] w-full gap-4 relative overflow-hidden">
      {/* Background Subtle Glow */}
      <div className="absolute w-48 h-48 bg-cyan-500/5 rounded-full blur-[60px] pointer-events-none"></div>
      
      {/* Dynamic Cyan to Blue Spinner */}
      <div className="relative w-12 h-12 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border-4 border-slate-800"></div>
        <div className="absolute inset-0 rounded-full border-4 border-t-cyan-500 border-r-blue-500 border-b-transparent border-l-transparent animate-spin drop-shadow-[0_0_10px_rgba(34,211,238,0.4)]"></div>
      </div>
      
      {/* Text matching 404 style */}
      <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 animate-pulse">
        Loading System Data...
      </span>
    </div>
  );
}