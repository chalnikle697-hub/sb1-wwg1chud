import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-gray-950 flex items-center justify-center z-50">
      <div className="relative">
        <div className="w-20 h-20 border-4 border-gray-800 border-t-cyan-400 rounded-full animate-spin"></div>
        <div className="absolute inset-0 w-20 h-20 border-4 border-transparent border-r-purple-500 rounded-full animate-spin animate-reverse" style={{ animationDuration: '1.5s' }}></div>
      </div>
      <div className="absolute mt-32 text-cyan-400 text-lg font-light tracking-wider animate-pulse">
        Loading Experience...
      </div>
    </div>
  );
};

export default LoadingSpinner;