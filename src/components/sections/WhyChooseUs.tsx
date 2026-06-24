import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Container } from '../ui/Container';
import { Card } from '../ui/Card';
import { SectionHeader } from '../ui/SectionHeader';
import { 
  ShieldCheck, Flame, Zap, HelpCircle, X, ChevronRight, 
  CheckCircle2, TrendingUp, Cpu, Award, ArrowRight, Layers 
} from 'lucide-react';

interface ChoosingPillar {
  title: string;
  subtitle: string;
  metric: string;
  metricLabel: string;
  overview: string;
  techStack: string[];
  features: string[];
  process: { name: string; desc: string }[];
  performanceStats: { label: string; value: string; color: string }[];
}

export function WhyChooseUs() {
  const [selectedPillar, setSelectedPillar] = useState<string | null>(null);

  const highlights = [
    {
      id: "performance-dna",
      title: 'Performance-First DNA',
      desc: 'We map raw ad investment directly with target leads, conversions, and client lifecycle value metrics. Zero vanity numbers.',
      icon: Flame,
      color: 'text-[#0052ff] bg-[#0052ff]/10 border-[#0052ff]/20',
    },
    {
      id: "next-gen-infra",
      title: 'Next-Gen Build Infrastructure',
      desc: 'Our digital pages operate using fast layouts, compressed static images, and modern code assets designed to load under 1.5 seconds.',
      icon: Zap,
      color: 'text-[#0052ff] bg-[#0052ff]/10 border-[#0052ff]/20',
    },
    {
      id: "full-attribution",
      title: 'Full Attribution Modeling',
      desc: 'Custom pixel hooks track multi-touch channels and organic referral loops, returning perfect campaign visibility.',
      icon: ShieldCheck,
      color: 'text-[#0052ff] bg-[#0052ff]/10 border-[#0052ff]/20',
    },
    {
      id: "c-suite-collab",
      title: 'Live C-Suite Collaboration',
      desc: 'Exchange blueprints, scripts, and split-tests inside secure joint workspaces. Zero agency-bureaucracy delays.',
      icon: HelpCircle,
      color: 'text-[#0052ff] bg-[#0052ff]/10 border-[#0052ff]/20',
    }
  ];

  const pillarDetails: Record<string, ChoosingPillar> = {
    "performance-dna": {
      title: "Performance-First DNA",
      subtitle: "Dynamic lead validation, automated bid calibration, and true ROAS targeting",
      metric: "₹12.4Cr+",
      metricLabel: "Total Verified Client Ad Revenue Generated",
      overview: "Most marketing agencies measure performance by raw impressions, generic click counts, and basic video view metrics. We believe that is highly misleading. Our Performance-First frame links raw advertising spend directly with actual closed sales in your registry.",
      techStack: ["Google Ads Smart Bidding APIs", "Meta Conversion API Loops", "LinkedIn Lead Gen Partner Hooks", "Attribution Weighting Models"],
      features: [
        "Continuous automated bid-cap monitoring to eliminate wasted media spend on under-performing categories",
        "Direct API validation systems designed to filter out bot leads, invalid phones, and duplicate submissions",
        "CRM data upload loops informing ad networks of closed high-ticket sales to force algorithmic retargeting"
      ],
      process: [
        { name: "CPA Benchmarking", desc: "Analyzing lifetime value ratios to hard-code accurate maximum client acquisition targets." },
        { name: "Automatic Bid Tuning", desc: "Deploying bidding scripts that monitor performance metrics every hour to optimize allocation." },
        { name: "Conversions Loopback", desc: "Uploading offline lead-progress updates back into Google/Meta algorithms." }
      ],
      performanceStats: [
        { label: "Target CPA Reduction Rate", value: "22.4%", color: "bg-[#0052ff]" },
        { label: "Conversion Action Accuracy", value: "99.8%", color: "bg-emerald-500" },
        { label: "Qualified Intent Lift", value: "+34.5%", color: "bg-indigo-500" }
      ]
    },
    "next-gen-infra": {
      title: "Next-Gen Build Infrastructure",
      subtitle: "Enterprise headless routing, static page paint optimizations, and zero layout shifting",
      metric: "LCP 0.8s",
      metricLabel: "Average Contentful Paint Speed Index",
      overview: "Slow mobile loading layouts destroy your ad ROI before users even read your dynamic narrative block. We discard bloated templates and handcraft modern, lightweight codebases that deploy to international content networks.",
      techStack: ["React 19 & Vite Bundler", "PostCSS & Tailwind CSS", "Cloudflare Global CDN", "Brotli File Compression Protocols"],
      features: [
        "Fully pre-rendered serverless markup making mobile scrolling and dynamic navigations look completely instant",
        "Next-generation WebP responsive responsive images loaded dynamically based on exact screen sizing",
        "Optimized layout containers eliminating browser repaint shifting and lowering screen interaction latency"
      ],
      process: [
        { name: "Surgical Bundle Splitting", desc: "Isolating critical CSS and JavaScript so the browser only executes crucial style parameters at first paint." },
        { name: "DNS & API Prefetching", desc: "Teaching browser engines to resolve third-party domains before the visitor actually clicks." },
        { name: "Automated Speed Audits", desc: "Utilizing continuous profiling scripts to catch layout lag before live deployment." }
      ],
      performanceStats: [
        { label: "Lighthouse Mobile Score", value: "99.2/100", color: "bg-emerald-500" },
        { label: "Cart Abandonment Drop", value: "-28.4%", color: "bg-[#0052ff]" },
        { label: "Interactive Paint Delay", value: "<15ms", color: "bg-indigo-500" }
      ]
    },
    "full-attribution": {
      title: "Full Attribution Modeling",
      subtitle: "First-party coordinate cookies, matching redundances, and user journey graphs",
      metric: "99.8%",
      metricLabel: "Pixel deduplication matching precision",
      overview: "In a privacy-first web landscape, standard browser tracking tags lose over 35% of customer touchpoints. Our multi-layered modeling uses server-side webhooks to reconstruct exact marketing pathways securely.",
      techStack: ["Custom Event Gateways", "Server Cookie Tracking Tokens", "Attribution Decay Analytics", "Raw SQL Matching Sprints"],
      features: [
        "First-party server tracking tokens bypassing visual ad-blockers to maintain accurate analytical data",
        "Deduplication engines matching user identifiers, IP blocks, and clicks to eradicate duplicate conversion tags",
        "Multi-touch path analysis (linear, time-decay, position-based) showing exactly where conversions happen"
      ],
      process: [
        { name: "Secure Script Provisioning", desc: "Establishing first-party cookie domains mapped onto your primary URL route." },
        { name: "Redifferentation Scrubbing", desc: "Eliminating synthetic double-clicks and test submissions at server entry." },
        { name: "Visual Pathing Maps", desc: "Mapping paths showing how initial search terms merge with secondary retargeting ads." }
      ],
      performanceStats: [
        { label: "Attribution Tag Leakage", value: "0.2%", color: "bg-[#0052ff]" },
        { label: "Budget Reallocation Lift", value: "+18.2%", color: "bg-emerald-500" },
        { label: "Untracked User Matches", value: "+30.4%", color: "bg-indigo-500" }
      ]
    },
    "c-suite-collab": {
      title: "Live C-Suite Collaboration",
      subtitle: "Asynchronous joint dashboards, rapid visual review vaults, and direct access to experts",
      metric: "<4 Hrs",
      metricLabel: "SLA Lead Response Communication Velocity",
      overview: "We believe standard corporate bureaucracy kills modern marketing speed. You will work directly with our senior performance consultants and brand curators inside secure, unified digital hubs with full accountability.",
      techStack: ["Shared Workspace Portals", "Real-time Metrics Webhooks", "Loom Video Strategy Logs", "Asana Creative Storyboards"],
      features: [
        "Centralized joint channels updated at 24-hour intervals to track lead status and spend parameters clearly",
        "Asynchronous video briefing files explaining copy, split-tests, and bidding tweaks in precise, human terms",
        "No complex account manager tiers; direct workspace access to our core specialists for instant changes"
      ],
      process: [
        { name: "Partner Workspace Setup", desc: "Provisioning a secure Notion dashboard customized specifically for your team's tracking goals." },
        { name: "Asynchronous Asset Approvals", desc: "Posting video outlines, custom drafts, and bids directly for review." },
        { name: "Monthly Performance Audits", desc: "Evaluating bottom-line cash ROI together with founders to plan the next execution sprint." }
      ],
      performanceStats: [
        { label: "Mean Approval Iteration Time", value: "<1.5 Hrs", color: "bg-emerald-500" },
        { label: "Joint Standups Required", value: "0/Week", color: "bg-[#0052ff]" },
        { label: "Client Retainer Duration", value: ">18 Mos", color: "bg-indigo-500" }
      ]
    }
  };

  const handleOpenPillar = (id: string) => {
    setSelectedPillar(id);
    document.body.style.overflow = 'hidden';
  };

  const handleClosePillar = () => {
    setSelectedPillar(null);
    document.body.style.overflow = 'unset';
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClosePillar();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const activeDetail = selectedPillar ? pillarDetails[selectedPillar] : null;

  return (
    <section className="py-[70px] md:py-[90px] lg:py-[120px] bg-white border-y border-gray-100 relative overflow-hidden" id="growth-pillars-section">
      <Container>
        <SectionHeader
          tagline="Competitive Edge"
          title="Designed to maximize visual authority & ROI"
          description="We replace generic social posts with high-conviction, custom-engineered distribution systems designed to turn traffic into active buyers. Click any pillar to inspect our technical specs."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((hlt, idx) => {
            const Icon = hlt.icon;
            return (
              <motion.div
                key={hlt.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.4 }}
                viewport={{ once: true }}
                onClick={() => handleOpenPillar(hlt.id)}
                className="cursor-pointer group flex flex-col h-full"
                id={`pillar-card-${hlt.id}`}
              >
                <Card className="p-8 h-full flex flex-col justify-between bg-[#f8f9fa] border border-gray-100 group-hover:border-[#0052ff]/40 group-hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden">
                  <div>
                    <div className={`p-3 rounded-2xl border w-fit mb-6 transition-all group-hover:scale-110 ${hlt.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h4 className="font-display font-semibold text-lg text-brand-black mb-3 group-hover:text-[#0052ff] transition-colors flex items-center gap-1.5">
                      <span>{hlt.title}</span>
                      <ChevronRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#0052ff]" />
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-brand-muted leading-relaxed">
                      {hlt.desc}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-200/60 flex items-center text-xs font-mono font-bold text-[#0052ff] tracking-wide uppercase">
                    <span>Inspect Target Specs</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>

      {/* Slide-over Detailed Drawer Overlay */}
      <AnimatePresence>
        {selectedPillar && activeDetail && (
          <div className="fixed inset-0 z-50 flex justify-end" id="pillar-detail-drawer">
            {/* Dark Blurred Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClosePillar}
              className="absolute inset-0 bg-brand-black/40 backdrop-blur-sm cursor-pointer"
            />

            {/* Drawer Body Container */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="relative w-full max-w-2xl bg-white h-screen shadow-2xl z-10 overflow-y-auto flex flex-col border-l border-gray-100 pointer-events-auto"
            >
              {/* Sticker Drawer Header */}
              <div className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-gray-100 px-6 py-5 flex items-center justify-between z-20">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 px-3 bg-[#0052ff]/10 border border-[#0052ff]/20 rounded-lg text-[9px] font-mono text-[#0052ff] font-bold uppercase tracking-wider">
                    Technical Specifications
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-mono text-brand-muted uppercase">Status: Live</span>
                </div>
                <button
                  onClick={handleClosePillar}
                  className="p-1.5 hover:bg-gray-100 rounded-lg text-brand-muted hover:text-brand-black transition-colors cursor-pointer"
                  aria-label="Close detail panel"
                  id="pillar-drawer-close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 p-6 sm:p-8 flex flex-col gap-8">
                {/* Intro Title & Tagline */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Layers className="w-4 h-4 text-[#0052ff]" />
                    <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-[#0052ff]">
                      Competitive Strategy Node
                    </span>
                  </div>
                  <h2 className="font-display font-black text-2xl sm:text-3xl text-brand-black tracking-tight leading-tight mb-2">
                    {activeDetail.title}
                  </h2>
                  <p className="font-sans text-xs sm:text-sm text-brand-muted leading-relaxed font-medium">
                    {activeDetail.subtitle}
                  </p>
                </div>

                {/* Main Premium Metric Node */}
                <div className="p-6 bg-[#f8f9fa] rounded-2xl border border-gray-100 relative overflow-hidden flex items-center gap-5">
                  <div className="absolute top-0 right-0 w-36 h-36 bg-[#0052ff]/5 blur-3xl rounded-full" />
                  <div className="p-3 bg-white border border-[#0052ff]/15 rounded-xl shrink-0">
                    <TrendingUp className="w-6 h-6 text-[#0052ff]" />
                  </div>
                  <div>
                    <h3 className="font-display font-black text-3xl text-[#0052ff] leading-none mb-1 shadow-sm/5">
                      {activeDetail.metric}
                    </h3>
                    <p className="font-mono text-[9px] uppercase tracking-wider text-brand-muted leading-tight">
                      {activeDetail.metricLabel}
                    </p>
                  </div>
                </div>

                {/* Sub Narrative Overview */}
                <div className="flex flex-col gap-2">
                  <h4 className="font-mono text-[9px] uppercase tracking-widest text-brand-muted font-bold">
                    Strategic Paradigm Summary
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-brand-black leading-relaxed">
                    {activeDetail.overview}
                  </p>
                </div>

                {/* Interactive Measured Performance Variable Progress Bars */}
                <div className="flex flex-col gap-4 p-5 bg-[#f8f9fa] border border-gray-100 rounded-2xl">
                  <h4 className="font-mono text-[9px] uppercase tracking-widest text-brand-muted font-bold">
                    Measured KPI Targets & Calibration
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {activeDetail.performanceStats.map((stat, sIdx) => (
                      <div key={sIdx} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                        <span className="text-[10px] font-mono text-brand-muted leading-tight uppercase block mb-1">
                          {stat.label}
                        </span>
                        <div className="flex items-baseline gap-1.5 mb-2.5">
                          <span className="text-xl font-display font-black text-brand-black leading-none">
                            {stat.value}
                          </span>
                          <span className="text-[9px] font-mono text-emerald-500 font-bold uppercase tracking-widest animate-pulse">
                            Active
                          </span>
                        </div>
                        {/* Dynamic decorative progress line */}
                        <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: '85%' }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            className={`h-full rounded-full ${stat.color}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features Checklist */}
                <div className="flex flex-col gap-3.5">
                  <h4 className="font-mono text-[9px] uppercase tracking-widest text-brand-muted font-bold">
                    Core Architectural Safeguards
                  </h4>
                  <div className="flex flex-col gap-2.5">
                    {activeDetail.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex gap-3 items-start p-4 bg-white border border-gray-100 rounded-xl hover:border-[#0052ff]/25 transition-colors">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span className="font-sans text-xs text-brand-muted leading-relaxed">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Procedural Process Checklist */}
                <div className="flex flex-col gap-4">
                  <h4 className="font-mono text-[9px] uppercase tracking-widest text-brand-muted font-bold">
                    Execution SOP Roadmap
                  </h4>
                  <div className="relative border-l border-gray-200 pl-6 ml-3 flex flex-col gap-6">
                    {activeDetail.process.map((step, pIdx) => (
                      <div key={pIdx} className="relative">
                        <div className="absolute top-1 -left-[31px] w-4.5 h-4.5 bg-white border-2 border-[#0052ff] rounded-full flex items-center justify-center shadow-sm z-10">
                          <span className="h-1.5 w-1.5 bg-[#0052ff] rounded-full" />
                        </div>
                        <div>
                          <span className="font-mono text-[9px] text-[#0052ff] font-bold block mb-0.5 uppercase tracking-wide">
                            Phase Node 0{pIdx + 1}
                          </span>
                          <h5 className="font-display font-semibold text-xs text-brand-black mb-1">
                            {step.name}
                          </h5>
                          <p className="font-sans text-xs text-brand-muted leading-relaxed">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Integrated Technology Stack Badges */}
                <div className="flex flex-col gap-2.5">
                  <h4 className="font-mono text-[9px] uppercase tracking-widest text-brand-muted font-bold">
                    Verified Integration Matrix Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeDetail.techStack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="p-1 px-3 bg-[#f8f9fa] border border-gray-200 text-brand-black rounded-lg text-[10px] font-mono tracking-wide hover:border-[#0052ff]/30 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Drawer Premium Sticky Footer */}
              <div className="sticky bottom-0 bg-[#f8f9fa] border-t border-gray-100 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 z-10 mt-auto">
                <div className="text-[11px] text-brand-muted leading-relaxed font-sans max-w-sm">
                  This optimization roadmap is integrated into all client profiles automatically upon partner sign-off.
                </div>
                <a href="/contact" onClick={handleClosePillar} className="shrink-0">
                  <button className="flex items-center justify-center gap-1.5 px-5 py-3 bg-[#0052ff] text-white rounded-xl text-xs font-semibold hover:bg-[#0052ff]/90 shadow-lg shadow-[#0052ff]/20 cursor-pointer hover:-translate-y-0.5 transition-all duration-300">
                    <span>Initiate Campaign Specs Build</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
