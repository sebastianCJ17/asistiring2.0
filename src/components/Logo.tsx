import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'color' | 'white' | 'dark';
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = 'h-12',
  variant = 'color',
  showTagline = true,
}) => {
  const orangeColor = '#e94e1b';
  const greyColor = '#3d3d3c';
  const tealColor = variant === 'color' ? '#02668d' : variant === 'white' ? '#ffffff' : '#111827';
  const finalOrange = variant === 'white' ? '#ffffff' : orangeColor;
  const finalGrey = variant === 'white' ? '#ffffff' : greyColor;

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 400 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
      >
        {/* Roof Graphic Structure */}
        {/* Orange roof slice (left) */}
        <path
          d="M 60 55 L 105 15 L 140 45 L 130 52 L 105 30 L 73 58 Z"
          fill={finalOrange}
        />
        {/* Grey/Dark roof slice (right) */}
        <path
          d="M 112 15 L 145 45 L 135 52 L 112 30 L 100 41 L 93 35 Z"
          fill={finalGrey}
          opacity={variant === 'white' ? 0.8 : 1}
        />

        {/* Text Area */}
        <text
          x="160"
          y="64"
          fontFamily="'Lato', 'Inter', sans-serif"
          fontWeight="bold"
          fontSize="48"
          letterSpacing="0.5"
          fill={tealColor}
        >
          ASISTIR
        </text>

        {showTagline && (
          <text
            x="162"
            y="92"
            fontFamily="'Lato', 'Inter', sans-serif"
            fontWeight="500"
            fontSize="18"
            letterSpacing="8.5"
            fill={variant === 'white' ? '#f3f4f6' : '#4b5563'}
          >
            INGENIERÍA
          </text>
        )}
      </svg>
    </div>
  );
};
