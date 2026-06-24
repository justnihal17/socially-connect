import React from 'react';
import { cn } from '../../utils/cn';
import { LucideIcon } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  variant?: 'solid' | 'outline' | 'glow' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  className?: string;
  type?: 'submit' | 'reset' | 'button';
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export function Button({
  children,
  variant = 'solid',
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  className,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-display font-semibold rounded-full transition-all duration-300 pointer-events-auto cursor-pointer select-none';
  
  const sizeStyles = {
    sm: 'text-xs px-5 py-2.5 gap-1.5',
    md: 'text-sm px-7 py-3.5 gap-2',
    lg: 'text-base px-9 py-4.5 gap-2.5',
  };

  const variantStyles = {
    solid: 'bg-[#0052ff] hover:bg-[#0041cc] text-white hover:scale-105 hover:shadow-[0_12px_32px_rgba(0,82,255,0.4)] active:scale-95 duration-300 ease-out',
    outline: 'bg-[#111111] border border-transparent hover:border-[#0052ff] text-white active:scale-95 duration-300 ease-out',
    glow: 'bg-[#0052ff] text-white hover:scale-105 hover:shadow-[0_12px_32px_rgba(0,82,255,0.4)] active:scale-95 duration-300 ease-out',
    glass: 'bg-[#111111] border border-transparent hover:border-[#0052ff] text-white active:scale-95 duration-300 ease-out',
  };

  return (
    <button
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {Icon && iconPosition === 'left' && (
        <Icon className={cn(
          "transition-transform duration-300",
          size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'
        )} />
      )}
      
      <span>{children}</span>

      {Icon && iconPosition === 'right' && (
        <Icon className={cn(
          "transition-transform duration-300 group-hover:translate-x-1",
          size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'
        )} />
      )}
    </button>
  );
}
