import React from 'react';
import Image from 'next/image';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  // Visual scale multiplier to enlarge without affecting layout
  scale?: number;
}

export default function Logo({ className = '', size = 'md', scale = 1.5 }: LogoProps) {
  const sizeClasses = {
    sm: 'h-8 w-auto',
    md: 'h-10 w-auto',
    lg: 'h-16 w-auto'
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Image
        src="/images/devfazer-logo.png"
        alt="Dev Fazer"
        width={size === 'sm' ? 32 : size === 'md' ? 40 : 64}
        height={size === 'sm' ? 32 : size === 'md' ? 40 : 64}
        className={sizeClasses[size]}
        style={{ transform: `scale(${scale})`, transformOrigin: 'left center' }}
        priority
      />
    </div>
  );
} 