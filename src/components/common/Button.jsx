import React from "react";

const Button = ({ children, active, onClick, variant = "default" }) => {
  const baseStyles = "px-4 py-2 rounded-lg font-medium transition-colors";
  const variants = {
    default: active
      ? "bg-blue-600 text-white"
      : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200",
    icon: "p-2 hover:bg-gray-100 rounded-lg",
  };

  return (
    <button onClick={onClick} className={`${baseStyles} ${variants[variant]}`}>
      {children}
    </button>
  );
};

export default Button;
