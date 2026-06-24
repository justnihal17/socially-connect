import React from 'react';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Mail } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="relative overflow-hidden bg-brand-black text-white min-h-screen pt-24 pb-16">
      <div className="absolute top-[10%] left-[-10%] w-96 h-96 bg-brand-indigo/5 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[15%] right-[-10%] w-[400px] h-[400px] bg-brand-purple/5 blur-[150px] rounded-full pointer-events-none" />

      {/* Back button */}
      <Container className="mb-8 relative z-10">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-xs font-mono text-brand-muted hover:text-white transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </Container>

      <Container className="max-w-4xl relative z-10" id="privacy-policy-hub">
        <div className="flex items-center gap-2 mb-4">
          <ShieldCheck className="w-5 h-5 text-brand-indigo" />
          <span className="font-mono text-xs uppercase tracking-wider text-brand-indigo">Compliance & Security</span>
        </div>

        <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-tight mb-4 text-white leading-tight">
          Privacy Policy
        </h1>
        <p className="font-mono text-xs text-brand-muted mb-8 tracking-widest uppercase">
          LAST MODIFIED: JUNE 11, 2026
        </p>

        <Card className="p-8 sm:p-10 flex flex-col gap-8 text-brand-silver">
          
          <section className="flex flex-col gap-3">
            <h3 className="font-display font-bold text-lg text-white border-l-2 border-brand-indigo pl-3">
              1. Information Collection Boundaries
            </h3>
            <p className="font-sans text-xs sm:text-sm leading-relaxed text-brand-muted">
              We collect candidate coordinates and partner business metrics solely to compile custom strategic growth briefs and analyze channel performance. We do not engage in broad or persistent user profiling.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h3 className="font-display font-bold text-lg text-white border-l-2 border-brand-indigo pl-3">
              2. Data Protection & Sovereignty
            </h3>
            <p className="font-sans text-xs sm:text-sm leading-relaxed text-brand-muted">
              Your structural brand metrics, ad logs, and contact details are saved securely. We do not sell, trade, or distribute your corporate parameters to third-party list selectors or advertising databases. All database connections use secure, server-side APIs.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h3 className="font-display font-bold text-lg text-white border-l-2 border-brand-indigo pl-3">
              3. Analytics Tracking & Cookies
            </h3>
            <p className="font-sans text-xs sm:text-sm leading-relaxed text-brand-muted">
              We install standard cookies to measure site load times, layout shifts, page visits, and form submittal successes, letting us optimize Core Web Vital standards to exceed 95% threshold marks.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h3 className="font-display font-bold text-lg text-white border-l-2 border-brand-indigo pl-3">
              4. Complete User Authorities
            </h3>
            <p className="font-sans text-xs sm:text-sm leading-relaxed text-brand-muted">
              Partner brands and candidates retain complete sovereignty over their metrics and credentials. You can request complete database cleanup of your brief files or applicant records by writing directly to hello@sociallyconnect.in.
            </p>
          </section>

          <div className="border-t border-glass pt-6 flex items-center gap-4 mt-2">
            <Mail className="w-5 h-5 text-brand-indigo" />
            <div className="font-sans text-xs text-brand-muted">
              For security or compliance inquiries, support is accessible at: <strong className="text-white">compliance@sociallyconnect.in</strong>
            </div>
          </div>

        </Card>
      </Container>
    </div>
  );
}
