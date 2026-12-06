import { CheckCircle2, MapPin, Clock, Briefcase } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { JobPost } from '@/types';

interface JobCardProps {
  job: JobPost;
  className?: string;
}

const typeColors: Record<string, string> = {
  'Full-time': 'bg-blue-50 text-blue-700',
  'Part-time': 'bg-purple-50 text-purple-700',
  Contract: 'bg-orange-50 text-orange-700',
  Locum: 'bg-green-50 text-green-700',
};

export function JobCard({ job, className }: JobCardProps) {
  return (
    <div className={cn('card card-hover p-5 flex flex-col gap-4', className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {/* Hospital avatar placeholder */}
          <div className="w-11 h-11 rounded-xl bg-[#F5F8FC] border border-[#E4EAF2] flex items-center justify-center flex-shrink-0">
            <Briefcase size={18} className="text-[#0066FF]" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#101828] leading-snug">{job.title}</h3>
            <p className="text-xs text-[#667085] mt-0.5">{job.organization}</p>
          </div>
        </div>
        {job.isUrgent && (
          <span className="badge badge-primary text-xs flex-shrink-0">Urgent</span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 text-xs text-[#667085]">
        <span className="flex items-center gap-1">
          <MapPin size={12} />
          {job.location}
        </span>
        <span className="flex items-center gap-1">
          <Clock size={12} />
          {job.postedAt}
        </span>
        {job.experience && (
          <span className="flex items-center gap-1">
            <CheckCircle2 size={12} />
            {job.experience}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between pt-1">
        <span className={cn('badge text-xs', typeColors[job.type] ?? 'bg-gray-100 text-gray-700')}>
          {job.type}
        </span>
        {job.specialty && (
          <span className="text-xs text-[#667085] bg-[#F5F8FC] px-2.5 py-1 rounded-full">
            {job.specialty}
          </span>
        )}
      </div>
    </div>
  );
}
