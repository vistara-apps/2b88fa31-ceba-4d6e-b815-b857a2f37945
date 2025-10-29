import { ReactNode, ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'accent';
  className?: string;
}

export function Button({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}: ButtonProps) {
  const baseStyles = 'px-6 py-3 rounded-lg font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantStyles = {
    primary: 'bg-primary text-bg hover:bg-accent shadow-md hover:shadow-lg hover:scale-105',
    secondary: 'bg-surface text-text-light border border-primary/20 hover:border-primary hover:bg-primary/10',
    ghost: 'bg-transparent text-text-light hover:bg-surface',
    accent: 'bg-accent text-bg hover:bg-primary shadow-md hover:shadow-lg',
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
