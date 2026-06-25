import React from "react";

const LoadingSpinner = ({ message = "Establishing Secure Connection..." }) => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center z-50">
      <div className="relative w-16 h-16 mb-8">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-100 rounded-full"></div>
        <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
      </div>
      <h2 className="text-lg font-semibold text-gray-900 animate-pulse">
        Soviotech Enterprise
      </h2>
      <p className="text-sm text-gray-500 mt-2">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
