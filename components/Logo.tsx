import React from 'react';

interface LogoProps {
  variant?: 'full' | 'icon';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'full', className = "" }) => {
  if (variant === 'icon') {
    return (
      <svg
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path d="M50,5 a45,45 0 1,0 0,90 a45,45 0 1,0 0,-90" fill="none" />
        <path id="circlePath" d="M15,50 a35,35 0 1,1 70,0" fill="none" />
        <path id="reverseCirclePath" d="M85,50 a35,35 0 1,1 -70,0" fill="none" />
        <g fill="#22d3ee">
          <path d="M85,50 A35,35 0 0 1 15,50 A20,20 0 0 0 85,50 Z" />
          <text fontFamily="Inter, sans-serif" fontSize="14" fontWeight="bold">
            <textPath href="#circlePath" startOffset="50%" textAnchor="middle">AURA</textPath>
          </text>
        </g>
        <g fill="#374151">
          <path d="M15,50 A35,35 0 0 0 85,50 A20,20 0 0 1 15,50 Z" />
          <text fontFamily="Inter, sans-serif" fontSize="14" fontWeight="bold">
            <textPath href="#reverseCirclePath" startOffset="50%" textAnchor="middle">FORGE</textPath>
          </text>
        </g>
        <path d="M50 36 L55 48 L68 50 L55 52 L50 64 L45 52 L32 50 L45 48 Z" fill="white" />
      </svg>
    );
  }

  // 'full' variant
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <img src="/AuraForge_logo.png" alt="AuraForge Logo" className="max-w-xs w-full h-auto" />
    </div>
  );
};
