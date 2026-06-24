import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, Sparkles, TrendingUp, Cpu, HelpCircle, ArrowRight } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';

export default function PortfolioDetail() {
  const { projectId } = useParams<{ projectId: string }>();

  const project = projectId ? PORTFOLIO_PROJECTS.find(p => p.id === projectId) : null;

  if (!project) {
    return <Navigate to="/work" replace />;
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
      
      {/* Visual background decorations */}
      <div className="absolute top-[8%] left-[-10%] w-96 h-96 bg-brand-indigo/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-[35%] right-[-15%] w-[500px] h-[500px] bg-brand-purple/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-grid-white opacity-5 pointer-events-none" />

      <Container className="mb-8 relative z-10">
        <Link 
          to="/work" 
          className="inline-flex items-center gap-2 text-xs font-mono text-brand-muted hover:text-white transition-colors duration-200 group"
          id="back-to-work-btn"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
          <span>Back to All Case Studies</span>
        </Link>
      </Container>

      {/* Hero Section */}
      <section className="relative z-10 pb-12">
        <Container>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-brand-indigo bg-brand-indigo/10 border border-brand-indigo/20 px-3 py-1 rounded-full uppercase tracking-wider">
                {project.category}
              </span>
              <span className="font-mono text-[10px] text-brand-muted uppercase tracking-widest">
                Client: {project.client}
              </span>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight leading-tight max-w-4xl"
            >
              {project.title}
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="font-sans text-brand-muted text-base sm:text-lg max-w-3xl leading-relaxed"
            >
              {project.summary}
            </motion.p>

            {/* Impact Metric Bar */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6"
            >
              {project.impactMetrics.map((met, i) => (
                <Card key={i} className="p-6 bg-brand-slate border-brand-indigo/15 flex flex-col items-start gap-1 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-brand-indigo/5 blur-2xl rounded-full group-hover:scale-125 transition-transform duration-500" />
                  <span className="font-display font-black text-3xl sm:text-4xl text-gradient-neon leading-none">
                    {met.value}
                  </span>
                  <span className="font-mono text-[10px] text-brand-muted uppercase tracking-wider block mt-1">
                    {met.label}
                  </span>
                </Card>
              ))}
            </motion.div>

          </motion.div>
        </Container>
      </section>

      {/* Main Image */}
      <section className="py-4 relative z-10">
        <Container>
          <div className="relative h-64 sm:h-96 md:h-[450px] w-full overflow-hidden rounded-2xl border border-glass">
            <img 
              src={project.mainImageUrl} 
              alt={project.client} 
              className="w-full h-full object-cover" 
              referrerPolicy="referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </div>
        </Container>
      </section>

      {/* Challenge / Strategy Splits */}
      <section className="py-12 relative z-10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Narrative */}
            <div className="lg:col-span-8 flex flex-col gap-10">
              
              <div className="flex flex-col gap-4">
                <h2 className="font-display font-bold text-2xl text-white border-l-2 border-brand-indigo pl-4">
                  The Operational Challenge
                </h2>
                <p className="font-sans text-brand-muted text-sm sm:text-base leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <h2 className="font-display font-bold text-2xl text-white border-l-2 border-brand-indigo pl-4">
                  Tactical Execution Blueprint
                </h2>
                <p className="font-sans text-brand-muted text-sm sm:text-base leading-relaxed">
                  {project.solution}
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <h2 className="font-display font-bold text-2xl text-white border-l-2 border-brand-indigo pl-4">
                  Strategic Gains Summary
                </h2>
                <p className="font-sans text-brand-muted text-sm sm:text-base leading-relaxed">
                  {project.resultsText}
                </p>
              </div>

              {/* Deliverables checklist */}
              <div className="flex flex-col gap-6 pt-4">
                <h3 className="font-display font-semibold text-lg text-white">Deliverable Assets Logged:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.deliverables.map((del, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-brand-indigo mt-0.5 flex-shrink-0" />
                      <span className="font-sans text-sm text-brand-silver">{del}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Side Info Box */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <Card className="p-8 bg-brand-slate border border-glass flex flex-col gap-6">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-brand-muted block mb-1">
                    Partner Entity
                  </span>
                  <span className="font-display font-bold text-lg text-white">
                    {project.client}
                  </span>
                </div>

                <hr className="border-glass/40" />

                <div>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-brand-muted block mb-2">
                    Scope Segments
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tg, i) => (
                      <span key={i} className="font-mono text-[10px] px-2.5 py-1 rounded-md bg-brand-black text-brand-silver border border-glass">
                        #{tg}
                      </span>
                    ))}
                  </div>
                </div>

                <hr className="border-glass/40" />

                <div>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-brand-muted block mb-3">
                    Let's scale your metrics
                  </span>
                  <Link to="/contact">
                    <Button variant="solid" size="md" className="w-full gap-2" icon={ArrowRight}>
                      Launch Strategy Review
                    </Button>
                  </Link>
                </div>
              </Card>
            </div>

          </div>
        </Container>
      </section>

      {/* Visual Workspace Gallery Grid */}
      <section className="py-12 relative z-10 bg-brand-dark/20 border-t border-glass">
        <Container>
          <div className="mb-8">
            <span className="font-mono text-[10px] text-brand-indigo uppercase tracking-wider block mb-1">Assets Showlist</span>
            <h3 className="font-display font-bold text-2xl text-white">Project Visual Workspace</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {project.galleryUrls.map((gUrl, i) => (
              <div key={i} className="group relative h-64 overflow-hidden rounded-xl border border-glass grayscale hover:grayscale-0 transition-all duration-300">
                <img 
                  src={gUrl} 
                  alt={`Gallery workspace item ${i + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Footer Return Block */}
      <section className="py-12 text-center relative z-10 border-t border-glass">
        <Container>
          <h4 className="font-display font-bold text-xl text-white mb-4">Want to read more conversion case studies?</h4>
          <Link to="/work">
            <Button variant="outline" size="md">
              Browse All Projects
            </Button>
          </Link>
        </Container>
      </section>

    </div>
  );
}
