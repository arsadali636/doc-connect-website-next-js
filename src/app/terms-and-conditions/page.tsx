import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Terms & Conditions — DocConnect Pro',
  description: 'DocConnect Pro Terms and Conditions — the rules and guidelines governing use of our healthcare professional networking platform.',
  alternates: { canonical: `${siteConfig.url}/terms-and-conditions` },
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-20 bg-white">
          <div className="container-site max-w-3xl">
            <span className="badge badge-primary mb-4 inline-flex">Legal</span>
            <h1 className="text-4xl font-bold text-[#101828] mb-3">Terms &amp; Conditions</h1>
            <p className="text-sm text-[#98A2B3] mb-10">Last updated: November 2024</p>

            <div className="space-y-8 text-[#667085]">
              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">1. Acceptance of Terms</h2>
                <p className="leading-relaxed">
                  By accessing or using DocConnect Pro, you agree to be bound by these Terms and Conditions.
                  If you do not agree to these terms, please do not use our platform. These terms apply to all
                  users of DocConnect Pro, including healthcare professionals and healthcare organizations.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">2. Description of Service</h2>
                <p className="leading-relaxed">
                  DocConnect Pro is a professional networking platform designed exclusively for healthcare
                  professionals. The platform enables users to create professional profiles, connect with
                  other healthcare professionals, discover career opportunities, share professional content,
                  and communicate through secure messaging.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">3. Eligibility</h2>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>You must be at least 18 years of age to use DocConnect Pro.</li>
                  <li>DocConnect Pro is intended for healthcare professionals and healthcare organizations.</li>
                  <li>You must provide accurate and truthful information when creating your account.</li>
                  <li>You are responsible for maintaining the security of your account credentials.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">4. User Conduct</h2>
                <p className="leading-relaxed mb-3">You agree not to:</p>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Provide false or misleading professional information</li>
                  <li>Impersonate another healthcare professional or organization</li>
                  <li>Share content that is defamatory, harmful, or violates professional standards</li>
                  <li>Use the platform for spam, unsolicited communications, or commercial solicitation</li>
                  <li>Attempt to access other users&apos; accounts without authorization</li>
                  <li>Violate any applicable laws or regulations</li>
                  <li>Share patient information or any information that violates patient privacy</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">5. Professional Standards</h2>
                <p className="leading-relaxed">
                  As a platform for healthcare professionals, DocConnect Pro expects all members to maintain
                  professional standards consistent with their healthcare credentials. The platform is not a
                  venue for providing medical advice to patients or for clinical consultations.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">6. Content and Intellectual Property</h2>
                <p className="leading-relaxed">
                  You retain ownership of content you post on DocConnect Pro. By posting content, you grant
                  DocConnect Pro a license to display that content to other users of the platform in
                  accordance with your privacy settings. DocConnect Pro&apos;s platform design, branding, and
                  proprietary features are owned by DocConnect Pro.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">7. Job Listings and Career Opportunities</h2>
                <p className="leading-relaxed">
                  Job listings on DocConnect Pro are posted by healthcare organizations for informational
                  purposes. DocConnect Pro does not guarantee the accuracy of job listings, the legitimacy of
                  posting organizations, or employment outcomes. Users are responsible for conducting their
                  own due diligence before engaging with any employment opportunity.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">8. Disclaimers</h2>
                <p className="leading-relaxed">
                  DocConnect Pro is provided &ldquo;as is&rdquo; without warranties of any kind. We do not
                  verify professional credentials of users unless explicitly stated. The platform is for
                  professional networking purposes only and does not constitute professional medical advice,
                  credential verification, or employment services.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">9. Limitation of Liability</h2>
                <p className="leading-relaxed">
                  To the maximum extent permitted by applicable law, DocConnect Pro shall not be liable for
                  any indirect, incidental, special, or consequential damages arising from your use of the
                  platform.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">10. Account Termination</h2>
                <p className="leading-relaxed">
                  DocConnect Pro reserves the right to suspend or terminate accounts that violate these terms
                  or engage in conduct inconsistent with our professional community standards. You may delete
                  your account at any time through the platform settings.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">11. Changes to Terms</h2>
                <p className="leading-relaxed">
                  We reserve the right to modify these Terms and Conditions at any time. We will notify users
                  of material changes. Your continued use of DocConnect Pro following notification of changes
                  constitutes acceptance of the modified terms.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#101828] mb-3">12. Contact</h2>
                <p className="leading-relaxed">
                  For questions about these Terms and Conditions, please contact us at:{' '}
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
