import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Privacy Policy — DocConnect Pro',
  description: 'DocConnect Pro Privacy Policy — how we collect, use, and protect your personal and professional information.',
  alternates: { canonical: `${siteConfig.url}/privacy-policy` },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-20 bg-white">
          <div className="container-site max-w-3xl">
            <span className="badge badge-primary mb-4 inline-flex">Legal</span>
            <h1 className="text-4xl font-bold text-[#101828] mb-3">Privacy Policy</h1>
            <p className="text-sm text-[#98A2B3] mb-10">Last updated: November 2024</p>

            <div className="prose prose-slate max-w-none space-y-8 text-[#667085]">
              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">1. Introduction</h2>
                <p className="leading-relaxed">
                  DocConnect Pro (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to
                  protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and
                  safeguard your information when you use our professional networking platform for healthcare
                  professionals.
                </p>
                <p className="leading-relaxed mt-3">
                  Please read this Privacy Policy carefully. By accessing or using DocConnect Pro, you agree
                  to the collection and use of information in accordance with this policy.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">2. Information We Collect</h2>
                <h3 className="text-base font-semibold text-[#101828] mb-2">2.1 Information You Provide</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Account registration information (name, email address, phone number)</li>
                  <li>Professional profile information (specialization, qualifications, work history)</li>
                  <li>Content you create and share on the platform (posts, messages)</li>
                  <li>Connection requests and professional network activity</li>
                  <li>Job applications and opportunity interactions</li>
                </ul>

                <h3 className="text-base font-semibold text-[#101828] mt-4 mb-2">2.2 Automatically Collected Information</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Device information and identifiers</li>
                  <li>Usage data and platform activity logs</li>
                  <li>Communication metadata (not content)</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">3. How We Use Your Information</h2>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>To provide and maintain the DocConnect Pro platform</li>
                  <li>To create and manage your professional profile</li>
                  <li>To facilitate professional connections and networking</li>
                  <li>To deliver notifications and platform communications</li>
                  <li>To improve and develop our platform features</li>
                  <li>To ensure platform security and prevent misuse</li>
                  <li>To comply with legal obligations</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">4. Information Sharing</h2>
                <p className="leading-relaxed">
                  Your professional profile information is visible to other registered DocConnect Pro members
                  as part of the professional networking experience. We do not sell your personal information
                  to third parties.
                </p>
                <p className="leading-relaxed mt-3">
                  We may share information with third-party service providers who assist us in operating the
                  platform, subject to appropriate data protection agreements.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">5. Data Security</h2>
                <p className="leading-relaxed">
                  We implement industry-standard security measures to protect your information. Authentication
                  uses secure token-based systems. All sensitive data is encrypted in transit and at rest.
                  However, no method of transmission over the internet is 100% secure.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">6. Your Rights</h2>
                <p className="leading-relaxed">You have the right to:</p>
                <ul className="list-disc pl-5 space-y-1 text-sm mt-2">
                  <li>Access the personal information we hold about you</li>
                  <li>Request correction of inaccurate information</li>
                  <li>Request deletion of your account and associated data</li>
                  <li>Opt out of non-essential communications</li>
                  <li>Data portability where technically feasible</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">7. Data Retention</h2>
                <p className="leading-relaxed">
                  We retain your information for as long as your account is active or as needed to provide
                  services. If you delete your account, we will delete or anonymize your personal information
                  within 30 days, except where retention is required by law.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">8. Children&apos;s Privacy</h2>
                <p className="leading-relaxed">
                  DocConnect Pro is intended for healthcare professionals aged 18 and above. We do not
                  knowingly collect personal information from individuals under 18.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">9. Changes to This Policy</h2>
                <p className="leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of significant
                  changes via email or a prominent notice on the platform. Your continued use of DocConnect
                  Pro after such changes constitutes acceptance of the updated policy.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">10. Contact Us</h2>
                <p className="leading-relaxed">
                  If you have questions about this Privacy Policy or our data practices, please contact us at:
                </p>
                <p className="mt-2">
                  <a href={`mailto:${siteConfig.contactEmail}`} className="text-[#0066FF] hover:underline font-medium">
                    {siteConfig.contactEmail}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
