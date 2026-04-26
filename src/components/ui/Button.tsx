import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick: () => void;
}

const Button = ({ children, className = '', onClick }: ButtonProps) => {
  return (
    <button
      className={`bg-primary text-foreground hover:bg-primary-dark focus:ring-2 focus:ring-primary-dark transition-all duration-200 ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;