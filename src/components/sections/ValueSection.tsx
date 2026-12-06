import {
  UserCircle,
  Network,
  Briefcase,
  MessageSquare,
  Shield,
  TrendingUp,
} from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';

const values = [
  {
    icon: UserCircle,
    title: 'Built for Healthcare Professionals',
    description:
      'Every feature is designed with doctors, specialists, and healthcare professionals in mind. This is your professional space.',
  },
  {
    icon: Network,
    title: 'Professional Medical Networking',
    description:
      'Connect with colleagues, mentors, and peers in a professional environment that respects the medical profession.',
  },
  {
    icon: Briefcase,
    title: 'Career Opportunities',
    description:
      'Discover and pursue career opportunities curated specifically for healthcare professionals across specialties.',
  },
  {
    icon: MessageSquare,
    title: 'Knowledge Sharing',
    description:
      'Share insights, engage in professional discussions, and contribute to the collective knowledge of your medical community.',
  },
  {
    icon: Shield,
    title: 'Professional Standards',
    description:
      'DocConnect Pro is a professional platform. We maintain the highest standards of professional conduct and privacy.',
  },
  {
    icon: TrendingUp,
    title: 'Healthcare Community',
    description:
      'Be part of a growing community of healthcare professionals who are shaping the future of medicine together.',
  },
];

export function ValueSection() {
  return (
    <section className="section-padding bg-[#F5F8FC]">
      <div className="container-site">
        <SectionHeader
          badge="Why DocConnect Pro"
          title="Built for the Healthcare Professional Community"
          highlight="Healthcare Professional Community"
          description="DocConnect Pro is not a generic networking platform. It is exclusively designed for and by the healthcare professional ecosystem."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {values.map((value) => (
            <div
              key={value.title}
              className="bg-white rounded-2xl border border-[#E4EAF2] p-6 hover:border-[#0066FF]/30 hover:shadow-md transition-all duration-200"
            >
              <div className="w-11 h-11 bg-[#E8F0FF] rounded-xl flex items-center justify-center mb-4">
                <value.icon className="w-5 h-5 text-[#0066FF]" />
              </div>
              <h3 className="text-base font-semibold text-[#101828] mb-2">{value.title}</h3>
              <p className="text-sm text-[#667085] leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
