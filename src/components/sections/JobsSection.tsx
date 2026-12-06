import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { JobCard } from '@/components/ui/JobCard';
import type { JobPost } from '@/types';
import { siteConfig } from '@/lib/config';

// Sample UI data — clearly identified as preview content
const sampleJobs: JobPost[] = [
  {
    id: '1',
    title: 'Senior Cardiologist',
    organization: 'Apollo Hospitals',
    location: 'Mumbai, Maharashtra',
    type: 'Full-time',
    specialty: 'Cardiology',
    experience: '5+ years',
    postedAt: 'Sample listing',
    isUrgent: true,
  },
  {
    id: '2',
    title: 'Consultant Neurologist',
    organization: 'Max Healthcare',
    location: 'Delhi, NCR',
    type: 'Full-time',
    specialty: 'Neurology',
    experience: '3+ years',
    postedAt: 'Sample listing',
  },
  {
    id: '3',
    title: 'Locum General Surgeon',
    organization: 'Fortis Hospital',
    location: 'Bangalore, Karnataka',
    type: 'Locum',
    specialty: 'Surgery',
    experience: '2+ years',
    postedAt: 'Sample listing',
    isUrgent: true,
  },
  {
    id: '4',
    title: 'Paediatric Specialist',
    organization: 'Medanta Medicity',
    location: 'Gurgaon, Haryana',
    type: 'Part-time',
    specialty: 'Paediatrics',
    experience: '4+ years',
    postedAt: 'Sample listing',
  },
  {
    id: '5',
    title: 'Oncology Consultant',
    organization: 'Tata Memorial Hospital',
    location: 'Mumbai, Maharashtra',
    type: 'Full-time',
    specialty: 'Oncology',
    experience: '6+ years',
    postedAt: 'Sample listing',
  },
  {
    id: '6',
    title: 'Emergency Medicine Physician',
    organization: 'AIIMS',
    location: 'New Delhi',
    type: 'Contract',
    specialty: 'Emergency Medicine',
    experience: '2+ years',
    postedAt: 'Sample listing',
  },
];

export function JobsSection() {
  return (
    <section className="section-padding bg-[#F5F8FC]" id="jobs">
      <div className="container-site">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            badge="Career Opportunities"
            title="Discover Opportunities That Move Your Medical Career Forward."
            highlight="Medical Career Forward."
            align="left"
          />
          <Link
            href="/jobs"
            className="flex-shrink-0 btn-secondary text-sm px-5 py-2.5 self-start md:self-end"
          >
            View All Jobs <ArrowRight size={15} />
          </Link>
        </div>

        {/* Preview notice */}
        <div className="mb-6 flex items-center gap-2 bg-[#E8F0FF] rounded-xl px-4 py-3">
          <span className="text-xs text-[#0066FF] font-medium">
            📋 These are sample job cards for design preview. Sign in to see real healthcare job opportunities.
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sampleJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <a href={siteConfig.registerUrl} className="btn-primary text-base px-8 py-3.5">
            Join to See Real Opportunities
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
