import {
  UserCircle,
  Network,
  FileText,
  Briefcase,
  Building2,
  MessageSquare,
  Bell,
  Users,
  BookOpen,
  TrendingUp,
} from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FeatureCard } from '@/components/ui/FeatureCard';

const features = [
  {
    icon: UserCircle,
    title: 'Professional Doctor Profiles',
    description:
      'Showcase your qualifications, specializations, work history, and professional achievements in a comprehensive medical profile.',
    iconColor: 'text-blue-600',
    iconBg: 'bg-blue-50',
  },
  {
    icon: Network,
    title: 'Healthcare Networking',
    description:
      'Connect with fellow doctors, specialists, and healthcare professionals. Build a meaningful professional network.',
    iconColor: 'text-indigo-600',
    iconBg: 'bg-indigo-50',
  },
  {
    icon: FileText,
    title: 'Professional Feed',
    description:
      'Stay informed with a curated professional feed of medical insights, case discussions, and healthcare updates from your network.',
    iconColor: 'text-violet-600',
    iconBg: 'bg-violet-50',
  },
  {
    icon: Briefcase,
    title: 'Job Opportunities',
    description:
      'Discover career opportunities tailored for healthcare professionals — from full-time positions to locum roles.',
    iconColor: 'text-orange-600',
    iconBg: 'bg-orange-50',
  },
  {
    icon: Building2,
    title: 'Hospital & Healthcare Recruitment',
    description:
      'Healthcare organizations can connect with qualified medical professionals and share career opportunities.',
    iconColor: 'text-green-600',
    iconBg: 'bg-green-50',
  },
  {
    icon: MessageSquare,
    title: 'Secure Professional Messaging',
    description:
      'Communicate privately and professionally with colleagues, mentors, and healthcare organizations.',
    iconColor: 'text-teal-600',
    iconBg: 'bg-teal-50',
  },
  {
    icon: Bell,
    title: 'Smart Notifications',
    description:
      'Stay up to date with connection requests, messages, job alerts, and updates from your professional network.',
    iconColor: 'text-amber-600',
    iconBg: 'bg-amber-50',
  },
  {
    icon: Users,
    title: 'Professional Connections',
    description:
      'Manage and grow your professional connections. See mutual connections and expand your healthcare network.',
    iconColor: 'text-pink-600',
    iconBg: 'bg-pink-50',
  },
  {
    icon: BookOpen,
    title: 'Medical Community',
    description:
      'Join a community of healthcare professionals sharing knowledge, experiences, and insights.',
    iconColor: 'text-cyan-600',
    iconBg: 'bg-cyan-50',
  },
  {
    icon: TrendingUp,
    title: 'Career Development',
    description:
      'Access resources and opportunities to advance your medical career and professional growth.',
    iconColor: 'text-emerald-600',
    iconBg: 'bg-emerald-50',
  },
];

export function FeaturesSection() {
  return (
    <section className="section-padding bg-[#F5F8FC]" id="features">
      <div className="container-site">
        <SectionHeader
          badge="Platform Features"
          title="Everything You Need to Grow"
          highlight="to Grow"
          description="DocConnect Pro is packed with features designed specifically for healthcare professionals to connect, collaborate, and advance their careers."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mt-12">
          {features.slice(0, 5).map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              iconColor={feature.iconColor}
              iconBg={feature.iconBg}
            />
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mt-4">
          {features.slice(5).map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              iconColor={feature.iconColor}
              iconBg={feature.iconBg}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
