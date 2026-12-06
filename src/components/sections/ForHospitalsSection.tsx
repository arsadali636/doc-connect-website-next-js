import {
  Search,
  UserCheck,
  FileText,
  TrendingUp,
  Shield,
  Clock,
} from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { siteConfig } from '@/lib/config';

const benefits = [
  {
    icon: Search,
    title: 'Discover Qualified Medical Talent',
    description:
      'Search through a growing network of verified healthcare professionals to find the right fit for your organization.',
  },
  {
    icon: UserCheck,
    title: 'Connect with the Right Professionals',
    description:
      'Reach out directly to doctors and specialists. Build professional relationships that benefit your healthcare organization.',
  },
  {
    icon: FileText,
    title: 'Share Career Opportunities',
    description:
      'Post job listings that reach a targeted audience of healthcare professionals actively seeking opportunities.',
  },
  {
    icon: TrendingUp,
    title: 'Build Your Employer Brand',
    description:
      'Create an organization profile that showcases your healthcare institution and what makes it a great place to work.',
  },
  {
    icon: Shield,
    title: 'Professional Platform',
    description:
      'All interactions happen within a professional, healthcare-focused environment designed for medical organizations.',
  },
  {
    icon: Clock,
    title: 'Efficient Hiring Process',
    description:
      'Streamline your healthcare recruitment with direct connections to qualified professionals in your specialty area.',
  },
];

export function ForHospitalsSection() {
  return (
    <section className="section-padding bg-[#101828] text-white relative overflow-hidden" id="for-hospitals">
      {/* Decorative */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 10% 50%, #0066FF 0%, transparent 50%),
            radial-gradient(circle at 90% 20%, #2563EB 0%, transparent 40%)`,
        }}
      />

      <div className="container-site relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <span className="badge bg-white/10 text-blue-300 mb-4 inline-flex">
              🏥 For Hospitals & Healthcare Organizations
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-6">
              Connect with Qualified{' '}
              <span className="text-[#0066FF]">Healthcare Professionals</span>
            </h2>
            <p className="text-lg text-white/70 mb-8 leading-relaxed">
              DocConnect Pro provides healthcare organizations with direct access
              to a professional network of doctors and specialists. Discover
              talent, share opportunities, and build meaningful professional
              relationships within the healthcare community.
            </p>
            <a
              href={siteConfig.registerUrl}
              className="btn-primary text-base px-7 py-3.5 inline-flex items-center gap-2"
            >
              Get Started for Free
            </a>
          </div>

          {/* Right — Benefits grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0066FF]/20 flex items-center justify-center mb-3">
                  <benefit.icon size={18} className="text-[#0066FF]" />
                </div>
                <h3 className="text-sm font-semibold text-white mb-1.5">{benefit.title}</h3>
                <p className="text-xs text-white/60 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
