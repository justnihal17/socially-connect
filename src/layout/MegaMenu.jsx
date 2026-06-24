import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sparkles, TrendingUp, Cpu, Award, ArrowRight, Video, Target, Globe } from 'lucide-react';

export function MegaMenu({ onClose }) {
  const categories = [
    {
      title: 'Performance & Growth',
      description: 'Programmatic performance & acquisition strategies',
      items: [
        { name: 'Paid Ads Management', desc: 'ROI-focused campaigns across search & socials', path: '/services/google-ads', icon: Target },
        { name: 'Conversion Optimization', desc: 'Landing optimization & funnel builds', path: '/services/shopify', icon: TrendingUp },
      ]
    },
    {
      title: 'Creative Ecosystems',
      description: 'Trend-driven organic social brand playbooks',
      items: [
        { name: 'Social Media Management', desc: 'Full profile handling, trend-jacking, curation', path: '/services/social-media', icon: Sparkles },
        { name: 'Vertical Reels & Curation', desc: 'Viral video curation & multi-channel shorts', path: '/services/influencer', icon: Video },
      ]
    },
    {
      title: 'Premium Brand Assets',
      description: 'Elegant custom logos & modern code architecture',
      items: [
        { name: 'Corporate Brand Identity', desc: 'Bespoke design systems & full visual kits', path: '/services/graphic-design', icon: Award },
        { name: 'Web App Engineering', desc: 'Single Page Apps (SPA) using React 19/Vite', path: '/services/web-development', icon: Cpu },
      ]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-xl z-40 hidden md:block py-10"
      onMouseLeave={onClose}
    >
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-12 gap-8">
        
        {/* Categories Grid */}
        <div className="col-span-9 grid grid-cols-3 gap-6 border-r border-[#e5e7eb] pr-8">
          {categories.map((cat, idx) => (
            <div key={idx} className="flex flex-col gap-4">
              <div>
                <h4 className="font-display font-semibold text-xs tracking-wider uppercase text-brand-blue mb-1">
                  {cat.title}
                </h4>
                <p className="font-sans text-[11px] text-brand-muted leading-tight">
                  {cat.description}
                </p>
              </div>
              
              <div className="flex flex-col gap-2">
                {cat.items.map((item, itemIdx) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={itemIdx}
                      to={item.path}
                      onClick={onClose}
                      className="group flex gap-3 p-2.5 rounded-xl hover:bg-brand-light transition-colors duration-200"
                    >
                      <div className="p-2 rounded-lg bg-brand-light group-hover:bg-brand-blue/10 group-hover:text-brand-blue text-brand-muted transition-colors duration-200 h-fit">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-display font-medium text-xs text-brand-black group-hover:text-brand-blue transition-colors duration-200 flex items-center gap-1">
                          {item.name}
                          <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                        </span>
                        <p className="font-sans text-[11px] text-brand-muted leading-relaxed mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Featured Teaser Side Block */}
        <div className="col-span-3 flex flex-col justify-between">
          <div className="p-5 rounded-2xl bg-brand-light border border-gray-100 flex flex-col gap-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-blue/15 text-brand-blue border border-brand-blue/20 font-mono text-[9px] uppercase tracking-wider w-fit">
              <Sparkles className="w-2.5 h-2.5" />
              Latest Teaser
            </span>
            <div>
              <h5 className="font-display font-bold text-sm text-brand-black">Scale-Up Case Teardown</h5>
              <p className="font-sans text-xs text-brand-muted leading-relaxed mt-1">
                How we scale premium organic reach loops to over 10M view milestones dynamically.
              </p>
            </div>
            
            <Link
              to="/work"
              onClick={onClose}
              className="group inline-flex items-center gap-1.5 font-display text-xs text-brand-blue font-semibold hover:text-brand-black transition-colors duration-200"
            >
              Analyze Strategy
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>

          <div className="text-[10px] font-mono text-brand-muted flex items-center gap-1.5 px-1">
            <Globe className="w-3 h-3 text-brand-blue" />
            <span>Serving client nodes globally</span>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
