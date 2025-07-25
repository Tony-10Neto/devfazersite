import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({ className = '', size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-4xl'
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className={`${sizeClasses[size]} font-bold flex items-center`}>
        <div className="bg-[#210123] text-white px-3 py-1 rounded-lg">
          Dev
        </div>
        <span className="text-[#910142] ml-2">Fazer</span>
      </div>
    </div>
  );
} 