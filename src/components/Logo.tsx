import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

const Logo: React.FC<LogoProps> = ({ className = '', variant = 'light' }) => {
  const fillColor = variant === 'light' ? '#ffffff' : '#0a0a0a';
  const gradientId = `logo-gradient-${variant}`;
  
  return (
    <svg 
      viewBox="0 0 240 36" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={variant === 'light' ? '#ffffff' : '#1a1a1a'} />
          <stop offset="100%" stopColor={variant === 'light' ? '#a0a0a0' : '#0a0a0a'} />
        </linearGradient>
      </defs>
      
      {/* O */}
      <circle cx="18" cy="18" r="14" fill="none" stroke={fillColor} strokeWidth="4"/>
      
      {/* P */}
      <path d="M44 4 L44 32 M44 4 L58 4 Q68 4 68 14 Q68 24 58 24 L44 24" 
            fill="none" stroke={fillColor} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      
      {/* E */}
      <path d="M80 4 L80 32 M80 4 L98 4 M80 18 L95 18 M80 32 L98 32" 
            fill="none" stroke={fillColor} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      
      {/* N with diagonal cut */}
      <g>
        <path d="M110 32 L110 4 L130 32 L130 4" 
              fill="none" stroke={fillColor} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
        {/* Diagonal cut effect */}
        <polygon points="120,4 134,4 134,18 120,32" fill={`url(#${gradientId})`} opacity="0.3"/>
      </g>
      
      {/* Dot */}
      <circle cx="148" cy="28" r="4" fill={fillColor}/>
      
      {/* E */}
      <path d="M164 4 L164 32 M164 4 L182 4 M164 18 L179 18 M164 32 L182 32" 
            fill="none" stroke={fillColor} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      
      {/* T */}
      <path d="M194 4 L218 4 M206 4 L206 32" 
            fill="none" stroke={fillColor} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
};

export default Logo;
