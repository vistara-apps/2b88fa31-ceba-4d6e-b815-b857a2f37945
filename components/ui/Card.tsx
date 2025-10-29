import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  variant?: 'default' | 'outlined';
  className?: string;
}

export function Card({ children, variant = 'default', className = '' }: CardProps) {
  const baseStyles = 'rounded-lg p-6';
  const variantStyles = {
    default: 'bg-surface shadow-card',
    outlined: 'bg-surface border border-primary/20',
  };

  return (
    <div className={`${baseStyles} ${variantStyles[variant]} ${className}`}>
      {children}
    </div>
  );
}
