import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, TrendingUp, CheckCircle2, ShieldCheck, Calendar, Wallet, Layers, ArrowRight } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { DETAILED_CASE_STUDIES } from '../data/caseStudiesData';

export default function CaseStudyDetail() {
  const { caseId } = useParams<{ caseId: string }>();

  const study = caseId ? DETAILED_CASE_STUDIES.find(c => c.id === caseId) : null;

  if (!study) {
    return <Navigate to="/case-studies" replace />;
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 20, stiffness: 100 } }
  };

  return (
    <div className="relative overflow-hidden bg-brand-black text-white min-h-screen pt-24 pb-16">
      
      {/* Glow Orbs */}
      <div className="absolute top-[8%] left-[-10%] w-96 h-96 bg-brand-indigo/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-[40%] right-[-15%] w-[500px] h-[500px] bg-brand-purple/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-grid-white opacity-5 pointer-events-none" />

      <Container className="mb-8 relative z-10">
        <Link 
          to="/case-studies" 
          className="inline-flex items-center gap-2 text-xs font-mono text-brand-muted hover:text-white transition-colors duration-200 group"
          id="back-to-cases-btn"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
          <span>Back to All Case Studies</span>
        </Link>
      </Container>

      {/* Hero section */}
      <section className="relative z-10 pb-12">
        <Container>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            <motion.div variants={itemVariants} className="flex items-center gap-3">
              <span className="font-mono text-xs text-brand-indigo bg-brand-indigo/10 border border-brand-indigo/20 px-3 py-1 rounded-full uppercase tracking-wider">
                {study.category}
              </span>
              <span className="font-mono text-[10px] text-brand-muted uppercase tracking-widest">
                Certified Performance
              </span>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight leading-tight max-w-4xl"
            >
              How we scaled <span className="text-gradient-neon">{study.client}</span> to {study.growth} {study.growthMetric}
            </motion.h1>

            {/* Simple stats bar */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6 border-y border-glass/40 py-6"
            >
              <div className="flex items-center gap-3">
                <div className="p-3 bg-brand-indigo/10 text-brand-indigo border border-brand-indigo/15 rounded-xl">
                  <TrendingUp className="w-5 h-5 text-brand-indigo" />
                </div>
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-brand-muted block">Outcome Expansion</span>
                  <p className="font-display font-black text-lg text-white">{study.growth} Growth</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-3 bg-brand-indigo/10 text-brand-indigo border border-brand-indigo/15 rounded-xl">
                  <Wallet className="w-5 h-5 text-brand-indigo" />
                </div>
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-brand-muted block">Budget Framework</span>
                  <p className="font-display font-black text-lg text-white">{study.budgetTier}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-3 bg-brand-indigo/10 text-brand-indigo border border-brand-indigo/15 rounded-xl">
                  <Calendar className="w-5 h-5 text-brand-indigo" />
                </div>
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-brand-muted block">Delivery Duration</span>
                  <p className="font-display font-black text-lg text-white">{study.duration}</p>
                </div>
              </div>
            </motion.div>

          </motion.div>
        </Container>
      </section>

      {/* Landscape main cover */}
      <section className="py-2 relative z-10">
        <Container>
          <div className="relative h-64 sm:h-96 w-full overflow-hidden rounded-2xl border border-glass">
            <img 
              src={study.imageUrl} 
              alt={study.client} 
              className="w-full h-full object-cover object-center" 
              referrerPolicy="no-referrer"
            />
          </div>
        </Container>
      </section>

      {/* Narrative write ups */}
      <section className="py-12 relative z-10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Narrative Column */}
            <div className="lg:col-span-8 flex flex-col gap-10">
              
              <div className="flex flex-col gap-4">
                <h3 className="font-display font-bold text-2xl text-white">The Pre-existing Challenge</h3>
                <p className="font-sans text-brand-muted text-sm sm:text-base leading-relaxed">
                  {study.challenge}
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <h3 className="font-display font-bold text-2xl text-white">The Strategic Formula</h3>
                <p className="font-sans text-brand-muted text-sm sm:text-base leading-relaxed">
                  {study.strategy}
                </p>
              </div>

              {/* Verified results */}
              <div className="flex flex-col gap-6 pt-4">
                <h3 className="font-display font-bold text-xl text-white">Attributable Campaign Outcomes</h3>
                <ul className="flex flex-col gap-4">
                  {study.results.map((res, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-brand-indigo mt-0.5 flex-shrink-0" />
                      <span className="font-sans text-sm sm:text-base text-brand-silver">{res}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Progress Milestones timeline checklist */}
              <div className="flex flex-col gap-6 pt-4">
                <h3 className="font-display font-bold text-xl text-white">Execution Milestones Ledger</h3>
                
                <div className="border border-glass rounded-2xl bg-brand-slate overflow-hidden divide-y divide-glass/45">
                  {study.timeline.map((item, idx) => (
                    <div key={idx} className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div>
                        <span className="font-mono text-xs text-brand-indigo font-bold block mb-1">
                          {item.month}
                        </span>
                        <h5 className="font-display font-semibold text-sm text-white">
                          {item.milestone}
                        </h5>
                      </div>
                      <div className="bg-brand-black px-4 py-1.5 rounded-lg border border-glass/60 text-right shrink-0">
                        <span className="font-mono text-[10px] text-brand-muted block uppercase">Metric Status</span>
                        <span className="font-sans text-xs text-brand-indigo font-semibold">{item.metric}</span>
                      </div>
                    </div>
                  ))}
                </div>

              </div>

            </div>

            {/* Right Sticky Sidebar Quote Card */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="flex flex-col gap-6">
                
                <Card className="p-8 bg-brand-slate border-brand-indigo/15 flex flex-col gap-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-brand-indigo/5 blur-xl rounded-full" />
                  <span className="font-display font-black text-6xl text-brand-indigo/10 leading-none">“</span>
                  <p className="font-sans text-brand-silver text-xs sm:text-sm leading-relaxed italic mt-[-15px]">
                    "{study.quote.text}"
                  </p>
                  <div className="border-t border-glass pt-5 mt-2">
                    <h5 className="font-display font-semibold text-xs text-white">{study.quote.author}</h5>
                    <span className="font-sans text-[10px] text-brand-muted block mt-0.5">
                      {study.quote.role} &mdash; <strong className="text-brand-indigo">{study.client}</strong>
                    </span>
                  </div>
                </Card>

                {/* Audit trigger CTA */}
                <Card className="p-6 bg-brand-indigo text-white border-none flex flex-col gap-4">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#d8b4fe]">Channel optimization Request</span>
                  <h4 className="font-display font-bold text-lg leading-snug">Let us analyze your metrics & scale your pipelines.</h4>
                  <Link to="/contact">
                    <Button variant="solid" size="sm" className="w-full bg-white text-brand-indigo hover:bg-neutral-100 border-none justify-center gap-2" icon={ArrowRight}>
                      Launch Strategy Briefing
                    </Button>
                  </Link>
                </Card>

              </div>
            </div>

          </div>
        </Container>
      </section>

    </div>
  );
}
