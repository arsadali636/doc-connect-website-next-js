import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { siteConfig } from '@/lib/config';
import { JobCard } from '@/components/ui/JobCard';
import { CtaSection } from '@/components/sections/CtaSection';
import type { JobPost } from '@/types';

export const metadata: Metadata = {
  title: 'Healthcare Jobs & Career Opportunities — DocConnect Pro',
  description:
    'Discover healthcare job opportunities on DocConnect Pro. Browse positions for doctors, specialists, and healthcare professionals from hospitals and healthcare organizations.',
  alternates: { canonical: `${siteConfig.url}/jobs` },
};

// Sample UI data — clearly identified as preview content
const sampleJobs: JobPost[] = [
  { id: '1', title: 'Senior Cardiologist', organization: 'Apollo Hospitals', location: 'Mumbai, Maharashtra', type: 'Full-time', specialty: 'Cardiology', experience: '5+ years', postedAt: 'Preview', isUrgent: true },
  { id: '2', title: 'Consultant Neurologist', organization: 'Max Healthcare', location: 'Delhi, NCR', type: 'Full-time', specialty: 'Neurology', experience: '3+ years', postedAt: 'Preview' },
  { id: '3', title: 'Locum General Surgeon', organization: 'Fortis Hospital', location: 'Bangalore, Karnataka', type: 'Locum', specialty: 'Surgery', experience: '2+ years', postedAt: 'Preview', isUrgent: true },
  { id: '4', title: 'Paediatric Specialist', organization: 'Medanta Medicity', location: 'Gurgaon, Haryana', type: 'Part-time', specialty: 'Paediatrics', experience: '4+ years', postedAt: 'Preview' },
  { id: '5', title: 'Oncology Consultant', organization: 'Tata Memorial Hospital', location: 'Mumbai, Maharashtra', type: 'Full-time', specialty: 'Oncology', experience: '6+ years', postedAt: 'Preview' },
  { id: '6', title: 'Emergency Medicine Physician', organization: 'AIIMS', location: 'New Delhi', type: 'Contract', specialty: 'Emergency Medicine', experience: '2+ years', postedAt: 'Preview' },
  { id: '7', title: 'Radiologist', organization: 'SRL Diagnostics', location: 'Hyderabad, Telangana', type: 'Full-time', specialty: 'Radiology', experience: '3+ years', postedAt: 'Preview' },
  { id: '8', title: 'Anaesthesiologist', organization: 'Columbia Asia Hospitals', location: 'Pune, Maharashtra', type: 'Full-time', specialty: 'Anaesthesiology', experience: '4+ years', postedAt: 'Preview' },
  { id: '9', title: 'Dermatology Consultant', organization: 'Manipal Hospitals', location: 'Bangalore, Karnataka', type: 'Part-time', specialty: 'Dermatology', experience: '2+ years', postedAt: 'Preview' },
];

export default function JobsPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-white">
          <div className="container-site text-center max-w-3xl mx-auto">
            <span className="badge badge-primary mb-4 inline-flex">Career Opportunities</span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#101828] mb-6 leading-tight">
              Discover Opportunities That Move Your{' '}
              <span className="text-gradient">Medical Career Forward.</span>
            </h1>
            <p className="text-xl text-[#667085] leading-relaxed">
              Browse career opportunities curated specifically for healthcare
              professionals. From full-time hospital positions to locum roles,
              find the opportunity that fits your career goals.
            </p>
          </div>
        </section>

        {/* Jobs */}
        <section className="section-padding bg-[#F5F8FC]">
          <div className="container-site">
            {/* Preview notice */}
            <div className="mb-8 card p-5 border-l-4 border-[#0066FF] bg-[#E8F0FF] border-[#E8F0FF]">
              <p className="text-sm font-semibold text-[#101828] mb-1">📋 Preview Job Listings</p>
              <p className="text-sm text-[#667085]">
                These are sample job cards for design preview purposes. Sign in to DocConnect Pro to see real healthcare job opportunities posted by hospitals and healthcare organizations.
              </p>
              <a href={siteConfig.registerUrl} className="btn-primary text-sm mt-3 inline-flex px-5 py-2">
                Join to See Real Opportunities
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {sampleJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          </div>
        </section>

        {/* For Organizations */}
        <section className="section-padding bg-white">
          <div className="container-site text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-[#101828] mb-4">Are You a Healthcare Organization?</h2>
            <p className="text-[#667085] mb-6 leading-relaxed">
              Post your healthcare job opportunities on DocConnect Pro and reach a
              targeted audience of qualified medical professionals.
            </p>
            <a href={siteConfig.registerUrl} className="btn-primary text-base px-7 py-3.5">
              Post Opportunities on DocConnect Pro
            </a>
          </div>
        </section>

        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
