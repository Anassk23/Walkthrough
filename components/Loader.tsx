
import React from 'react';

const Loader: React.FC<{ message: string }> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-white/80 rounded-lg shadow-md">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-lg font-semibold text-gray-700">{message}</p>
      <p className="mt-2 text-sm text-gray-500">The AI is analyzing your documents...</p>
    </div>
  );
};

export default Loader;
