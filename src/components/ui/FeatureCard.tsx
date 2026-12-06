import { cn } from '@/lib/utils';
import { type LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
  iconColor?: string;
  iconBg?: string;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  className,
  iconColor = 'text-[#0066FF]',
  iconBg = 'bg-[#E8F0FF]',
}: FeatureCardProps) {
  return (
    <div className={cn('card card-hover p-6 flex flex-col gap-4', className)}>
      <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0', iconBg)}>
        <Icon className={cn('w-6 h-6', iconColor)} />
      </div>
      <div>
        <h3 className="text-base font-semibold text-[#101828] mb-2">{title}</h3>
        <p className="text-sm text-[#667085] leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
