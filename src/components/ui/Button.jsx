import React from 'react';

export const Button = ({ children, variant = "primary", type = "button", disabled = false, className = "", ...props }) => {
  const base = "px-4 py-2 rounded-lg font-semibold transition";
  const variants = {
    primary: "bg-green-600 text-white hover:bg-green-700",
    outline: "border border-green-600 text-green-600 hover:bg-green-50",
  };
  return (
    <button type={type} disabled={disabled} className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};