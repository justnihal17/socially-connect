import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Container } from '../ui/Container';
import { Card } from '../ui/Card';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import { AGENCY_CASE_STUDIES, AgencyCaseStudy } from '../../data/agencyData';
import { TrendingUp, ArrowRight, Eye, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useInteractiveDrawer } from '../../context/DrawerContext';

export function PortfolioShowcase() {
  const [activeFilter, setActiveFilter] = useState('all');
  const { openDrawer } = useInteractiveDrawer();

  const filterTabs = [
    { id: 'all', name: 'All Case Studies' },
    { id: 'growth', name: 'Paid Growth & CRO' },
    { id: 'creative', name: 'Social Playbooks' },
    { id: 'branding', name: 'Identity & Web Tech' },
  ];

  const filteredStudies = AGENCY_CASE_STUDIES.filter((study: AgencyCaseStudy) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'growth') return study.id === 'urban-luxe-homes';
    if (activeFilter === 'creative') return study.id === 'fintech-pro';
    if (activeFilter === 'branding') return study.id === 'glow-beauty';
    return true;
  });

  return (
    <section className="py-[80px] md:py-[100px] lg:py-[130px] bg-white border-y border-gray-100 relative overflow-hidden">
      
      {/* Premium subtle glowing backdrops */}
      <motion.div 
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{
          repeat: Infinity,
          duration: 14,
          ease: "easeInOut"
        }}
        className="absolute bottom-[5%] right-[-10%] w-[420px] h-[420px] bg-[#ff6b00]/3 blur-[140px] rounded-full pointer-events-none" 
      />

      <Container>
        <SectionHeader
          tagline="Proven Case Studies"
          title="Conversion narratives scaling digital frontiers"
          description="A filtered preview of real brand growth metrics and high-end aesthetic designs managed by our campaign team."
        />

        {/* Categories Tab selector with sliding active indicator background overlay details */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className="relative px-5 py-3.5 rounded-full font-display text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer select-none"
                style={{ WebkitTapHighlightColor: 'transparent' }}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeFilterBg"
                    className="absolute inset-0 bg-[#ff6b00] rounded-full shadow-lg shadow-[#ff6b00]/20"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className={`relative z-10 transition-colors duration-300 ${isActive ? 'text-white' : 'text-gray-500 hover:text-[#ff6b00]'}`}>
                  {tab.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated Grid of Cards */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          <AnimatePresence mode="popLayout">
            {filteredStudies.map((study: AgencyCaseStudy) => (
              <motion.div
                key={study.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 15 }}
                transition={{ type: 'spring', damping: 20, stiffness: 100 }}
                whileHover={{ y: -6 }}
                className="h-full"
              >
                <Card 
                  className="group h-full flex flex-col justify-between overflow-hidden bg-[#f8f9fa] border border-gray-100/90 hover:border-[#ff6b00]/30 transition-all duration-300 rounded-[32px] shadow-sm relative"
                  onClick={() => openDrawer('portfolio', study.id)}
                >
                  <div>
                    {/* Cover image area with hover scale */}
                    <div className="relative h-60 overflow-hidden bg-gray-100 rounded-t-[32px]">
                      <img
                        src={study.imageUrl}
                        alt={study.client}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70" />
                      
                      {/* Floating Indicator */}
                      <div className="absolute bottom-5 left-5 inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#1d4fff] text-white rounded-xl font-display font-bold text-xs shadow-lg shadow-[#1d4fff]/20">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>{study.percentageGrowth} Improvement</span>
                      </div>
                    </div>

                    <div className="p-7 sm:p-8">
                      <span className="font-mono text-[9px] text-brand-blue tracking-widest uppercase block mb-2 font-black">
                        {study.category}
                      </span>
                      <h3 className="font-display font-extrabold text-xl text-brand-black mb-3 group-hover:text-brand-blue transition-colors duration-300">
                        {study.client}
                      </h3>
                      <p className="font-sans text-brand-black text-xs sm:text-sm font-semibold mb-3 leading-snug text-gray-700">
                        "{study.title}"
                      </p>
                      <p className="font-sans text-gray-500 text-xs sm:text-[13px] leading-relaxed font-semibold">
                        {study.summary}
                      </p>
                    </div>
                  </div>

                  {/* Badges footer */}
                  <div 
                    className="p-7 sm:p-8 pt-0 border-t border-gray-200/50 mt-auto"
                    onClick={(e) => e.stopPropagation()} // Prevent double triggers
                  >
                    <div className="flex flex-wrap gap-1.5 mb-5 mt-4">
                      {study.tags.map((tg, idx) => (
                        <span key={idx} className="font-mono text-[9px] px-2.5 py-1 rounded-lg bg-white text-gray-500 border border-gray-200/60 font-bold block">
                          #{tg}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full text-xs font-bold gap-1.5 py-2.5 px-4 rounded-xl cursor-pointer" 
                        icon={Eye}
                        onClick={() => openDrawer('portfolio', study.id)}
                      >
                        Inspect Journey
                      </Button>
                      <Link to="/contact" className="w-full">
                        <Button 
                          variant="solid" 
                          size="sm" 
                          className="w-full text-xs font-bold gap-1.5 py-2.5 px-4 bg-brand-blue text-white rounded-xl hover:bg-brand-blue-hover cursor-pointer" 
                          icon={ArrowRight}
                        >
                          Inquire Strategy
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Global Redirect to Work Catalog */}
        <div className="flex justify-center">
          <Link to="/work">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button variant="outline" size="lg" className="rounded-full px-8 py-4 text-xs font-bold font-mono tracking-wider text-brand-black hover:bg-gray-100 cursor-pointer border-gray-300">
                Explore Our Full Portfolios
              </Button>
            </motion.div>
          </Link>
        </div>

      </Container>
    </section>
  );
}
