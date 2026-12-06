import Link from 'next/link';
import {
  CheckCircle2,
  ArrowRight,
  Heart,
  MessageSquare,
  Bell,
  Briefcase,
  Users,
  UserPlus,
} from 'lucide-react';
import { siteConfig } from '@/lib/config';

// Realistic platform UI mockup - displayed as a hero visual
function PlatformMockup() {
  return (
    <div className="relative w-full max-w-[520px] mx-auto">
      {/* Main card - Feed */}
      <div className="card shadow-xl p-5 relative z-10">
        {/* Header bar */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#0066FF] flex items-center justify-center">
              <span className="text-white text-xs font-bold">DC</span>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#101828]">DocConnect Pro</p>
              <p className="text-[10px] text-[#667085]">Healthcare Network</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-1.5 rounded-lg hover:bg-[#F5F8FC]">
              <Bell size={16} className="text-[#667085]" />
              <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <button className="relative p-1.5 rounded-lg hover:bg-[#F5F8FC]">
              <MessageSquare size={16} className="text-[#667085]" />
              <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-[#0066FF] rounded-full" />
            </button>
          </div>
        </div>

        {/* Feed post */}
        <div className="bg-[#F5F8FC] rounded-xl p-4 mb-4">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-200 to-blue-400 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-bold">PS</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="text-xs font-semibold text-[#101828]">Dr. Priya Sharma</p>
                <CheckCircle2 size={11} className="text-[#0066FF] fill-current" />
              </div>
              <p className="text-[10px] text-[#667085]">Cardiologist · Apollo Hospitals</p>
            </div>
            <span className="text-[9px] text-[#98A2B3]">2h</span>
          </div>
          <p className="text-xs text-[#101828] leading-relaxed mb-3">
            Exciting advances in minimally invasive cardiac procedures this year. 
            Our team achieved remarkable outcomes with the new catheter-based valve replacement technique. 🫀
          </p>
          <div className="flex items-center gap-4 text-[10px] text-[#667085]">
            <button className="flex items-center gap-1 hover:text-[#0066FF] transition-colors">
              <Heart size={11} /> 48 Likes
            </button>
            <button className="flex items-center gap-1 hover:text-[#0066FF] transition-colors">
              <MessageSquare size={11} /> 12 Comments
            </button>
          </div>
        </div>

        {/* Suggested Doctors */}
        <div>
          <p className="text-[10px] font-semibold text-[#667085] uppercase tracking-wider mb-3">
            People You May Know
          </p>
          <div className="flex flex-col gap-2">
            {[
              { name: 'Dr. Rahul Mehta', spec: 'Neurologist · Max Healthcare', initials: 'RM', color: 'from-purple-200 to-purple-400' },
              { name: 'Dr. Ananya Singh', spec: 'Oncologist · Fortis Hospital', initials: 'AS', color: 'from-green-200 to-green-400' },
            ].map((doc) => (
              <div key={doc.name} className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${doc.color} flex items-center justify-center flex-shrink-0`}>
                    <span className="text-white text-[9px] font-bold">{doc.initials}</span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#101828] truncate">{doc.name}</p>
                    <p className="text-[9px] text-[#667085] truncate">{doc.spec}</p>
                  </div>
                </div>
                <button className="flex-shrink-0 flex items-center gap-0.5 text-[9px] font-medium text-[#0066FF] border border-[#0066FF] rounded-lg py-1 px-2 hover:bg-[#E8F0FF]">
                  <UserPlus size={9} /> Connect
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Job Card */}
      <div className="absolute -right-8 top-6 w-56 card shadow-lg p-4 z-20 hidden md:block">
        <div className="flex items-center gap-1.5 mb-2">
          <Briefcase size={12} className="text-[#0066FF]" />
          <span className="text-[10px] font-semibold text-[#667085] uppercase tracking-wider">New Opportunity</span>
        </div>
        <p className="text-xs font-semibold text-[#101828]">Senior Cardiologist</p>
        <p className="text-[10px] text-[#667085] mt-0.5">Apollo Hospitals · Mumbai</p>
        <div className="mt-2 pt-2 border-t border-[#E4EAF2] flex items-center justify-between">
          <span className="text-[9px] badge badge-primary">Full-time</span>
          <span className="text-[9px] text-[#0066FF] font-medium">View →</span>
        </div>
      </div>

      {/* Floating Connection Card */}
      <div className="absolute -left-6 bottom-8 w-52 card shadow-lg p-3 z-20 hidden md:block">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-200 to-orange-400 flex items-center justify-center flex-shrink-0">
            <span className="text-white text-[9px] font-bold">KA</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-[#101828] truncate">Dr. Kavita Agarwal</p>
            <p className="text-[9px] text-[#667085]">Sent you a connection request</p>
          </div>
        </div>
        <div className="flex gap-1.5 mt-2.5">
          <button className="flex-1 text-[9px] font-semibold text-white bg-[#0066FF] rounded-lg py-1.5 hover:bg-[#0052CC]">Accept</button>
          <button className="flex-1 text-[9px] font-medium text-[#667085] border border-[#E4EAF2] rounded-lg py-1.5 hover:bg-[#F5F8FC]">Ignore</button>
        </div>
      </div>

      {/* Stats strip */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          { icon: Users, label: 'Connections', value: '2.4K+' },
          { icon: Briefcase, label: 'Opportunities', value: '180+' },
          { icon: MessageSquare, label: 'Discussions', value: '5.2K+' },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="card p-3 text-center">
            <div className="flex items-center justify-center mb-1">
              <Icon size={14} className="text-[#0066FF]" />
            </div>
            <p className="text-sm font-bold text-[#101828]">{value}</p>
            <p className="text-[9px] text-[#667085]">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-24 bg-white">
      {/* Subtle background pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(0, 102, 255, 0.04) 0%, transparent 60%),
            radial-gradient(circle at 80% 20%, rgba(37, 99, 235, 0.04) 0%, transparent 50%)`,
        }}
      />

      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Copy */}
          <div className="flex flex-col gap-6">
            {/* Badge */}
            <div className="flex">
              <span className="badge badge-primary">
                🩺 Healthcare Professional Network
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold text-[#101828] leading-[1.1] tracking-tight">
              Where Healthcare Professionals{' '}
              <span className="text-gradient">Connect, Collaborate</span>
              {' '}&amp; Grow.
            </h1>

            {/* Sub */}
            <p className="text-lg md:text-xl text-[#667085] leading-relaxed max-w-lg">
              Build meaningful professional connections, discover career
              opportunities, share medical knowledge, and become part of a
              growing healthcare professional community.
            </p>

            {/* Value props */}
            <ul className="flex flex-col gap-2.5">
              {[
                'Professional profiles for doctors & specialists',
                'Exclusive healthcare job opportunities',
                'Secure professional messaging',
                'Knowledge sharing & medical community',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-[#667085]">
                  <CheckCircle2 size={16} className="text-[#12B76A] flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={siteConfig.registerUrl} className="btn-primary text-base px-7 py-3.5">
                Join DocConnect Pro
                <ArrowRight size={18} />
              </a>
              <Link href="/features" className="btn-secondary text-base px-7 py-3.5">
                Explore Platform
              </Link>
            </div>

            {/* Trust note */}
            <p className="text-sm text-[#98A2B3]">
              Built exclusively for healthcare professionals.{' '}
              <span className="text-[#667085]">Your professional network awaits.</span>
            </p>
          </div>

          {/* Right — Platform Mockup */}
          <div className="flex justify-center lg:justify-end">
            <PlatformMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
