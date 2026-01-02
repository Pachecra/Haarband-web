import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'white';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "px-6 py-3 font-sans font-semibold transition-all duration-300 rounded-sm tracking-wide text-sm uppercase";
  
  const variants = {
    primary: "bg-stone-850 text-white hover:bg-gold-600 hover:shadow-lg border border-stone-850 hover:border-gold-600",
    outline: "bg-transparent border border-stone-850 text-stone-850 hover:bg-stone-850 hover:text-white",
    white: "bg-white text-stone-850 hover:bg-stone-100 shadow-md"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};