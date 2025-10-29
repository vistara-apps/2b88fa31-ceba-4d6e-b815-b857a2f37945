import { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  variant?: 'default' | 'error' | 'success';
}

export function Input({ variant = 'default', className = '', ...props }: InputProps) {
  const baseStyles = 'w-full bg-surface rounded-lg px-4 py-3 text-text-light placeholder-text-dark focus:outline-none transition-all';
  
  const variantStyles = {
    default: 'border border-primary/20 focus:border-primary',
    error: 'border border-error focus:border-error',
    success: 'border border-success focus:border-success',
  };

  return (
    <input
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    />
  );
}
