import React from 'react';

interface RajendraLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
  showText?: boolean;
}

export const RajendraLogo: React.FC<RajendraLogoProps> = ({
  size = 'md',
  variant = 'light',
  showText = true,
}) => {
  const iconDimensions =
    size === 'sm'
      ? 'w-7 h-7'
      : size === 'lg'
      ? 'w-10 h-10 sm:w-11 sm:h-11'
      : 'w-7 h-7 sm:w-8 sm:h-8';

  const textSize =
    size === 'sm'
      ? 'text-xs sm:text-base'
      : size === 'lg'
      ? 'text-lg sm:text-2xl'
      : 'text-sm sm:text-base xl:text-lg';

  const primaryText = variant === 'dark' ? 'text-white' : 'text-slate-900';
  const accentText = variant === 'dark' ? 'text-emerald-400' : 'text-emerald-700';

  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0">
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDimensions} shrink-0`}
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="12"
          fill={variant === 'dark' ? '#064E3B' : '#ECFDF5'}
          stroke={variant === 'dark' ? '#10B981' : '#047857'}
          strokeWidth="2"
        />
        {/* Architectural Pharmacy Cross */}
        <path
          d="M20 10H28V20H38V28H28V38H20V28H10V20H20V10Z"
          fill={variant === 'dark' ? '#10B981' : '#047857'}
        />
        {/* Inner Capsule / Care Leaf Cutout */}
        <path
          d="M24 14C26.2 14 28 15.8 28 18V30C28 32.2 26.2 34 24 34C21.8 34 20 32.2 20 30V18C20 15.8 21.8 14 24 14Z"
          fill={variant === 'dark' ? '#064E3B' : '#FFFFFF'}
        />
        <path
          d="M17.5 30.5C18.5 23.8 22.8 19.2 30.2 17.6C29.4 24.4 25.1 29.1 17.5 30.5Z"
          fill={variant === 'dark' ? '#34D399' : '#059669'}
        />
      </svg>

      {showText && (
        <span className={`font-display font-extrabold tracking-tight ${textSize} ${primaryText}`}>
          RAJENDRA <span className={accentText}>PHARMA CARE</span>
        </span>
      )}
    </span>
  );
};
