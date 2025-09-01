import React from 'react';
import Image from 'next/image';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({ className = '', size = 'md' }: LogoProps) {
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
        priority
      />
    </div>
  );
} 