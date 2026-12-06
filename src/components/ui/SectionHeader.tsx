import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  badge,
  title,
  highlight,
  description,
  align = 'center',
  className,
}: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  // If highlight is provided, replace it in the title with styled version
  const renderTitle = () => {
    if (!highlight || !title.includes(highlight)) {
      return <span>{title}</span>;
    }
    const parts = title.split(highlight);
    return (
      <>
        {parts[0]}
        <span className="text-gradient">{highlight}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <div className={cn('flex flex-col gap-4', alignClass, className)}>
      {badge && (
        <span className="badge badge-primary">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-[#101828] max-w-2xl">
        {renderTitle()}
      </h2>
      {description && (
        <p className={cn('text-lg text-[#667085] max-w-xl', align === 'center' && 'mx-auto')}>
          {description}
        </p>
      )}
    </div>
  );
}
