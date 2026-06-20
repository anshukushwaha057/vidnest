import React from 'react';

const Error = ({ message }) => {
  if (!message) return null;

  return (
    <div className="mb-4 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-700 animate-fade-in shadow-sm dark:border-red-900/30 dark:bg-red-950/20 dark:text-red-400">
      {/* Warning Icon */}
      <svg
        className="h-5 w-5 flex-shrink-0 text-red-500 dark:text-red-400"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="2"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="1"
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
        />
      </svg>

      {/* Error Text */}
      <div className="font-medium leading-relaxed">
        {message}
      </div>
    </div>
  );
};

export default Error;