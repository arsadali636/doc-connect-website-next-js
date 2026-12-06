import { UserCircle, Users, Briefcase, Share2 } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';

const steps = [
  {
    step: '01',
    icon: UserCircle,
    title: 'Create Your Professional Profile',
    description:
      'Build a comprehensive professional profile showcasing your specialization, qualifications, work history, and professional achievements.',
    color: 'bg-blue-50',
    iconColor: 'text-blue-600',
    borderColor: 'border-blue-200',
  },
  {
    step: '02',
    icon: Users,
    title: 'Connect with Healthcare Professionals',
    description:
      'Discover and connect with fellow doctors, specialists, hospital administrators, and healthcare colleagues in your field.',
    color: 'bg-indigo-50',
    iconColor: 'text-indigo-600',
    borderColor: 'border-indigo-200',
  },
  {
    step: '03',
    icon: Briefcase,
    title: 'Discover Career Opportunities',
    description:
      'Browse curated job listings and career opportunities from hospitals and healthcare organizations specifically for medical professionals.',
    color: 'bg-violet-50',
    iconColor: 'text-violet-600',
    borderColor: 'border-violet-200',
  },
  {
    step: '04',
    icon: Share2,
    title: 'Share Knowledge and Collaborate',
    description:
      'Post professional insights, engage in medical discussions, and contribute to a thriving healthcare community.',
    color: 'bg-purple-50',
    iconColor: 'text-purple-600',
    borderColor: 'border-purple-200',
  },
];

export function HowItWorksSection() {
  return (
    <section className="section-padding bg-white" id="how-it-works">
      <div className="container-site">
        <SectionHeader
          badge="How It Works"
          title="Your Journey on DocConnect Pro"
          highlight="DocConnect Pro"
          description="Getting started is simple. Follow these steps to build your professional healthcare network."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 relative">
          {/* Connector line (desktop only) */}
          <div
            aria-hidden="true"
            className="absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[#E4EAF2] to-transparent hidden lg:block"
          />

          {steps.map((step, i) => (
            <div key={step.title} className="flex flex-col gap-4 relative">
              {/* Step number + icon */}
              <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                <div
                  className={`relative w-20 h-20 rounded-2xl ${step.color} border ${step.borderColor} flex items-center justify-center flex-shrink-0`}
                >
                  <step.icon className={`w-8 h-8 ${step.iconColor}`} />
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-[#0066FF] text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <div className="lg:hidden">
                  <h3 className="text-base font-semibold text-[#101828]">{step.title}</h3>
                  <p className="text-sm text-[#667085] mt-1">{step.description}</p>
                </div>
              </div>

              {/* Copy (desktop only) */}
              <div className="hidden lg:block">
                <h3 className="text-base font-semibold text-[#101828] mb-2">{step.title}</h3>
                <p className="text-sm text-[#667085] leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
