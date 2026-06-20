import React from 'react';

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px] space-y-4">
      {/* Outer Spinner */}
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-green-100 rounded-full opacity-30"></div>
        <div className="absolute inset-0 border-4 border-t-green-500 border-r-transparent rounded-full animate-spin"></div>
      </div>
      
      {/* Animated Text */}
      <span className="text-sm font-semibold tracking-widest text-green-400 uppercase animate-pulse">
        Loading...
      </span>
    </div>
  );
};

export default Loader;