import React from 'react';
import { cn } from '../../utils/cn';

interface SectionHeaderProps {
  tagline: string;
  title: string;
  description?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export function SectionHeader({
  tagline,
  title,
  description,
  align = 'center',
  className,
}: SectionHeaderProps) {
  const alignmentStyles = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  return (
    <div className={cn('flex flex-col mb-16 sm:mb-20', alignmentStyles[align], className)}>
      {tagline && (
        <span className="font-mono text-xs tracking-widest text-[#0052ff] font-semibold uppercase mb-4 px-4.5 py-1.5 bg-[#0052ff]/10 rounded-full border border-[#0052ff]/20">
          {tagline}
        </span>
      )}
      
      <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[#111111] tracking-tight max-w-3xl leading-snug">
        {title}
      </h2>
      
      {description && (
        <p className="font-sans font-normal text-sm sm:text-base md:text-lg text-[#666666] mt-4 max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
