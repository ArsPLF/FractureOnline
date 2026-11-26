import { useState } from 'react';
import { TEAM_INFO } from '../data/teamData';

interface FractureLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<FractureLogoProps['size']>, string> = {
  sm: 'w-8 h-8',
  md: 'w-12 h-12',
  lg: 'w-20 h-20 sm:w-24 sm:h-24',
  hero: 'w-full h-full',
};

export function FractureLogo({ size = 'sm', className = '' }: FractureLogoProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#0a0a0a] border border-neutral-300 dark:border-neutral-800 flex items-center justify-center shrink-0 ${SIZE_CLASSES[size]} ${className}`}
    >
      {!hasError ? (
        <img
          src={TEAM_INFO.logoUrl}
          alt="Fracture FTC Robotics logo"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover select-none"
        />
      ) : (
        <svg
          viewBox="0 0 64 64"
          className="w-2/3 h-2/3 text-white"
          fill="none"
          aria-label="Fracture emblem"
        >
          <path
            d="M38 6L28 24L36 31L22 58"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="square"
          />
          <path
            d="M19 16L30 25M34 32L44 43"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="square"
          />
        </svg>
      )}
    </div>
  );
}
