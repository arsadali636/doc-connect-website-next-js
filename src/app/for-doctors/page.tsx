import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { siteConfig } from '@/lib/config';
import { CtaSection } from '@/components/sections/CtaSection';
import {
  UserCircle,
  Network,
  Briefcase,
  MessageSquare,
  Bell,
  TrendingUp,
  BookOpen,
  Shield,
  CheckCircle2,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'For Doctors — DocConnect Pro Healthcare Professional Network',
  description:
    'DocConnect Pro is built for doctors and healthcare professionals. Build your professional network, discover career opportunities, and grow your medical career.',
  alternates: { canonical: `${siteConfig.url}/for-doctors` },
};

const doctorBenefits = [
  {
    icon: UserCircle,
    title: 'Your Professional Medical Profile',
    description:
      'Create a comprehensive professional profile that showcases your medical qualifications, specializations, work history, education, and professional achievements. Stand out in the healthcare community.',
  },
  {
    icon: Network,
    title: 'Build Your Professional Network',
    description:
      'Connect with fellow doctors, specialists, mentors, and colleagues across specialties and locations. Your professional network is one of your most valuable career assets.',
  },
  {
    icon: Briefcase,
    title: 'Discover Career Opportunities',
    description:
      'Access curated job listings from hospitals and healthcare organizations specifically posted for medical professionals. Find full-time roles, part-time positions, locum opportunities, and more.',
  },
  {
    icon: MessageSquare,
    title: 'Secure Professional Messaging',
    description:
      'Communicate privately with colleagues, mentors, and healthcare organizations in a secure, professional messaging environment designed for medical professionals.',
  },
  {
    icon: Bell,
    title: 'Stay in the Loop',
    description:
      'Receive real-time notifications about connection requests, messages, job opportunities, and updates from your professional network. Never miss an important opportunity.',
  },
  {
    icon: TrendingUp,
    title: 'Advance Your Career',
    description:
      'DocConnect Pro is designed to help you grow professionally — whether that means finding the right next position, mentoring younger colleagues, or establishing yourself as a thought leader.',
  },
  {
    icon: BookOpen,
    title: 'Share Medical Insights',
    description:
      'Post professional insights, engage in medical discussions, and share your expertise with the healthcare community through the professional feed.',
  },
  {
    icon: Shield,
    title: 'Professional Privacy',
    description:
      'Your professional information is shared only within the DocConnect Pro healthcare professional community. We take your privacy and professional reputation seriously.',
  },
];

export default function ForDoctorsPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-white">
          <div className="container-site">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="badge badge-primary mb-4 inline-flex">👨‍⚕️ For Doctors</span>
                <h1 className="text-4xl md:text-5xl font-bold text-[#101828] mb-6 leading-tight">
                  Your Professional Network.{' '}
                  <span className="text-gradient">Built for Medicine.</span>
                </h1>
                <p className="text-xl text-[#667085] mb-8 leading-relaxed">
                  DocConnect Pro is the professional networking platform
                  designed exclusively for doctors and healthcare professionals.
                  Connect, collaborate, and advance your medical career.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href={siteConfig.registerUrl} className="btn-primary text-base px-7 py-3.5">
                    Join as a Doctor
                  </a>
                  <a href={siteConfig.loginUrl} className="btn-secondary text-base px-7 py-3.5">
                    Sign In
                  </a>
                </div>
              </div>

              <div className="bg-[#F5F8FC] rounded-3xl p-8 border border-[#E4EAF2]">
                <h2 className="text-lg font-bold text-[#101828] mb-6">
                  What DocConnect Pro Offers Doctors
                </h2>
                <ul className="space-y-3">
                  {[
                    'Professional doctor profile with qualifications',
                    'Connection with fellow healthcare professionals',
                    'Curated healthcare job opportunities',
                    'Secure professional messaging',
                    'Professional knowledge-sharing feed',
                    'Real-time notifications',
                    'Mobile app for iOS and Android',
                    'Professional community engagement',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-[#667085]">
                      <CheckCircle2 size={16} className="text-[#12B76A] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="section-padding bg-[#F5F8FC]">
          <div className="container-site">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#101828] mb-4">
                Everything You Need as a Healthcare Professional
              </h2>
              <p className="text-lg text-[#667085] max-w-xl mx-auto">
                DocConnect Pro delivers a complete professional platform built
                around the specific needs of medical professionals.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {doctorBenefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="card p-5 hover:border-[#0066FF]/30 hover:shadow-md transition-all"
                >
                  <div className="w-10 h-10 bg-[#E8F0FF] rounded-xl flex items-center justify-center mb-4">
                    <benefit.icon size={18} className="text-[#0066FF]" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#101828] mb-2">{benefit.title}</h3>
                  <p className="text-xs text-[#667085] leading-relaxed">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
