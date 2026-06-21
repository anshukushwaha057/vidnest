import React from 'react';

export default function UnderConstruction() {
  return (
    /* FULL PAGE WRAPPER: Dark futuristic theme */
    <div className="min-h-screen w-full bg-[#090b1a] flex flex-col items-center justify-center p-6 text-center select-none relative overflow-hidden">
      
      {/* Background Decorative Neon Glows */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none animate-pulse [animation-duration:4s]"></div>
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-[130px] pointer-events-none animate-pulse [animation-duration:6s]"></div>

      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 border border-slate-800/10 grid grid-cols-4 pointer-events-none">
        <div className="border-r border-slate-800/5"></div>
        <div className="border-r border-slate-800/5"></div>
        <div className="border-r border-slate-800/5"></div>
        <div></div>
      </div>

      {/* Main Content Box */}
      <div className="max-w-lg z-10 space-y-6 px-4">
        
        {/* Animated Cyber Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-[10px] font-bold text-cyan-400 tracking-widest uppercase shadow-[0_0_15px_rgba(34,211,238,0.1)]">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
          System Update Live
        </div>

        {/* Big Heading */}
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
          Project Under <br />
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(34,211,238,0.2)]">
            Development
          </span>
        </h1>

        {/* Message */}
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed max-w-md mx-auto">
          We are currently deploying fresh components and optimizing the dashboard. We'll be live with the new features shortly.
        </p>

        {/* Progress Tracker Bar Simulation */}
        <div className="w-full max-w-xs mx-auto bg-slate-900/80 border border-slate-800 rounded-full h-3 p-0.5 overflow-hidden">
          <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full animate-[pulse_1.5s_infinite] shadow-[0_0_10px_rgba(34,211,238,0.5)] w-[75%]"></div>
        </div>

      </div>

      {/* Footer Status */}
      <div className="absolute bottom-6 text-[10px] text-slate-600 font-mono tracking-widest">
        BUILD_VERSION: v1.0.4 // STATUS: MAKING_IT_AWESOME
      </div>

    </div>
  );
}