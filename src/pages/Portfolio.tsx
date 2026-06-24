import React, { useState } from 'react';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { ExternalLink, TrendingUp, Sparkles, FolderKanban } from 'lucide-react';
import { Link } from 'react-router-dom';

const CATEGORIES = [
  { name: "All Work", key: "all" },
  { name: "Creative Layouts", key: "creative" },
  { name: "Performance Ads", key: "performance" },
  { name: "Bespoke Web", key: "web" },
  { name: "Social Curation", key: "social" }
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects = activeCategory === "all"
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter(p => p.categoryKey === activeCategory);

  return (
    <div className="relative overflow-hidden bg-brand-light text-brand-black min-h-screen pt-28 pb-20">
      
      {/* Background Orbs */}
      <div className="absolute top-[10%] right-[-10%] w-96 h-96 bg-brand-blue/5 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[15%] left-[-15%] w-[450px] h-[450px] bg-brand-blue/4 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-grid-light opacity-30 pointer-events-none" />

      <Container className="relative z-10">
        <SectionHeader
          tagline="Strategic Case Studies"
          title="Conversion narratives and custom campaigns"
          description="A curated preview of real brand growth metrics, visual identities, and interactive workflows engineered by our team."
        />

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16" id="portfolio-categories-tabs">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <span key={cat.key}>
                <button
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-5 py-2.5 rounded-full font-display text-xs font-semibold border transition-all duration-300 cursor-pointer select-none ${
                    isActive
                      ? 'bg-brand-blue border-brand-blue text-white shadow-lg shadow-brand-blue/20'
                      : 'bg-white border-gray-200 text-brand-muted hover:border-brand-blue hover:text-brand-blue'
                  }`}
                >
                  {cat.name}
                </button>
              </span>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20" id="portfolio-cards-grid">
          {filteredProjects.map((project) => (
            <Card 
              key={project.id} 
              className="group flex flex-col justify-between h-full hover:border-[#0052ff]/30 hover:-translate-y-2.5 transition-all duration-300 bg-white border border-gray-100"
            >
              <div>
                {/* Visual Cover image */}
                <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-brand-light border-b border-gray-100">
                  <img
                    src={project.mainImageUrl}
                    alt={project.client}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                  
                  {/* Category overlay */}
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 bg-white/95 text-brand-black border border-gray-100 rounded-full font-mono text-[9px] uppercase tracking-wider font-semibold">
                    {project.category}
                  </span>

                  {/* Impact Highlight Badge */}
                  {project.impactMetrics[0] && (
                    <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-brand-blue text-white rounded-full font-display font-black text-xs shadow-lg shadow-brand-blue/30">
                      <TrendingUp className="w-3.5 h-3.5 animate-pulse" />
                      <span>{project.impactMetrics[0].value} {project.impactMetrics[0].label}</span>
                    </div>
                  )}
                </div>

                <div className="p-6 sm:p-8">
                  <span className="font-mono text-[9px] text-[#0052ff] font-semibold uppercase tracking-widest block mb-2">
                    Client Partner: {project.client}
                  </span>

                  <h3 className="font-display font-bold text-xl sm:text-2xl text-brand-black mb-3 group-hover:text-[#0052ff] transition-colors duration-200">
                    {project.title}
                  </h3>

                  <p className="font-sans text-[#666666] text-xs sm:text-sm leading-relaxed mb-6">
                    {project.summary}
                  </p>
                </div>
              </div>

              {/* Card Footer tags and button */}
              <div className="p-6 sm:p-8 pt-0 border-t border-gray-100 mt-auto flex flex-col gap-4">
                <div className="flex flex-wrap gap-1.5 pt-3">
                  {project.tags.map((tg, i) => (
                    <span key={i} className="font-mono text-[9px] px-2.5 py-1 rounded bg-[#f8f9fa] text-brand-muted border border-gray-100">
                      #{tg}
                    </span>
                  ))}
                </div>

                <Link to={`/work/${project.id}`} className="w-full mt-2">
                  <Button variant="outline" size="sm" className="w-full gap-2 text-xs" icon={ExternalLink}>
                    Analyze Project Architecture
                  </Button>
                </Link>
              </div>

            </Card>
          ))}
        </div>

        {/* Static CTA bottom */}
        <Card className="p-8 sm:p-12 border border-gray-100 bg-white text-center flex flex-col items-center gap-4 relative overflow-hidden">
          <div className="absolute top-[-10%] right-[-10%] w-32 h-32 bg-brand-blue/5 blur-2xl rounded-full" />
          <FolderKanban className="w-8 h-8 text-[#0052ff]" />
          <h3 className="font-display font-bold text-xl sm:text-2xl text-brand-black">Need structured campaign blueprints?</h3>
          <p className="font-sans text-[#666666] text-xs sm:text-sm max-w-md leading-relaxed">
            Connect directly with our analysts. We coordinate customized channel audits free of cost to qualifying direct-to-consumer labels.
          </p>
          <Link to="/contact">
            <Button variant="solid" size="md">
              Order Custom Operational Audit
            </Button>
          </Link>
        </Card>

      </Container>
    </div>
  );
}
