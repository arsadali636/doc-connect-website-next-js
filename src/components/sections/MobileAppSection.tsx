import { Smartphone, Download, ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { siteConfig } from '@/lib/config';

function MobileMockup() {
  return (
    <div className="relative mx-auto w-64 md:w-72">
      {/* Phone frame */}
      <div className="relative bg-[#101828] rounded-[2.5rem] p-2 shadow-2xl">
        {/* Screen */}
        <div className="bg-white rounded-[2rem] overflow-hidden" style={{ aspectRatio: '9/19' }}>
          {/* Status bar */}
          <div className="bg-[#0066FF] px-5 pt-5 pb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[9px] text-white/80 font-medium">9:41</span>
              <div className="flex gap-1">
                <div className="w-3 h-1.5 bg-white/80 rounded-sm" />
                <div className="w-1 h-1.5 bg-white/80 rounded-sm" />
              </div>
            </div>
            <div className="text-white">
              <p className="text-[8px] opacity-70 font-medium">Good Morning,</p>
              <p className="text-xs font-bold">Dr. Priya Sharma</p>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-2 mt-3">
              {[
                { label: 'Connections', value: '248' },
                { label: 'Views', value: '1.2K' },
                { label: 'Messages', value: '12' },
              ].map((s) => (
                <div key={s.label} className="bg-white/15 rounded-xl p-2 text-center">
                  <p className="text-xs font-bold text-white">{s.value}</p>
                  <p className="text-[7px] text-white/70">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Feed content */}
          <div className="px-3 py-3 space-y-2 bg-[#F5F8FC]">
            {/* Post card */}
            <div className="bg-white rounded-xl p-3 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-300 to-blue-500 flex items-center justify-center">
                  <span className="text-white text-[6px] font-bold">RM</span>
                </div>
                <div>
                  <p className="text-[7px] font-semibold text-[#101828]">Dr. Rahul Mehta</p>
                  <p className="text-[6px] text-[#667085]">Neurologist · 2h ago</p>
                </div>
              </div>
              <p className="text-[7px] text-[#101828] leading-relaxed">
                Interesting findings on neural regeneration...
              </p>
              <div className="flex gap-3 mt-2">
                <span className="text-[6px] text-[#667085]">❤️ 24</span>
                <span className="text-[6px] text-[#667085]">💬 8</span>
              </div>
            </div>

            {/* Job card */}
            <div className="bg-white rounded-xl p-3 shadow-sm">
              <div className="flex items-center gap-1.5 mb-1">
                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                <p className="text-[6px] font-semibold text-orange-600 uppercase tracking-wider">Urgent Opportunity</p>
              </div>
              <p className="text-[7px] font-semibold text-[#101828]">Senior Cardiologist</p>
              <p className="text-[6px] text-[#667085]">Apollo Hospitals · Mumbai</p>
              <div className="mt-2 bg-[#E8F0FF] rounded-lg py-1 px-2 inline-block">
                <span className="text-[6px] text-[#0066FF] font-medium">View Details</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating notification */}
      <div className="absolute -right-4 top-20 bg-white rounded-xl shadow-lg p-2.5 w-36">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-200 to-green-400 flex items-center justify-center flex-shrink-0">
            <span className="text-white text-[6px] font-bold">AS</span>
          </div>
          <div>
            <p className="text-[7px] font-semibold text-[#101828]">New Connection</p>
            <p className="text-[6px] text-[#667085]">Dr. Ananya S. connected</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MobileAppSection() {
  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — Mockup */}
          <div className="flex justify-center lg:justify-start order-2 lg:order-1">
            <MobileMockup />
          </div>

          {/* Right — Copy */}
          <div className="order-1 lg:order-2">
            <span className="badge badge-primary mb-4 inline-flex">
              <Smartphone size={12} />
              Mobile Application
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#101828] mb-5 leading-tight">
              DocConnect Pro in the Palm of Your Hand.
            </h2>
            <p className="text-lg text-[#667085] mb-8 leading-relaxed">
              The DocConnect Pro mobile application brings your professional
              healthcare network wherever you go. Connect, collaborate, and
              discover opportunities — all from your smartphone.
            </p>

            <ul className="space-y-3 mb-8">
              {[
                'Manage your professional profile on the go',
                'Stay connected with real-time messaging',
                'Get instant notifications for opportunities',
                'Browse and apply to healthcare jobs',
                'Engage with your professional feed',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-[#667085]">
                  <div className="w-5 h-5 rounded-full bg-[#E8F0FF] flex items-center justify-center flex-shrink-0">
                    <span className="text-[#0066FF] text-xs">✓</span>
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <a
                href={siteConfig.platformUrl}
                className="btn-primary text-base px-7 py-3.5 inline-flex items-center gap-2"
              >
                <Download size={18} />
                Explore DocConnect Pro
              </a>
            </div>
            <p className="mt-4 text-xs text-[#98A2B3]">
              Available for Android and iOS devices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
