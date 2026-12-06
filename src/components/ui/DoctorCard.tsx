import { CheckCircle2, UserPlus } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Doctor } from '@/types';

interface DoctorCardProps {
  doctor: Doctor;
  className?: string;
  showConnect?: boolean;
}

export function DoctorCard({ doctor, className, showConnect = true }: DoctorCardProps) {
  const initials = doctor.name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('');

  return (
    <div className={cn('card card-hover p-5 flex flex-col items-center text-center gap-3', className)}>
      {/* Avatar */}
      <div className="relative">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-[#0066FF] font-bold text-lg flex-shrink-0">
          {initials}
        </div>
        {doctor.isVerified && (
          <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 bg-white rounded-full flex items-center justify-center">
            <CheckCircle2 size={14} className="text-[#0066FF]" fill="#0066FF" />
          </div>
        )}
      </div>

      {/* Info */}
      <div>
        <h3 className="text-sm font-semibold text-[#101828]">{doctor.name}</h3>
        <p className="text-xs text-[#667085] mt-0.5">{doctor.specialty}</p>
        {doctor.hospital && (
          <p className="text-xs text-[#98A2B3] mt-0.5">{doctor.hospital}</p>
        )}
      </div>

      {doctor.connectionCount !== undefined && (
        <p className="text-xs text-[#667085]">
          {doctor.connectionCount.toLocaleString()} connections
        </p>
      )}

      {/* Connect Button */}
      {showConnect && (
        <button className="w-full flex items-center justify-center gap-1.5 text-xs font-medium text-[#0066FF] border border-[#0066FF] rounded-lg py-2 px-3 hover:bg-[#E8F0FF] transition-colors">
          <UserPlus size={13} />
          Connect
        </button>
      )}
    </div>
  );
}
