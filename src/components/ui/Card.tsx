import React from 'react';
import { cn } from '../../utils/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  hoverEffect?: boolean;
  glass?: boolean;
  className?: string;
  id?: string;
  key?: React.Key;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

export function Card({
  children,
  hoverEffect = true,
  glass = true,
  className,
  id,
  ...props
}: CardProps) {
  return (
    <div
      id={id}
      className={cn(
        'rounded-3xl border transition-all duration-300 overflow-hidden shadow-[0_8px_30px_rgba(229,231,235,0.4)]',
        glass ? 'bg-white/95 border-[#e5e7eb]' : 'bg-white border-[#e5e7eb]',
        hoverEffect && 'hover:scale-[1.03] hover:-translate-y-2.5 hover:shadow-[0_24px_48px_rgba(17,17,17,0.08)] hover:border-[#0052ff]/30',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
