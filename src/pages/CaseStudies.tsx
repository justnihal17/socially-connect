import React from 'react';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';
import { DETAILED_CASE_STUDIES } from '../data/caseStudiesData';
import { TrendingUp, ArrowRight, ShieldCheck, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CaseStudies() {
  return (
    <div className="relative overflow-hidden bg-brand-black text-white min-h-screen pt-24 pb-16">
      
      {/* Glow layers */}
      <div className="absolute top-[12%] left-[-10%] w-96 h-96 bg-brand-indigo/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[450px] h-[450px] bg-brand-purple/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-grid-white opacity-5 pointer-events-none" />

      <Container className="relative z-10">
        <SectionHeader
          tagline="SOP Validation"
          title="Deep performance audits and campaign metrics"
          description="Read through real case summaries, operational strategies, milestones, and actual pricing frameworks we deployed for clients."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {DETAILED_CASE_STUDIES.map((study) => (
            <Card 
              key={study.id} 
              className="flex flex-col justify-between h-full hover:border-brand-indigo/35 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div>
                {/* Image Cover */}
                <div className="relative h-48 w-full overflow-hidden bg-brand-dark filter brightness-95">
                  <img 
                    src={study.imageUrl} 
                    alt={study.client} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60" />
                  
                  {/* Floating Performance Indicator */}
                  <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 bg-brand-indigo text-white rounded-full font-display font-black text-xs shadow-lg">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>{study.growth} Growth</span>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <span className="font-mono text-[9px] text-brand-indigo uppercase tracking-widest block mb-1">
                    {study.category}
                  </span>
                  
                  <h3 className="font-display font-bold text-lg text-white mb-3 leading-snug group-hover:text-brand-indigo transition-colors duration-200">
                    {study.client} &mdash; {study.title}
                  </h3>

                  <p className="font-sans text-brand-muted text-xs sm:text-sm leading-relaxed mb-6">
                    {study.challenge.substring(0, 110)}...
                  </p>
                </div>
              </div>

              {/* Action and Metrics */}
              <div className="p-6 sm:p-8 pt-0 border-t border-glass/30 mt-auto flex flex-col gap-4">
                <div className="flex items-center justify-between font-mono text-[9px] text-brand-muted uppercase">
                  <span>Scope: {study.duration}</span>
                  <span className="text-brand-indigo">Budget: {study.budgetTier.split(' ')[0]}</span>
                </div>

                <Link to={`/case-studies/${study.id}`} className="w-full">
                  <Button variant="solid" size="sm" className="w-full text-xs font-semibold" icon={ArrowRight}>
                    View Post-Mortem Analysis
                  </Button>
                </Link>
              </div>

            </Card>
          ))}
        </div>

        {/* Global certification quality marker */}
        <Card className="p-8 bg-brand-slate border border-glass/80 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-brand-indigo/10 text-brand-indigo border border-brand-indigo/25 rounded-xl flex-shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-base text-white">Full Performance Transparency Assurance</h4>
              <p className="font-sans text-brand-muted text-xs sm:text-sm mt-1 leading-relaxed max-w-xl">
                Every percentage increase, impression metric, and conversion outcome displayed has been cleared and certified by client finance leads. We never publish estimated metrics.
              </p>
            </div>
          </div>
          <Link to="/contact">
            <Button variant="outline" size="sm" className="flex-shrink-0">
              Inquire Portfolio Baseline
            </Button>
          </Link>
        </Card>

      </Container>
    </div>
  );
}
