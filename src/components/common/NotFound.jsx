import React from 'react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#090b1a] flex flex-col items-center justify-center p-6 text-center select-none relative overflow-hidden">
      
      {/* Background Decorative Neon Glows */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-pink-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Big Neon 404 Text */}
      <div className="relative mb-2">
        <h1 className="text-[120px] md:text-[160px] font-black tracking-tighter leading-none bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(34,211,238,0.3)]">
          404
        </h1>
        {/* Subtle decorative grid backing lines */}
        <div className="absolute inset-0 border border-slate-800/20 grid grid-cols-3 pointer-events-none">
          <div></div><div></div><div></div>
        </div>
      </div>

      {/* Error Message */}
      <div className="space-y-3 max-w-md z-10">
        <h2 className="text-xl md:text-2xl font-bold text-white uppercase tracking-wider">
          Lost in Cyberspace
        </h2>
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
          The page you are looking for has been moved, deleted, or code-split into another dimension. 
        </p>
      </div>

      {/* Action Buttons */}
      <div className="mt-8 flex flex-col sm:flex-row gap-4 z-10">
        <button 
          onClick={() => window.history.back()} 
          className="px-6 py-2.5 rounded-xl border border-slate-700 hover:border-slate-500 bg-[#121636]/50 text-xs font-bold text-slate-300 tracking-wider transition-all hover:text-white"
        >
          GO BACK
        </button>
        
        <button 
          onClick={() => window.location.href = '/'} 
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-xs font-bold text-white tracking-wider shadow-lg shadow-cyan-500/20 active:scale-95 transition-all"
        >
          RETURN TO DASHBOARD
        </button>
      </div>

      {/* Footer System Code Info */}
      <div className="absolute bottom-6 text-[10px] text-slate-600 font-mono tracking-widest">
        SYS_STATUS: ERR_ROUTE_NOT_FOUND // PORT: 3000
      </div>

    </div>
  );
}