import React from 'react';

interface LogoProps {
  variant?: 'full' | 'horizontal' | 'mark' | 'text';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showTagline?: boolean;
}

export const LogoMark: React.FC<{ size?: number; className?: string }> = ({
  size = 48,
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* Top Floating Leaf */}
      <path
        d="M102 24 C100 10, 118 6, 126 18 C132 28, 122 46, 108 42 C104 40, 103 32, 102 24 Z"
        fill="#8CB833"
        stroke="#2E4A0C"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M108 34 C112 26, 118 20, 122 16"
        stroke="#2E4A0C"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Carrot Top Greens */}
      <path
        d="M152 24 L162 48 M168 18 L164 50 M178 30 L168 52"
        stroke="#477314"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Carrot Body */}
      <path
        d="M140 52 C158 50, 172 58, 166 84 C158 116, 136 142, 134 146 C130 144, 122 136, 128 106 C132 86, 132 54, 140 52 Z"
        fill="#FF6B01"
        stroke="#2E4A0C"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      {/* Carrot texture stripes */}
      <path d="M144 72 L154 70" stroke="#E65100" strokeWidth="4" strokeLinecap="round" />
      <path d="M138 92 L150 90" stroke="#E65100" strokeWidth="4" strokeLinecap="round" />
      <path d="M136 112 L144 110" stroke="#E65100" strokeWidth="4" strokeLinecap="round" />

      {/* Tomato Slice on right */}
      <path
        d="M136 92 C168 84, 192 108, 186 138 C182 154, 164 162, 138 152 Z"
        fill="#FF4343"
        stroke="#2E4A0C"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      {/* Tomato Inner Seeds & Core */}
      <path
        d="M146 106 C166 102, 178 116, 174 134 C162 142, 150 140, 144 128 Z"
        fill="#E52E2E"
      />
      <circle cx="156" cy="116" r="3" fill="#FFD54F" />
      <circle cx="166" cy="124" r="3.5" fill="#FFD54F" />
      <circle cx="158" cy="132" r="3" fill="#FFD54F" />

      {/* Broccoli on left */}
      <g>
        <path
          d="M62 76 C52 70, 36 78, 38 94 C26 98, 24 116, 34 126 C26 136, 34 154, 48 154 C54 154, 60 150, 64 144 C70 148, 80 146, 84 138 C88 126, 86 110, 80 100 C80 88, 72 78, 62 76 Z"
          fill="#86C438"
          stroke="#2E4A0C"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        {/* Broccoli texture dots */}
        <circle cx="48" cy="100" r="3.5" fill="#5E9619" />
        <circle cx="42" cy="120" r="4" fill="#5E9619" />
        <circle cx="56" cy="132" r="4" fill="#5E9619" />
        <circle cx="68" cy="116" r="3.5" fill="#5E9619" />
      </g>

      {/* Central Avocado Body (Outer Dark Green Skin) */}
      <path
        d="M98 34 C82 34, 66 54, 64 92 C62 134, 68 172, 98 174 C130 174, 136 136, 134 92 C132 54, 116 34, 98 34 Z"
        fill="#4A7514"
        stroke="#2E4A0C"
        strokeWidth="7"
        strokeLinejoin="round"
      />

      {/* Avocado Flesh (Creamy Yellow-Green) */}
      <path
        d="M98 44 C86 44, 74 60, 72 94 C70 130, 76 164, 98 164 C122 164, 126 130, 124 94 C122 60, 110 44, 98 44 Z"
        fill="#F6D649"
      />

      {/* Avocado Seed / Pit (Rich Warm Brown) */}
      <path
        d="M98 90 C84 90, 78 108, 80 128 C82 144, 90 152, 98 152 C108 152, 116 144, 118 128 C120 108, 112 90, 98 90 Z"
        fill="#823F1D"
        stroke="#451E07"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Pit Light Reflection */}
      <ellipse
        cx="92"
        cy="114"
        rx="4.5"
        ry="10"
        transform="rotate(-20 92 114)"
        fill="#C87343"
        opacity="0.8"
      />

      {/* Bottom Cradling Leaves */}
      <g>
        {/* Left Cradling Leaf */}
        <path
          d="M98 176 C76 168, 44 150, 36 172 C28 194, 66 220, 98 196 Z"
          fill="#8CC63F"
          stroke="#2E4A0C"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path
          d="M48 178 C64 182, 80 186, 94 186"
          stroke="#2E4A0C"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Right Cradling Leaf */}
        <path
          d="M98 176 C120 168, 152 150, 160 172 C168 194, 130 220, 98 196 Z"
          fill="#7CB32A"
          stroke="#2E4A0C"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path
          d="M148 178 C132 182, 116 186, 102 186"
          stroke="#2E4A0C"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Center Base Accent Leaf */}
        <path
          d="M98 172 C88 184, 88 198, 98 206 C108 198, 108 184, 98 172 Z"
          fill="#A3D942"
          stroke="#2E4A0C"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
};

export const Logo: React.FC<LogoProps> = ({
  variant = 'horizontal',
  size = 'md',
  className = '',
  showTagline = true,
}) => {
  // Dimension sizing map
  const markSizeMap = {
    sm: 34,
    md: 46,
    lg: 64,
    xl: 96,
  };

  const markSize = markSizeMap[size] || 46;

  // Mark-only variant
  if (variant === 'mark') {
    return <LogoMark size={markSize} className={className} />;
  }

  // Full Stacked / Vertical Lockup (matching the exact frame card)
  if (variant === 'full') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        <LogoMark size={markSize} className="mb-2.5 drop-shadow-xs" />
        <div className="flex items-center justify-center gap-1.5 font-extrabold tracking-tight text-[#354B00]">
          <span
            className={`${
              size === 'xl'
                ? 'text-3xl tracking-tight'
                : size === 'lg'
                ? 'text-2xl'
                : 'text-xl'
            } font-black`}
          >
            ROOT
          </span>
          <span
            className={`${
              size === 'xl' ? 'text-3xl' : size === 'lg' ? 'text-2xl' : 'text-xl'
            } font-black text-[#FF6B01]`}
          >
            &amp;
          </span>
          <span
            className={`${
              size === 'xl'
                ? 'text-3xl tracking-tight'
                : size === 'lg'
                ? 'text-2xl'
                : 'text-xl'
            } font-black`}
          >
            BASKET
          </span>
        </div>
        {showTagline && (
          <span
            className={`font-bold tracking-widest uppercase text-gray-500 mt-1 ${
              size === 'xl'
                ? 'text-xs'
                : size === 'lg'
                ? 'text-[11px]'
                : 'text-[9px]'
            }`}
          >
            FRESH CHOICES, EVERY DAY
          </span>
        )}
      </div>
    );
  }

  // Text-only variant
  if (variant === 'text') {
    return (
      <div className={`flex flex-col ${className}`}>
        <div className="flex items-baseline gap-1 font-extrabold tracking-tight text-[#354B00]">
          <span className="font-black text-xl">ROOT</span>
          <span className="font-black text-xl text-[#FF6B01]">&amp;</span>
          <span className="font-black text-xl">BASKET</span>
        </div>
        {showTagline && (
          <span className="font-bold text-[9px] tracking-widest uppercase text-gray-500 mt-0.5">
            FRESH CHOICES, EVERY DAY
          </span>
        )}
      </div>
    );
  }

  // Horizontal variant (default for navbar/header)
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <LogoMark size={markSize} className="drop-shadow-xs" />
      <div className="flex flex-col text-left">
        <div className="flex items-baseline gap-1 font-extrabold tracking-tight text-[#354B00] leading-none">
          <span
            className={`${
              size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl sm:text-2xl'
            } font-black tracking-tight`}
          >
            ROOT
          </span>
          <span
            className={`${
              size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl sm:text-2xl'
            } font-black text-[#FF6B01]`}
          >
            &amp;
          </span>
          <span
            className={`${
              size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl sm:text-2xl'
            } font-black tracking-tight`}
          >
            BASKET
          </span>
        </div>
        {showTagline && (
          <span
            className={`font-bold tracking-widest uppercase text-gray-500 mt-1 ${
              size === 'sm' ? 'text-[8px]' : 'text-[9px] sm:text-[10px]'
            }`}
          >
            FRESH CHOICES, EVERY DAY
          </span>
        )}
      </div>
    </div>
  );
};
