import { cn } from '@/lib/utils';

interface LogoProps {
  variant?: 'default' | 'white';
  className?: string;
}

export function Logo({ variant = 'default', className }: LogoProps) {
  const isWhite = variant === 'white';

  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      {/* Icon Mark */}
      <div className="relative w-8 h-8 flex-shrink-0">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#0066FF" />
          {/* Cross / Plus symbol */}
          <rect x="13.5" y="7" width="5" height="18" rx="2.5" fill="white" />
          <rect x="7" y="13.5" width="18" height="5" rx="2.5" fill="white" />
          {/* Small dot accent */}
          <circle cx="22.5" cy="9.5" r="2.5" fill="white" opacity="0.4" />
        </svg>
      </div>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            'text-base font-bold tracking-tight',
            isWhite ? 'text-white' : 'text-[#101828]'
          )}
        >
          DocConnect
        </span>
        <span
          className={cn(
            'text-xs font-semibold tracking-widest uppercase',
            isWhite ? 'text-blue-400' : 'text-[#0066FF]'
          )}
        >
          Pro
        </span>
      </div>
    </div>
  );
}
