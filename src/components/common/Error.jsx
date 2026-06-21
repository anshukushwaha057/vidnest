import React from 'react';

export default function Error({ message = "Something went wrong. Please try again.", onRetry }) {
  return (
    /* FULL PAGE WRAPPER: Bilkul 404 page jaisa structure */
    <div className="min-h-screen w-full bg-[#090b1a] flex flex-col items-center justify-center p-6 text-center select-none relative overflow-hidden z-[9999]">
      
      {/* Background Decorative Neon Glows (404 Page Style) */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 border border-slate-800/10 grid grid-cols-4 pointer-events-none">
        <div className="border-r border-slate-800/5"></div>
        <div className="border-r border-slate-800/5"></div>
        <div className="border-r border-slate-800/5"></div>
        <div></div>
      </div>

      {/* Actual Error Card Container */}
      <div className="w-full max-w-md bg-[#121636]/50 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-md text-center relative overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.3)] z-10">
        
        {/* Subtle Inner Card Glow */}
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

        {/* Warning Badge / Icon */}
        <div className="w-12 h-12 mx-auto rounded-xl border border-slate-700 bg-[#090b1a] flex items-center justify-center text-red-500 font-mono text-lg font-bold mb-4 drop-shadow-[0_0_10px_rgba(239,68,68,0.2)]">
          !
        </div>
        
        {/* Error Info */}
        <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
          System Error
        </h4>
        <p className="text-xs text-red-400/90 leading-relaxed mb-5">
          {message}
        </p>
        
        {/* Action Button */}
        {onRetry && (
          <button 
            onClick={onRetry}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-xs font-bold text-white tracking-wider shadow-lg shadow-cyan-500/20 transition-all active:scale-95"
          >
            RETRY CONNECTION
          </button>
        )}
      </div>

      {/* Footer System Code Info (404 Page Style) */}
      <div className="absolute bottom-6 text-[10px] text-slate-600 font-mono tracking-widest">
        SYS_STATUS: ERR_CONNECTION_FAILED
      </div>
    </div>
  );
}