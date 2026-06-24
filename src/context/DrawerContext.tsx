import React, { createContext, useContext, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Check, ArrowRight, TrendingUp, HelpCircle, 
  Layers, Settings, ShieldCheck, Zap, Star, Sparkles, 
  Linkedin, Award, Briefcase, ChevronRight, ListTodo, Landmark, Clock, FileCheck2,
  Compass, Users, Target
} from 'lucide-react';
import { SERVICES_CONTENT } from '../data/servicesData';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { AGENCY_CASE_STUDIES } from '../data/agencyData';

export type DrawerContentType = 'service' | 'portfolio' | 'team' | 'process' | 'mission' | 'culture' | 'metric';

export interface DrawerState {
  isOpen: boolean;
  type: DrawerContentType | null;
  id: string | null;
}

interface DrawerContextProps {
  openDrawer: (type: DrawerContentType, id: string) => void;
  closeDrawer: () => void;
  state: DrawerState;
}

const DrawerContext = createContext<DrawerContextProps | undefined>(undefined);

export function useInteractiveDrawer() {
  const context = useContext(DrawerContext);
  if (!context) {
    throw new Error('useInteractiveDrawer must be used within a DrawerProvider');
  }
  return context;
}

// Custom rich team data that cross-links with real case studies & agency stats
const ENRICHED_TEAM_DATA = {
  'nihal-sharma': {
    name: 'Nihal Sharma',
    role: 'Chief Executive & Growth Strategist',
    bio: 'Ex-Performance Consultant. Specialized in performance modeling, technical audits, and web scalability. Engineered conversion structures generating over ₹10Cr+ across consumer and property landscapes.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=500&auto=format&fit=crop',
    kpis: [
      { label: 'Total Tracked Ad Conversions', value: '₹12.4Cr+' },
      { label: 'Growth Project Success Rate', value: '94.2%' },
      { label: 'Pixel Attribution Accuracy', value: '100%' }
    ],
    skills: ['Paid Search Bidding Optimization', 'Core Web Vitals Engineering', 'Eligibility Funnel Design', 'Revenue Modeling', 'Next.js & React Architectures'],
    projects: [
      { name: 'Skypoint Real Estate Lead Funnels', impact: '+240% verified enquiry lift' },
      { name: 'PurePrana Nutrition Storefront', impact: '1.1s instant layout paint' },
      { name: 'Metro Retail Performance Audit', impact: '4.2x sustained ROAS scaling' }
    ],
    motto: 'We replace administrative layers with high-precision engineering protocols.'
  },
  'rohan-deshmukh': {
    name: 'Rohan Deshmukh',
    role: 'Director of Curation & Vertical Reel Media',
    bio: 'Viral video design expert. Spearheaded organic series and platform trend loops receiving over 50M views. Translates cold corporate features into loved regional comedy sketches and short-form assets.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=500&auto=format&fit=crop',
    kpis: [
      { label: 'Organic Video Views Managed', value: '58M+' },
      { label: 'Trending Audio Incorporations', value: '12K+' },
      { label: 'Average User Watch Retention', value: '72%' }
    ],
    skills: ['Vertical Reel Scripting', 'Humor Storyboarding', 'Audio Pace Directing', 'Algorithm Curation Tracking', 'Short-form Social Engagement'],
    projects: [
      { name: 'RupeeCard Fintech Campaign', impact: '12M+ organic views in tier-2 regions' },
      { name: 'Aranya Silks Artisan Features', impact: '+45K active Instagram community growth' },
      { name: 'BharatPay Pro Organic Loops', impact: 'Exceeded regional conversion briefs by 200%' }
    ],
    motto: 'Stop building generic catalogs. Start designing community conversations.'
  },
  'sneha-patil': {
    name: 'Sneha Patil',
    role: 'Principal Brand Architect & UI Systems',
    bio: 'Bespoke branding designer. Handcrafted distinct visual guidelines, grid scales, and responsive tokens for over 25 major startups and luxury clients. Merges color psychology with flawless frontend designs.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=500&auto=format&fit=crop',
    kpis: [
      { label: 'Complete Brand Manuals Created', value: '25+' },
      { label: 'Visual Precision Checklist Score', value: '100%' },
      { label: 'Custom Typography Pairings', value: '40+' }
    ],
    skills: ['Bespoke Logotype Kerning', 'Grid Alignment Sizing', 'Responsive Design tokens', 'Color Psychology Strategy', 'Framer motion layout integration'],
    projects: [
      { name: 'Aranya Silks Century-Old Rebrand', impact: 'Unboxing video saves spiked to 24K+' },
      { name: 'Glow & Co. Cosmetics Headless UI', impact: 'Pristine mobile touch targets' },
      { name: 'PurePrana Visual Asset Package', impact: 'Flawless product feature comparisons' }
    ],
    motto: 'Visual standards govern whether your brand commands a premium.'
  }
};

// Rich process timeline step data
const ENRICHED_PROCESS_DATA = {
  '01': {
    stepNum: '01',
    name: 'Deep Audit & Blueprint',
    subtitle: 'Diagnostic Research & Competitive Analysis',
    primaryGoal: 'Extract buyer keywords, analyze competitor bidding, audit core speed gaps, and establish target conversion paths.',
    timeline: 'Week 1 (Days 1 to 5)',
    activities: [
      'De-compile competitor organic backlink maps using technical search logs',
      'Track real checkout drop ratios on varying mobile screens',
      'Audit existing pixel and UTM setup to ensure zero attribution leak',
      'Host strategic briefing workshop directly with the founders'
    ],
    deliverables: [
      'Comprehensive Core Tech Speed Report',
      'Buyer Phrase Match Matrix (& negative filters list)',
      'Brand Visual Theme Moodboard Proposals',
      'Unambiguous KPI Agreement Sheet'
    ],
    caseStudyRef: 'PurePrana Nutrition',
    caseStudyDetails: 'Underwent this protocol on Day 1 to isolate their mobile cart drop benchmarks, revealing an 18% leak in standard checkout layouts.'
  },
  '02': {
    stepNum: '02',
    name: 'Strategic Brand Curation',
    subtitle: 'High Curation Creative asset Creation',
    primaryGoal: 'Develop rich typography pairings, UI guides, short-form storylines, and ad assets designed to command immediate attention.',
    timeline: 'Weeks 2 to 3 (Days 6 to 21)',
    activities: [
      'Handcraft responsive grid-first landing structures with high contrast',
      'Storyboard 24 creative reels using local hooks and optimized pace',
      'Design fully custom high-contrast vector packages and logotypes',
      'Write persuasive, zero-fluff ad descriptions matching search intents'
    ],
    deliverables: [
      'Bespoke Brand Curation Handbook (colors, fonts, margins)',
      '12 Complete High-Conviction Ad Designs',
      '8 Dynamic Reels Storyboards & Cap Cut paces',
      'Fully interactive mobile-first checkout screens'
    ],
    caseStudyRef: 'Aranya Silks & Co.',
    caseStudyDetails: 'Received their luxurious gold-slate visual theme and 30 custom creator presets in this step, modernizing a 100-year legacy in 2 weeks.'
  },
  '03': {
    stepNum: '03',
    name: 'Velocity Launch & Funnel Scaling',
    subtitle: 'Direct Deployment & Paid Integration',
    primaryGoal: 'Go live across search engines, social grids, and paid channels with multi-tier smart audience lookalikes.',
    timeline: 'Week 4 (Days 22 to 28)',
    activities: [
      'Deploy custom responsive static pages onto Global edge CDN structures',
      'Launch Google PMax campaigns with direct ad group segmentation',
      'Integrate real-time reporting logs to track leads right into CRM channels',
      'Set automated performance bid-cap controls to eliminate budget waste'
    ],
    deliverables: [
      'Live Optimized React/Shopify storefront loading under 1.2s',
      'Active Meta lookalike & Search campaign structures',
      'Real-time metrics tracking dashboard coordinates',
      'Attribution scripts verification log'
    ],
    caseStudyRef: 'Skypoint Heights (Real Estate)',
    caseStudyDetails: 'Launched their smart eligibility qualifying funnels in this phase, instantly scaling deal enquiries with verified HNI targets.'
  },
  '04': {
    stepNum: '04',
    name: 'Continuous CRO Optimizations',
    subtitle: 'Continuous A/B Diagnostics & Refinement',
    primaryGoal: 'Keep campaigns moving dynamically. Constantly split-test button colors, font ratios, video edits, and target bids.',
    timeline: 'Ongoing Monthly Retainer Sprints',
    activities: [
      'Run bi-weekly review loops of organic vertical video performance',
      'Execute mobile scroll-depth heatmaps on high-volume landing pages',
      'Refine bid targets based on actual sales closed in the client CRM',
      'Update search assets dynamically to leverage new sector trends'
    ],
    deliverables: [
      'Weekly Tactical Performance Retrospectives',
      'Continuous User-Experience refinement updates',
      'Algorithmic Trend adaptation video drafts',
      'Quarterly Scale Blueprint Updates'
    ],
    caseStudyRef: 'Metro Retail Networks',
    caseStudyDetails: 'Achieved +180% organic reach under continuous monthly trend tracking, using video-sync insights to secure 50M+ views.'
  }
};

export function DrawerProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DrawerState>({
    isOpen: false,
    type: null,
    id: null,
  });

  const openDrawer = (type: DrawerContentType, id: string) => {
    setState({
      isOpen: true,
      type,
      id,
    });
    // Prevent background scrolling when drawer is open
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    setState((prev) => ({ ...prev, isOpen: false }));
    document.body.style.overflow = 'unset';
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeDrawer();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Helpers to resolve rich data beautifully
  const getServiceData = (id) => {
    const key = id.toLowerCase();
    if (SERVICES_CONTENT[key]) return SERVICES_CONTENT[key];
    
    // Fuzzy Fallbacks for different name schemes
    if (key.includes('social')) return SERVICES_CONTENT['social-media'];
    if (key.includes('performance') || key.includes('marketing') || key.includes('ads')) return SERVICES_CONTENT['google-ads'];
    if (key.includes('brand') || key.includes('design') || key.includes('graphic')) return SERVICES_CONTENT['graphic-design'];
    if (key.includes('web') || key.includes('app') || key.includes('dev')) return SERVICES_CONTENT['web-development'];
    return Object.values(SERVICES_CONTENT)[0]; // fallback to first
  };

  const getPortfolioData = (id) => {
    const key = id.toLowerCase();
    const project = PORTFOLIO_PROJECTS.find(p => p.id === id || p.id.includes(key) || key.includes(p.id) || p.client.toLowerCase().includes(key));
    if (project) return project;

    // Fallback based on AGECNY_CASE_STUDIES mapping
    const study = AGENCY_CASE_STUDIES.find(c => c.id === id || c.id.includes(key));
    if (study) {
      // Map to full Portfolio Project standard
      if (study.id === 'urban-luxe-homes') {
        return PORTFOLIO_PROJECTS.find(p => p.id === 'performance-leads-hni') || PORTFOLIO_PROJECTS[0];
      }
      if (study.id === 'fintech-pro') {
        return PORTFOLIO_PROJECTS.find(p => p.id === 'merchant-activation-reels') || PORTFOLIO_PROJECTS[1];
      }
      if (study.id === 'glow-beauty') {
        return PORTFOLIO_PROJECTS.find(p => p.id === 'sustainable-clean-cro') || PORTFOLIO_PROJECTS[2];
      }
    }

    return PORTFOLIO_PROJECTS[0];
  };

  return (
    <DrawerContext.Provider value={{ openDrawer, closeDrawer, state }}>
      {children}

      <AnimatePresence>
        {state.isOpen && (
          <div className="fixed inset-0 z-50 flex justify-end" id="drawer-system-overlay">
            {/* Backdrop animated blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeDrawer}
              className="absolute inset-0 bg-black/50 backdrop-blur-md cursor-pointer pointer-events-auto"
            />

            {/* Slide-over Drawer Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 24, stiffness: 220 }}
              className="relative w-full max-w-2xl bg-white h-screen shadow-2xl z-10 overflow-y-auto flex flex-col pointer-events-auto border-l border-gray-100"
            >
              {/* Sticky Drawer Header */}
              <div className="sticky top-0 bg-white/90 backdrop-blur border-b border-gray-100 px-6 py-5 flex items-center justify-between z-20">
                <div className="flex items-center gap-2">
                  <span className="p-1 px-2.5 bg-brand-blue/10 border border-brand-blue/20 rounded-md text-[9px] font-mono text-brand-blue font-bold uppercase tracking-widest">
                    SociallyConnect Node Detail
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-mono text-brand-muted uppercase">Query Status: Ready</span>
                </div>
                <button
                  onClick={closeDrawer}
                  className="p-1.5 hover:bg-gray-100 rounded-lg text-brand-muted hover:text-brand-black transition-colors cursor-pointer"
                  id="close-drawer-btn"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 p-6 sm:p-8" id="drawer-scrollable-body">
                {state.type === 'service' && <ServiceDrawerContent data={getServiceData(state.id || '')} />}
                {state.type === 'portfolio' && <PortfolioDrawerContent data={getPortfolioData(state.id || '')} />}
                {state.type === 'team' && <TeamDrawerContent memberKey={state.id || ''} />}
                {state.type === 'process' && <ProcessDrawerContent stepKey={state.id || ''} />}
                {state.type === 'mission' && <MissionDrawerContent />}
                {state.type === 'culture' && <CultureDrawerContent />}
                {state.type === 'metric' && <MetricDrawerContent metricKey={state.id || ''} />}
              </div>

              {/* Sticky Footer CTA */}
              <div className="sticky bottom-0 bg-brand-light border-t border-gray-100 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 z-10">
                <div className="text-xs text-brand-muted leading-tight font-sans">
                  Clicking "Formulate Brief" pre-configures your contact matrix with this service priority context.
                </div>
                <a href="/contact" onClick={closeDrawer} className="shrink-0">
                  <button className="flex items-center justify-center gap-2 px-5 py-3 bg-brand-blue text-white rounded-xl text-xs font-semibold hover:bg-brand-blue/90 shadow-lg shadow-brand-blue/15 cursor-pointer hover:-translate-y-0.5 transition-all duration-300">
                    <span>Formulate Brief With Nihal</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </DrawerContext.Provider>
  );
}

// ----------------------------------------------------
// 1. SERVICE DETAILS DRAWER CONTENT
// ----------------------------------------------------
function ServiceDrawerContent({ data }) {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="flex flex-col gap-6" id="service-drawer-body">
      {/* Intro Header */}
      <div>
        <span className="font-mono text-[10px] text-brand-blue tracking-widest uppercase block mb-1 font-semibold flex items-center gap-2">
          <span className="w-2 h-2 bg-brand-blue rounded-full animate-pulse" />
          {data.tagline} Module
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-black tracking-tight mb-3">
          {data.title}
        </h2>
        <p className="font-sans text-brand-muted text-sm leading-relaxed border-l-2 border-brand-blue pl-4 ml-1">
          {data.description}
        </p>
      </div>

      {/* Main Big Metric Banner (Advanced Style) */}
      <div className="p-6 bg-[#0a0a0a] rounded-2xl border border-gray-800 flex items-center gap-5 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-40 h-40 bg-brand-blue/20 blur-3xl rounded-full pointer-events-none group-hover:bg-brand-blue/30 transition-colors duration-700" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
        
        <div className="p-3 bg-brand-blue/10 border border-brand-blue/20 rounded-xl shrink-0 relative z-10">
          <TrendingUp className="w-7 h-7 text-brand-blue shrink-0" />
        </div>
        <div className="relative z-10">
          <h3 className="font-display font-black text-4xl sm:text-5xl text-white leading-none mb-2 tracking-tight">
            {data.metricValue}
          </h3>
          <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-[#a1a1aa] leading-tight font-bold">
            {data.metricLabel}
          </p>
        </div>
      </div>

      {/* Interactive Tabs */}
      <div className="flex border-b border-gray-100 mt-2 gap-1 overflow-x-auto">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2.5 text-xs font-display font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap uppercase tracking-wider ${
            activeTab === 'overview'
              ? 'border-brand-blue text-brand-blue bg-brand-blue/5'
              : 'border-transparent text-brand-muted hover:text-brand-black hover:bg-gray-50'
          }`}
        >
          Intelligence & Features
        </button>
        <button
          onClick={() => setActiveTab('process')}
          className={`px-4 py-2.5 text-xs font-display font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap uppercase tracking-wider ${
            activeTab === 'process'
              ? 'border-brand-blue text-brand-blue bg-brand-blue/5'
              : 'border-transparent text-brand-muted hover:text-brand-black hover:bg-gray-50'
          }`}
        >
          Deployment Vector
        </button>
        <button
          onClick={() => setActiveTab('pricing')}
          className={`px-4 py-2.5 text-xs font-display font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap uppercase tracking-wider ${
            activeTab === 'pricing'
              ? 'border-brand-blue text-brand-blue bg-brand-blue/5'
              : 'border-transparent text-brand-muted hover:text-brand-black hover:bg-gray-50'
          }`}
        >
          Commercial Logic
        </button>
      </div>

      {/* Tab Panels */}
      <div className="py-2">
        {activeTab === 'overview' && (
          <div className="flex flex-col gap-6 animate-fade-in">
            {/* Narrative Area */}
            <div className="p-5 bg-brand-light/50 border border-brand-blue/10 rounded-xl">
              <h4 className="font-display font-bold text-sm text-brand-black mb-2 flex items-center gap-2">
                <Layers className="w-4 h-4 text-brand-blue shrink-0" />
                <span>{data.overviewTitle}</span>
              </h4>
              <p className="font-sans text-xs sm:text-sm text-brand-muted leading-relaxed">
                {data.overviewText}
              </p>
            </div>

            {/* Benefits List */}
            <div className="flex flex-col gap-4">
              <h5 className="font-mono text-[10px] uppercase tracking-widest text-brand-blue font-bold flex items-center gap-2">
                <Zap className="w-3.5 h-3.5" /> Operational Advantage
              </h5>
              <div className="grid grid-cols-1 gap-3">
                {data.benefits.map((ben, idx) => (
                  <div key={idx} className="p-4 bg-white border border-gray-100 rounded-xl flex gap-4 hover:border-brand-blue/30 transition-colors shadow-sm">
                    <span className="p-1 px-3 bg-brand-black rounded-lg h-8 text-[11px] font-mono text-white font-bold flex items-center justify-center shrink-0">
                      /{idx + 1}
                    </span>
                    <div>
                      <h6 className="font-display font-bold text-xs sm:text-sm text-brand-black mb-1">{ben.title}</h6>
                      <p className="font-sans text-[11px] sm:text-xs text-brand-muted leading-relaxed">{ben.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Highlighted Extra Features */}
            <div className="flex flex-col gap-3 mt-4">
              <h5 className="font-mono text-[10px] uppercase tracking-widest text-brand-blue font-bold">
                Core Module Specs
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.features.map((feat, idx) => (
                  <div key={idx} className="p-4 bg-brand-light border border-gray-100 rounded-xl hover:bg-white transition-colors">
                    <div className="h-1.5 w-1.5 rounded-full bg-brand-blue mb-2.5 shadow-[0_0_8px_rgba(0,82,255,0.8)]" />
                    <h6 className="font-display font-bold text-xs text-brand-black mb-1.5 leading-snug">{feat.title}</h6>
                    <p className="font-sans text-[10px] sm:text-[11px] text-brand-muted leading-relaxed">{feat.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'process' && (
          <div className="flex flex-col gap-6 animate-fade-in">
            <div className="p-4 bg-brand-black text-white rounded-xl mb-2">
              <h4 className="font-display font-bold text-sm mb-1 flex items-center gap-2">
                <span className="w-2 h-2 bg-brand-blue rounded-full animate-pulse" />
                Execution Roadmap Pipeline
              </h4>
              <p className="font-sans text-xs text-brand-muted/80">Linear operational phases standard for this module.</p>
            </div>

            <div className="relative border-l-2 border-brand-blue/20 pl-6 ml-3 flex flex-col gap-8">
              {data.process.map((p, idx) => (
                <div key={idx} className="relative group">
                  {/* Glowing Node Dot */}
                  <div className="absolute top-1 left-[calc(-1.5rem-2px)] w-5 h-5 bg-white border-2 border-brand-blue rounded-full flex items-center justify-center group-hover:scale-125 group-hover:bg-brand-blue transition-all">
                    <span className="h-1.5 w-1.5 bg-brand-blue group-hover:bg-white rounded-full transition-colors" />
                  </div>
                  <div className="bg-white p-4 border border-gray-100 rounded-xl shadow-sm group-hover:border-brand-blue/30 transition-colors">
                    <span className="font-mono text-[9px] bg-brand-blue/10 text-brand-blue px-2 py-1 rounded inline-block font-bold tracking-widest mb-2">PHASE {p.step}</span>
                    <h5 className="font-display font-bold text-sm text-brand-black mb-2">{p.title}</h5>
                    <p className="font-sans text-[11px] sm:text-xs text-brand-muted leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <Link to="/contact" className="mt-4">
              <Button variant="solid" className="w-full font-mono text-xs tracking-wider uppercase bg-brand-black text-white hover:bg-gray-800">
                Initiate Architecture Brief
              </Button>
            </Link>
          </div>
        )}

        {activeTab === 'pricing' && (
          <div className="flex flex-col gap-6 animate-fade-in">
            {/* Commercial cards */}
            <div className="flex flex-col gap-4">
              <h4 className="font-display font-bold text-sm text-brand-black mb-1">Commercial Structure Arrays</h4>
              <div className="grid grid-cols-1 gap-4">
                {data.pricing.map((prc, idx) => (
                  <div 
                    key={idx} 
                    className={`p-6 rounded-2xl border flex flex-col sm:flex-row gap-6 relative overflow-hidden ${
                      prc.isPopular 
                        ? 'border-brand-blue bg-brand-blue/5 shadow-[0_4px_20px_rgba(0,82,255,0.08)]' 
                        : 'border-gray-100 bg-white'
                    }`}
                  >
                    {prc.isPopular && (
                      <span className="absolute top-0 right-0 bg-brand-blue text-white text-[8px] font-mono font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                        Optimized Target
                      </span>
                    )}
                    <div className="sm:w-1/3 flex flex-col justify-center border-b sm:border-b-0 sm:border-r border-gray-100 pb-4 sm:pb-0 sm:pr-4">
                      <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider text-brand-black mb-2">{prc.name}</span>
                      <div className="flex items-baseline mb-2">
                        <span className="font-display font-black text-2xl sm:text-3xl text-brand-blue">{prc.price}</span>
                      </div>
                      <span className="font-sans text-[10px] text-brand-muted uppercase tracking-wider">{prc.billing}</span>
                    </div>
                    
                    <div className="sm:w-2/3">
                      <h5 className="font-mono text-[9px] uppercase tracking-widest text-brand-muted font-bold mb-3">Included Parameters</h5>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {prc.features.map((f, i) => (
                          <li key={i} className="flex items-start gap-2 text-[10px] sm:text-[11px] leading-snug font-sans text-brand-black">
                            <CheckCircle2 className="w-3.5 h-3.5 text-brand-blue mt-0.5 shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Common FAQs */}
            <div className="flex flex-col gap-4 mt-4">
              <h4 className="font-display font-bold text-sm text-brand-black flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-brand-blue shrink-0" />
                <span>Logical Service Definitions</span>
              </h4>
              <div className="flex flex-col gap-3">
                {data.faqs && data.faqs.map((faq, idx) => (
                  <div key={idx} className="p-4 bg-brand-light rounded-xl border border-gray-100">
                    <h5 className="font-display font-bold text-xs sm:text-sm text-brand-black mb-2 flex items-start gap-2">
                      <span className="text-brand-blue font-mono font-black py-0.5 px-1.5 bg-brand-blue/10 rounded">Q</span>
                      <span className="mt-0.5">{faq.q}</span>
                    </h5>
                    <p className="font-sans text-[11px] sm:text-xs text-brand-muted leading-relaxed pl-8">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 2. PORTFOLIO CASE STUDY DRAWER CONTENT
// ----------------------------------------------------
function PortfolioDrawerContent({ data }) {
  return (
    <div className="flex flex-col gap-6" id="portfolio-drawer-body">
      {/* Intro Header */}
      <div>
        <span className="font-mono text-[10px] text-brand-blue tracking-widest uppercase block mb-1 font-semibold">
          {data.client} Case Study
        </span>
        <h2 className="font-display font-bold text-3xl text-brand-black tracking-tight mb-2">
          {data.title}
        </h2>
        <span className="inline-block px-3 py-1 bg-brand-light rounded-full font-mono text-[9px] uppercase tracking-wider text-brand-muted border border-gray-100">
          Category: {data.category}
        </span>
      </div>

      {/* Hero Visual Banner preview */}
      <div className="relative h-64 rounded-2xl overflow-hidden bg-brand-light border border-gray-100 shadow-sm">
        <img
          src={data.mainImageUrl}
          alt={data.client}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
          {data.tags.map((tg, idx) => (
            <span key={idx} className="font-mono text-[9px] px-2.5 py-1 bg-white/20 backdrop-blur border border-white/20 text-white rounded-full uppercase">
              #{tg}
            </span>
          ))}
        </div>
      </div>

      {/* Impact Stat Grid */}
      <div className="flex flex-col gap-3">
        <h3 className="font-mono text-[9px] uppercase tracking-wider text-brand-muted font-bold">Proven Growth Variables</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {data.impactMetrics.map((met, idx) => (
            <div key={idx} className="p-4 bg-brand-light border border-gray-100 rounded-xl relative overflow-hidden flex flex-col justify-center">
              <span className="font-display font-black text-2xl text-brand-blue block mb-0.5 leading-none">{met.value}</span>
              <span className="font-sans text-[9px] uppercase tracking-wider text-brand-muted leading-tight">{met.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Challenge vs Solution Narrative Columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-2">
        <div className="p-5 bg-white border border-gray-100 rounded-2xl">
          <h4 className="font-display font-bold text-xs text-brand-black mb-2 flex items-center gap-1.5 uppercase font-semibold">
            <Landmark className="w-4 h-4 text-brand-blue" />
            <span>The Core Challenge</span>
          </h4>
          <p className="font-sans text-[11px] sm:text-xs text-brand-muted leading-relaxed">
            {data.challenge}
          </p>
        </div>

        <div className="p-5 bg-brand-blue/5 border border-brand-blue/10 rounded-2xl">
          <h4 className="font-display font-bold text-xs text-brand-blue mb-2 flex items-center gap-1.5 uppercase font-semibold">
            <Zap className="w-4 h-4 text-brand-blue" />
            <span>Our Directed Solution</span>
          </h4>
          <p className="font-sans text-[11px] sm:text-xs text-brand-black leading-relaxed">
            {data.solution}
          </p>
        </div>
      </div>

      {/* Results Overview */}
      <div className="p-5 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl">
        <h4 className="font-display font-bold text-xs text-emerald-600 mb-1.5 tracking-wider uppercase font-semibold flex items-center gap-1.5">
          <Award className="w-4 h-4 text-emerald-500" />
          <span>Results & Sustained Velocity</span>
        </h4>
        <p className="font-sans text-xs text-brand-black leading-relaxed">
          {data.resultsText}
        </p>
      </div>

      {/* Deliverables Checklist list */}
      <div className="flex flex-col gap-3">
        <h3 className="font-mono text-[9px] uppercase tracking-wider text-brand-muted font-bold">Strategic Deliverables Rendered</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {data.deliverables.map((del, idx) => (
            <div key={idx} className="flex items-center gap-2 px-3 py-2 bg-brand-light rounded-xl border border-gray-100">
              <Check className="w-3.5 h-3.5 text-brand-blue shrink-0 animate-pulse" />
              <span className="font-sans text-[11px] text-brand-black leading-tight">{del}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Image Gallery previews */}
      <div className="flex flex-col gap-3">
        <h3 className="font-mono text-[9px] uppercase tracking-wider text-brand-muted font-bold">Production Showcase Grid</h3>
        <div className="grid grid-cols-3 gap-3">
          {data.galleryUrls.map((url, idx) => (
            <div key={idx} className="h-24 rounded-xl overflow-hidden border border-gray-100">
              <img src={url} alt="Gallery item" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 3. TEAM MEMBER DRAWER CONTENT
// ----------------------------------------------------
function TeamDrawerContent({ memberKey }) {
  const member = ENRICHED_TEAM_DATA[memberKey] || ENRICHED_TEAM_DATA['nihal-sharma'];

  return (
    <div className="flex flex-col gap-6" id="team-drawer-body">
      {/* Intro Header */}
      <div className="flex items-center gap-5">
        <div className="h-24 w-24 rounded-full overflow-hidden border-2 border-brand-blue shrink-0 shadow-sm relative">
          <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
          <span className="absolute bottom-1 right-2 inline-flex h-3 w-3 bg-emerald-500 rounded-full border-2 border-white animate-pulse" />
        </div>
        <div>
          <span className="font-mono text-[9px] text-brand-blue tracking-widest uppercase block mb-0.5 font-bold">
            {member.role}
          </span>
          <h2 className="font-display font-bold text-2xl text-brand-black tracking-tight mb-1.5 flex items-center gap-1.5">
            <span>{member.name}</span>
            <Sparkles className="w-4 h-4 text-brand-blue animate-pulse" />
          </h2>
          <p className="font-sans text-[10px] text-brand-muted font-mono uppercase tracking-widest">
            Specialist ID: SC-{member.name.split(' ')[0].toUpperCase()}
          </p>
        </div>
      </div>

      {/* Motto Box */}
      <div className="p-4 bg-brand-light rounded-2xl border border-gray-100 flex items-start gap-3 italic text-brand-black text-xs leading-relaxed">
        <span className="text-brand-blue text-lg font-black shrink-0">“</span>
        <p className="font-display font-medium font-semibold">{member.motto}</p>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {/* Core Bio */}
        <div>
          <h3 className="font-mono text-[9px] uppercase tracking-wider text-brand-muted font-bold mb-2 flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-brand-blue" />
            <span>Core Profile & Experience</span>
          </h3>
          <p className="font-sans text-xs sm:text-sm text-brand-muted leading-relaxed">
            {member.bio}
          </p>
        </div>

        {/* Specialized KPIs */}
        <div>
          <h3 className="font-mono text-[9px] uppercase tracking-wider text-brand-muted font-bold mb-2">Measured KPIs Managed</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {member.kpis.map((k, idx) => (
              <div key={idx} className="p-4 bg-brand-light border border-gray-100 rounded-xl">
                <span className="font-display font-black text-xl text-brand-blue leading-none block mb-0.5">{k.value}</span>
                <span className="font-mono text-[8px] uppercase tracking-wider text-brand-muted leading-tight">{k.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Core Skills checklist */}
        <div>
          <h3 className="font-mono text-[9px] uppercase tracking-wider text-brand-muted font-bold mb-2">Primary Sprint Specialty</h3>
          <div className="flex flex-wrap gap-1.5">
            {member.skills.map((sk, idx) => (
              <span key={idx} className="px-3 py-1.5 bg-white border border-gray-100 rounded-xl font-sans text-[10px] text-brand-black flex items-center gap-1.5 shadow-sm">
                <Check className="w-3 h-3 text-brand-blue shrink-0" />
                <span>{sk}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Recent Node Projects */}
        <div>
          <h3 className="font-mono text-[9px] uppercase tracking-wider text-brand-muted font-bold mb-2 flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5 text-brand-blue" />
            <span>Active Campaign Node Projects</span>
          </h3>
          <div className="flex flex-col gap-2">
            {member.projects.map((proj, idx) => (
              <div key={idx} className="flex items-center justify-between p-3.5 bg-brand-light rounded-xl border border-gray-100 gap-4">
                <div className="flex items-center gap-2">
                  <ChevronRight className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                  <span className="font-display font-bold text-xs text-brand-black">{proj.name}</span>
                </div>
                <span className="font-mono text-[9px] bg-brand-blue/5 border border-brand-blue/10 rounded px-2.5 py-1 text-brand-blue font-semibold whitespace-nowrap shrink-0">
                  {proj.impact}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 4. PROCESS STEP DETAILS DRAWER CONTENT
// ----------------------------------------------------
function ProcessDrawerContent({ stepKey }) {
  const step = ENRICHED_PROCESS_DATA[stepKey] || ENRICHED_PROCESS_DATA['01'];

  return (
    <div className="flex flex-col gap-6" id="process-drawer-body">
      {/* Intro Header */}
      <div>
        <span className="font-mono text-[10px] text-brand-blue tracking-widest uppercase block mb-0.5 font-bold">
          SOP Phase Code {step.stepNum}
        </span>
        <h2 className="font-display font-bold text-3xl text-brand-black tracking-tight mb-1.5 flex items-center gap-2">
          <span className="p-1 px-2.5 bg-brand-blue text-white font-mono rounded-lg text-lg font-bold">{step.stepNum}</span>
          <span>{step.name}</span>
        </h2>
        <p className="font-sans text-xs text-brand-muted font-semibold uppercase tracking-wider">
          {step.subtitle}
        </p>
      </div>

      {/* Timeline expectations */}
      <div className="p-4 bg-brand-light border border-gray-100 rounded-2xl flex items-center gap-3 relative overflow-hidden">
        <div className="p-2.5 bg-white border border-brand-blue/20 rounded-xl shrink-0">
          <Clock className="w-5 h-5 text-brand-blue" />
        </div>
        <div>
          <span className="font-mono text-[8px] uppercase tracking-wider text-brand-muted block mb-0.5">SOP Completion Target</span>
          <span className="font-display font-bold text-sm text-brand-black">{step.timeline}</span>
        </div>
      </div>

      {/* Primary Goal narrative */}
      <div className="p-5 bg-brand-blue/5 border border-brand-blue/10 rounded-2xl">
        <h4 className="font-display font-bold text-xs text-brand-blue mb-1.5 uppercase tracking-wider font-semibold">
          Primary SOP Pillar Objective
        </h4>
        <p className="font-sans text-xs sm:text-sm text-brand-black leading-relaxed">
          {step.primaryGoal}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Step checklist activities */}
        <div>
          <h3 className="font-mono text-[9px] uppercase tracking-wider text-brand-muted font-bold mb-2 flex items-center gap-1">
            <ListTodo className="w-4 h-4 text-brand-blue" />
            <span>Process Diagnostic Activities Checklist</span>
          </h3>
          <div className="flex flex-col gap-2.5">
            {step.activities.map((act, idx) => (
              <div key={idx} className="flex items-start gap-2.5 px-4 py-3 bg-white border border-gray-100 rounded-xl">
                <span className="p-[3px] bg-brand-blue/10 text-brand-blue rounded border border-brand-blue/20 shrink-0 mt-0.5">
                  <Check className="w-3 h-3" />
                </span>
                <span className="font-sans text-xs text-brand-muted leading-relaxed">{act}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Phase Deliverables */}
        <div>
          <h3 className="font-mono text-[9px] uppercase tracking-wider text-brand-muted font-bold mb-2 flex items-center gap-1">
            <FileCheck2 className="w-4 h-4 text-brand-blue" />
            <span>Conforming Deliverables Produced</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {step.deliverables.map((del, idx) => (
              <div key={idx} className="flex items-center gap-2 p-3 bg-brand-light rounded-xl border border-gray-100">
                <Check className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                <span className="font-sans text-[11px] text-brand-black leading-tight">{del}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dedicated Case Study Connection */}
        <div className="p-5 bg-white border border-gray-100 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/3 blur-xl rounded-full" />
          <h3 className="font-display font-bold text-xs text-brand-black mb-1.5 uppercase font-semibold flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-brand-blue animate-spin-slow shrink-0" />
            <span>Case Benchmark: {step.caseStudyRef}</span>
          </h3>
          <p className="font-sans text-xs text-brand-muted leading-relaxed">
            {step.caseStudyDetails}
          </p>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 5. MISSION DETAILS DRAWER CONTENT
// ----------------------------------------------------
function MissionDrawerContent() {
  return (
    <div className="flex flex-col gap-6" id="mission-drawer-body">
      {/* Intro Header */}
      <div>
        <span className="font-mono text-[10px] text-brand-blue tracking-widest uppercase block mb-1 font-semibold block uppercase">
          Corporate Directive
        </span>
        <h2 className="font-display font-black text-3xl text-brand-black tracking-tight mb-3">
          Our Operational Mission
        </h2>
        <p className="font-sans text-brand-muted text-sm leading-relaxed">
          Transforming temporary internet clicks and shallow impressions into durable, hyper-loyal customer nodes.
        </p>
      </div>

      {/* Main Vision Banner */}
      <div className="p-6 bg-brand-light rounded-2xl border border-gray-100 flex items-center gap-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 blur-2xl rounded-full pointer-events-none" />
        <div className="p-3 bg-white border border-[#1d4fff]/20 rounded-xl shrink-0 text-brand-blue">
          <Compass className="w-6 h-6 animate-spin" style={{ animationDuration: '8s' }} />
        </div>
        <div>
          <h3 className="font-display font-extrabold text-2xl text-brand-black leading-none mb-1">
            Conversion Curation
          </h3>
          <p className="font-mono text-[9px] uppercase tracking-wider text-brand-muted leading-tight">
            High performance visual architecture + scientific paid distribution
          </p>
        </div>
      </div>

      {/* Mission Narrative & Pillars */}
      <div className="flex flex-col gap-6 py-2">
        <div>
          <h4 className="font-display font-bold text-sm text-brand-black mb-2 flex items-center gap-2">
            <Target className="w-4 h-4 text-brand-blue shrink-0" />
            <span>Eliminating Saturated Ad Waste</span>
          </h4>
          <p className="font-sans text-xs sm:text-sm text-brand-muted leading-relaxed">
            Standard performance agencies buy generic templates and run simple campaigns that bleed ad spend. We construct highly-curated brand organic assets paired with custom web app paths and tight lead qualifying steps.
          </p>
        </div>

        {/* Benefits List */}
        <div className="flex flex-col gap-4">
          <h5 className="font-mono text-[9px] uppercase tracking-wider text-brand-muted font-bold block uppercase">
            Core Strategic Objectives
          </h5>
          <div className="grid grid-cols-1 gap-3">
            {[
              { title: "Convert Ambient Attention", desc: "Setting up crisp typographical margins, smooth transitions, and exact text schemas that command instant buyer interest." },
              { title: "Scale Typographic Curation", desc: "Every visual asset adheres to strict baseline alignment rules and luxury color tokens, preventing cookie-cutter presentation looks." },
              { title: "Defend Return On Ad Spend", desc: "Leverage advanced exact-matching search patterns and pixel integrations to ensure zero leak on active budgets." }
            ].map((obj, idx) => (
              <div key={idx} className="p-4 bg-white border border-gray-100 rounded-xl flex gap-3">
                <span className="p-1 px-2.5 bg-[#1d4fff]/5 rounded-lg border border-[#1d4fff]/10 h-7 text-[10px] font-mono text-brand-blue font-bold flex items-center justify-center shrink-0">
                  /0{idx + 1}
                </span>
                <div>
                  <h6 className="font-display font-bold text-xs text-brand-black mb-1">{obj.title}</h6>
                  <p className="font-sans text-[11px] text-brand-muted leading-relaxed">{obj.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Promises */}
        <div className="flex flex-col gap-4">
          <h5 className="font-mono text-[9px] uppercase tracking-wider text-brand-muted font-bold block uppercase">
            Our Quality Benchmarks
          </h5>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { title: "100% Vector Standards", desc: "No fuzzy logos or pixelated banners on any viewport sizes." },
              { title: "<1.5s Paint Loads", desc: "Optimizing browser paint loops to make navigation instantaneous." },
              { title: "Direct Attributions", desc: "Full tracking metrics connected right to your active Slack pipes." }
            ].map((prom, idx) => (
              <div key={idx} className="p-3 bg-brand-light border border-gray-100 rounded-xl">
                <div className="h-2 w-2 rounded-full bg-brand-blue mb-2" />
                <h6 className="font-display font-bold text-[11px] text-brand-black mb-1 leading-snug">{prom.title}</h6>
                <p className="font-sans text-[10px] text-brand-muted leading-relaxed">{prom.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 6. CULTURE DETAILS DRAWER CONTENT
// ----------------------------------------------------
function CultureDrawerContent() {
  return (
    <div className="flex flex-col gap-6" id="culture-drawer-body">
      {/* Intro Header */}
      <div>
        <span className="font-mono text-[10px] text-brand-blue tracking-widest uppercase block mb-1 font-semibold block uppercase">
          Operational DNA
        </span>
        <h2 className="font-display font-bold text-3xl text-brand-black tracking-tight mb-3">
          Our Dynamic Culture
        </h2>
        <p className="font-sans text-brand-muted text-sm leading-relaxed">
          Uncompromising focus on high performance. We completely eliminate meeting bloat and long feedback loops.
        </p>
      </div>

      {/* Main Culture Banner */}
      <div className="p-6 bg-brand-light rounded-2xl border border-gray-100 flex items-center gap-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff6b00]/5 blur-2xl rounded-full pointer-events-none" />
        <div className="p-3 bg-white border border-[#ff6b00]/20 rounded-xl shrink-0 text-[#ff6b00]">
          <Users className="w-6 h-6 border-transparent" />
        </div>
        <div>
          <h3 className="font-display font-extrabold text-2xl text-brand-black leading-none mb-1">
            Asynchronous Sprints
          </h3>
          <p className="font-mono text-[9px] uppercase tracking-wider text-brand-muted leading-tight">
            Direct slack collaborations + elite performance dashboard loops
          </p>
        </div>
      </div>

      {/* Culture Pillars & Operations */}
      <div className="flex flex-col gap-6 py-2">
        <div>
          <h4 className="font-display font-bold text-sm text-brand-black mb-2 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-blue animate-pulse shrink-0" />
            <span>How We Operate Daily</span>
          </h4>
          <p className="font-sans text-xs sm:text-sm text-brand-muted leading-relaxed">
            We reject the traditional agency model where clients talk to account managers who write briefs for junior designers. At SociallyConnect, our clients collaborate with actual senior specialists (Nihal, Sneha, Rohan) directly.
          </p>
        </div>

        {/* Culture Elements List */}
        <div className="flex flex-col gap-4">
          <h5 className="font-mono text-[9px] uppercase tracking-wider text-brand-muted font-bold block uppercase">
            The Structural Pillars
          </h5>
          <div className="grid grid-cols-1 gap-3">
            {[
              { title: "Direct Slack Connections", desc: "No middle layers. Work with the exact creative designer and ad specialist on instant messaging pipelines." },
              { title: "Data Over Ego", desc: "We run quick weekly audits on conversions and heatmaps. Designs are optimized and adjusted according to performance numbers." },
              { title: "Execution Velocity Sprints", desc: "We deploy and update campaigns continuously rather than letting them grow stale, tweaking margins and bids over real-time events." }
            ].map((col, idx) => (
              <div key={idx} className="p-4 bg-white border border-gray-100 rounded-xl flex gap-3">
                <span className="p-1 px-2.5 bg-[#ff6b00]/5 rounded-lg border border-[#ff6b00]/10 h-7 text-[10px] font-mono text-[#ff6b00] font-bold flex items-center justify-center shrink-0">
                  /0{idx + 1}
                </span>
                <div>
                  <h6 className="font-display font-bold text-xs text-brand-black mb-1">{col.title}</h6>
                  <p className="font-sans text-[11px] text-brand-muted leading-relaxed">{col.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Promises */}
        <div className="flex flex-col gap-4">
          <h5 className="font-mono text-[9px] uppercase tracking-wider text-brand-muted font-bold block uppercase">
            Cultural Commitments
          </h5>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { title: "Immediate Feedback", desc: "Slack items acted on within hours, not days." },
              { title: "Sprint Transparency", desc: "Real progress logs available on your core sheets." },
              { title: "No Status Meetings", desc: "Replaced fully by async video reviews and written logs." }
            ].map((prom, idx) => (
              <div key={idx} className="p-3 bg-brand-light border border-gray-100 rounded-xl">
                <div className="h-2 w-2 rounded-full bg-[#ff6b00] mb-2" />
                <h6 className="font-display font-bold text-[11px] text-brand-black mb-1 leading-snug">{prom.title}</h6>
                <p className="font-sans text-[10px] text-brand-muted leading-relaxed">{prom.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 7. METRIC DETAILS DRAWER CONTENT
// ----------------------------------------------------
function MetricDrawerContent({ metricKey }: { metricKey: string }) {
  const getMetricData = (key: string) => {
    const k = key.toLowerCase();
    
    if (k.includes('brand') || k.includes('active') || k === 'brands' || k === '0') {
      return {
        title: "Active Brands Managed",
        directive: "Global Scale & Governance Nodes",
        value: "80+",
        highlight: "Across India, APAC & Middle East",
        narrative: "Our performance and brand ecosystems manage digital operations and paid budgets for an elite cadre of over 80 active enterprise brands. From premium real estate houses to hyper-growth e-commerce and SaaS platforms.",
        color: "#1d4fff",
        icon: Users,
        pillarsLabel: "Operational Sectors",
        pillars: [
          { title: "Real Estate & HNI Lead Funnels", desc: "Converting ambient property searches into high-intent eligibility calls.", trend: "25% of Portfolios" },
          { title: "Consumer Nutrition & Shopify Systems", desc: "Ultra-fast headless architectures driving direct checkout retention.", trend: "35% of Portfolios" },
          { title: "Enterprise SaaS & B2B Growth", desc: "Thought leadership content and qualified pipelines matching C-suite targets.", trend: "20% of Portfolios" },
          { title: "Luxury Goods & Retail Curation", desc: "Cohesive visual guidelines and gold-slate content aesthetic setups.", trend: "20% of Portfolios" }
        ],
        attributesLabel: "SLA Commitments We Honor",
        attributes: [
          { title: "Dedicated Slack Communication Channels", desc: "No middle-tier account managers. Talk directly to creators and consultants with average response times under 15 minutes." },
          { title: "Weekly Absolute Attribution Audits", desc: "Verify exact customer acquisitions and pipeline growth via custom live Google spreadsheets." },
          { title: "Continuous Retainer Spend Control", desc: "Ensure zero ad-budget leak with automated bidding bounds adjusted on live hourly trends." }
        ],
        benchmarks: [
          { title: "Global Geographies", desc: "India, Singapore, UAE, APAC" },
          { title: "Average Client Retention", desc: "18.4 Months Continuous" },
          { title: "SLA Response Rate", desc: "98.8% Under 15m" }
        ]
      };
    }
    
    if (k.includes('view') || k.includes('video') || k.includes('organic') || k === 'views' || k === '1') {
      return {
        title: "Total Video Views Generated",
        directive: "Short-Form Curation & Virality Loops",
        value: "250M+",
        highlight: "Organic viral reach for clients without paid boosting",
        narrative: "Viral distribution is not a lottery. We break down short-form video performance into systematic equations: retention curve hooks, high-relevance trend alignment, typography overlays, and custom comedic or narrative scripts.",
        color: "#ff6b00",
        icon: Sparkles,
        pillarsLabel: "Our Organic Virality Playbook",
        pillars: [
          { title: "The 3-Second Retention Hook", desc: "Stunning vector text headers and custom visual timing to capture wandering interest.", trend: "Critical Hook" },
          { title: "Asynchronous Audio Selection", desc: "Monitoring micro-trends and rising regional sounds to ride feed algorithmic lifts.", trend: "Growth Catalyst" },
          { title: "High-Response Storyboard Scripts", desc: "Drafting high-value jokes or professional summaries that encourage user comment threads.", trend: "Engagement Loop" },
          { title: "Organic Asset Lead Re-targeting", desc: "Republishing top-performing organic reels as premium paid ad campaigns to lower CPA.", trend: "Conversion Link" }
        ],
        attributesLabel: "Production Quality Metrics",
        attributes: [
          { title: "Precision CapCut Sound Synchronizations", desc: "Every word, transition, and graphic lines up exactly with audio beats for maximum viewing satisfaction." },
          { title: "Vetted Creator Collaborations", desc: "We run deep profile audits to filter out fake bot activities before recommending creator co-branding." },
          { title: "Direct Attribution Clicks", desc: "Drive direct leads and sales using custom coupon codes and unique discount parameters." }
        ],
        benchmarks: [
          { title: "Instagram & Shorts Views", desc: "250M+ Cumulative" },
          { title: "Average Watch Retention", desc: "72% Peak Retention" },
          { title: "Organic Direct Growth", desc: "Average +120% vs Paid" }
        ]
      };
    }

    if (k.includes('spend') || k.includes('ad') || k.includes('roi') || k === 'spend' || k === '2') {
      return {
        title: "Ad Spend Managed",
        directive: "Paid Acquisition & Conversion Curation",
        value: "₹15Cr+",
        highlight: "Optimized for maximum target ROI",
        narrative: "We treat your campaign capital as if it were our own. We manage high-conviction portfolios across Google Search, Meta grids, and Shopify shopping channels, constantly tuning bounds to prevent budget bleed.",
        color: "#1d4fff",
        icon: Target,
        pillarsLabel: "Campaign Management Protocols",
        pillars: [
          { title: "Negative Phrase Optimization", desc: "Continuous daily sweeps to eliminate non-buying search strings.", trend: "Daily Priority" },
          { title: "High-LTV Lookalike Funnels", desc: "Deploying multi-tier target audiences based on direct CRM data uploads.", trend: "Target Multiplier" },
          { title: "Smart Bidding Automated Controls", desc: "Writing custom scripts that raise bidding during target conversions and lower at off-peak hours.", trend: "Efficiency Safeguard" },
          { title: "High-Curation Ad Variations", desc: "Creating at least 15 highly aesthetic static and motion variations to prevent viewer fatigue.", trend: "Brand Defensive" }
        ],
        attributesLabel: "Ad Operations Attributes",
        attributes: [
          { title: "Zero Attribution Leak", desc: "Direct client pixels combined with Shopify Webhooks to map every rupee back to a verified client conversion." },
          { title: "Competitive Search Protections", desc: "Defend your organic namespace with automated bidding that blocks competitor hijacking." },
          { title: "Continuous Conversion Optimizations", desc: "Integrating custom landing pages built to load instantly and convert better." }
        ],
        benchmarks: [
          { title: "Ad Spend Managed", desc: "₹15Crore+ Cumulative" },
          { title: "Average System ROAS", desc: "3.8x Certified ROAS" },
          { title: "Waste Reduction", desc: "Average -18% Ad Waste" }
        ]
      };
    }

    // Default to growth
    return {
      title: "Average Campaign Growth",
      directive: "CRO Framework & Compounding Expansion",
      value: "310%",
      highlight: "Year-on-Year performance amplification",
      narrative: "Most digital marketing campaigns spike and flatline. We design compounding growth. By pairing strict visual design standards with conversion testing (A/B grids, speed tuning, and lead qualification), we keep metrics climbing.",
      color: "#ff6b00",
      icon: TrendingUp,
      pillarsLabel: "The Growth Framework Phases",
      pillars: [
        { title: "Stage 01: Speed & Speed Audits", desc: "Overhauling asset sizes, paint cycles, and layout offsets to load under 1.5s.", trend: "Speed Blueprint" },
        { title: "Stage 02: Elite Visual Redesigns", desc: "Introducing luxury typographical pairings and clear margins to instantly elevate brand trust.", trend: "Visual Curation" },
        { title: "Stage 03: Lead Qualifying Funnels", desc: "Using interactive questions to weed out low-value inquiries before they hit your sales team.", trend: "Quality Filter" },
        { title: "Stage 04: Continuous CRO Testing", desc: "Tracking scroll depth heatmaps and split-testing button colors and copy dynamically.", trend: "Ongoing Retrospective" }
      ],
      attributesLabel: "Framework Objectives",
      attributes: [
        { title: "Accelerated Browser Paint Speeds", desc: "We aim for less than 1.2s loading speed to minimize visitors dropping off before your page loads." },
        { title: "Visual Standards Conforming", desc: "All digital assets adhere to perfect brand guidelines, ensuring clean consistency on all viewports." },
        { title: "Direct CRM Integration Sync", desc: "Qualified leads sync right to your CRM or Slack channels within 10 seconds of submission." }
      ],
      benchmarks: [
        { title: "Average Scale Boost", desc: "310% Year-on-Year" },
        { title: "CPA Cost Reductions", desc: "Average -24% CPA" },
        { title: "Conversion Ratio Boost", desc: "Average +38% Form Fills" }
      ]
    };
  };

  const metric = getMetricData(metricKey);
  const IconComponent = metric.icon;

  return (
    <div className="flex flex-col gap-6" id={`metric-drawer-${metricKey}`}>
      {/* Intro Header */}
      <div>
        <span className="font-mono text-[10px] tracking-widest uppercase block mb-1 font-semibold" style={{ color: metric.color }}>
          {metric.directive}
        </span>
        <h2 className="font-display font-black text-3xl text-brand-black tracking-tight mb-2">
          {metric.title}
        </h2>
        <p className="font-sans text-brand-muted text-xs sm:text-sm leading-relaxed">
          {metric.narrative}
        </p>
      </div>

      {/* Main Big Metric Banner */}
      <div className="p-6 bg-brand-light rounded-2xl border border-gray-100 flex items-center gap-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 blur-2xl rounded-full pointer-events-none" />
        <div className="p-3 bg-white border rounded-xl shrink-0" style={{ borderColor: metric.color + '33', color: metric.color }}>
          <IconComponent className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <h3 className="font-display font-black text-4xl leading-none mb-1" style={{ color: metric.color }}>
            {metric.value}
          </h3>
          <p className="font-mono text-[9px] uppercase tracking-wider text-brand-muted leading-tight font-bold">
            {metric.highlight}
          </p>
        </div>
      </div>

      {/* Pillars & Operations */}
      <div className="flex flex-col gap-6 py-2">
        {/* Core Pillars */}
        <div className="flex flex-col gap-4">
          <h5 className="font-mono text-[9px] uppercase tracking-wider text-brand-muted font-bold block uppercase">
            {metric.pillarsLabel}
          </h5>
          <div className="grid grid-cols-1 gap-3">
            {metric.pillars.map((pillar, idx) => (
              <div key={idx} className="p-4 bg-white border border-gray-100 rounded-xl flex gap-3 hover:border-brand-blue/20 transition-colors">
                <span className="p-1 px-2.5 rounded-lg border h-7 text-[10px] font-mono font-bold flex items-center justify-center shrink-0" style={{ backgroundColor: metric.color + '0d', borderColor: metric.color + '1a', color: metric.color }}>
                  /0{idx + 1}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h6 className="font-display font-bold text-xs text-brand-black">{pillar.title}</h6>
                    <span className="font-mono text-[8px] uppercase tracking-wider px-1.5 py-0.5 bg-gray-100 rounded-md text-gray-500 font-bold shrink-0">{pillar.trend}</span>
                  </div>
                  <p className="font-sans text-[11px] text-brand-muted leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Attributes */}
        <div className="flex flex-col gap-4">
          <h5 className="font-mono text-[9px] uppercase tracking-wider text-brand-muted font-bold block">
            {metric.attributesLabel}
          </h5>
          <div className="flex flex-col gap-3">
            {metric.attributes.map((attr, idx) => (
              <div key={idx} className="flex gap-3">
                <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: metric.color }} />
                <div>
                  <h6 className="font-display font-bold text-xs text-brand-black mb-0.5">{attr.title}</h6>
                  <p className="font-sans text-[11px] text-brand-muted leading-relaxed">{attr.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Benchmarks Grid */}
        <div className="flex flex-col gap-4">
          <h5 className="font-mono text-[9px] uppercase tracking-wider text-brand-muted font-bold block uppercase">
            Sustained Verification Benchmarks
          </h5>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {metric.benchmarks.map((prom, idx) => (
              <div key={idx} className="p-3 bg-brand-light border border-gray-100 rounded-xl">
                <div className="h-2 w-2 rounded-full mb-1.5" style={{ backgroundColor: metric.color }} />
                <h6 className="font-display font-bold text-[11px] text-brand-black mb-1 leading-snug">{prom.title}</h6>
                <p className="font-sans text-[10px] text-brand-muted leading-relaxed">{prom.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
