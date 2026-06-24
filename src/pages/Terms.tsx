import React from 'react';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { Link } from 'react-router-dom';
import { ArrowLeft, Scale, Mail } from 'lucide-react';

export default function Terms() {
  return (
    <div className="relative overflow-hidden bg-brand-black text-white min-h-screen pt-24 pb-16">
      <div className="absolute top-[10%] right-[-10%] w-96 h-96 bg-brand-indigo/5 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[15%] left-[-10%] w-[400px] h-[400px] bg-brand-purple/5 blur-[150px] rounded-full pointer-events-none" />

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

      <Container className="max-w-4xl relative z-10" id="terms-hub">
        <div className="flex items-center gap-2 mb-4">
          <Scale className="w-5 h-5 text-brand-indigo" />
          <span className="font-mono text-xs uppercase tracking-wider text-brand-indigo">Service Standards</span>
        </div>

        <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-tight mb-4 text-white leading-tight">
          Terms & Conditions
        </h1>
        <p className="font-mono text-xs text-brand-muted mb-8 tracking-widest uppercase">
          LAST MODIFIED: JUNE 11, 2026
        </p>

        <Card className="p-8 sm:p-10 flex flex-col gap-8 text-brand-silver">
          
          <section className="flex flex-col gap-3">
            <h3 className="font-display font-bold text-lg text-white border-l-2 border-brand-indigo pl-3">
              1. Delivery Standard Milestones
            </h3>
            <p className="font-sans text-xs sm:text-sm leading-relaxed text-brand-muted">
              We design premium and optimized brand materials, vertical media assets, performance campaigns, or customized React layouts. Specific phase delivery times, feedback iteration cycles, and milestone guidelines are written precisely into our custom strategic agreements.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h3 className="font-display font-bold text-lg text-white border-l-2 border-brand-indigo pl-3">
              2. Intellectual Property Sovereignty
            </h3>
            <p className="font-sans text-xs sm:text-sm leading-relaxed text-brand-muted">
              Upon final balance completions, client entities secure 100% intellectual property ownership of designed vector files, campaign mockups, Liquid sections, or Custom React layouts.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h3 className="font-display font-bold text-lg text-white border-l-2 border-brand-indigo pl-3">
              3. Custom Campaign Accuracies
            </h3>
            <p className="font-sans text-xs sm:text-sm leading-relaxed text-brand-muted">
              While we guarantee that our designed strategies represent elite visual and programmatic engineering, client brand outcomes rely heavily on external variables (product fit, changes in platform algorithms, dynamic market pricing).
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h3 className="font-display font-bold text-lg text-white border-l-2 border-brand-indigo pl-3">
              4. Payment Framework Policies
            </h3>
            <p className="font-sans text-xs sm:text-sm leading-relaxed text-brand-muted">
              Our monthly performance scaling programs are billed on recurring 30-day schedules. Fixed setups or custom app dev sprints are scheduled on a 50% front-end payment and 50% final delivery release model.
            </p>
          </section>

          <div className="border-t border-glass pt-6 flex items-center gap-4 mt-2">
            <Mail className="w-5 h-5 text-brand-indigo" />
            <div className="font-sans text-xs text-brand-muted">
              For commercial delivery discussions, support is accessible at: <strong className="text-white">legal@sociallyconnect.in</strong>
            </div>
          </div>

        </Card>
      </Container>
    </div>
  );
}
