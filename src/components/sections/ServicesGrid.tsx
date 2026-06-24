import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { Container } from '../ui/Container';
import { Card } from '../ui/Card';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import { AGENCY_SERVICES, AgencyService } from '../../data/agencyData';
import { CheckCircle2, ArrowRight, BookOpen, Layers, Star, Zap } from 'lucide-react';
import { useInteractiveDrawer } from '../../context/DrawerContext';

export function ServicesGrid() {
  const { openDrawer } = useInteractiveDrawer();
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.12, delayChildren: 0.15 } 
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35, scale: 0.98 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: 'spring', damping: 20, stiffness: 100 } 
    },
  };

  return (
    <section className="py-[80px] md:py-[100px] lg:py-[130px] relative overflow-hidden bg-white border-y border-gray-100">
      {/* Decorative premium blurs with slow motion scaling */}
      <motion.div 
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          repeat: Infinity,
          duration: 10,
          ease: "easeInOut"
        }}
        className="absolute bottom-[8%] left-[-10%] w-96 h-96 bg-[#1d4fff]/5 blur-[130px] rounded-full pointer-events-none" 
      />
      <motion.div 
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          repeat: Infinity,
          duration: 12,
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute top-[8%] right-[-10%] w-[450px] h-[450px] bg-[#ff6b00]/3 blur-[140px] rounded-full pointer-events-none" 
      />

      <Container>
        <SectionHeader
          tagline="Tactical Distribution"
          title="Conversion-optimized services engineered for growth"
          description="Explore our premium services and custom curation blueprints developed to amplify multi-channel target leads, commissions, and customer loyalty benchmarks."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
        >
          {AGENCY_SERVICES.map((srv: AgencyService, idx: number) => (
            <motion.div 
              key={srv.id} 
              variants={cardVariants} 
              className="h-full"
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', damping: 15 }}
            >
              <Card 
                className="p-8 sm:p-10 flex flex-col justify-between h-full group bg-[#f8f9fa] border border-gray-100/80 cursor-pointer hover:border-brand-blue/35 transition-all duration-300 relative overflow-hidden"
                onClick={() => openDrawer('service', srv.id)}
              >
                {/* Custom inner spotlight gradient hover effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#1d4fff]/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-7 relative z-10">
                    <span className="text-[10px] sm:text-xs font-mono px-3.5 py-1.5 bg-brand-blue/10 border border-[#0052ff]/15 rounded-xl text-brand-blue font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                      <Star className="w-3 h-3 text-brand-blue animate-spin" style={{ animationDuration: '6s' }} />
                      {srv.badge}
                    </span>
                    <span className="font-mono text-[10px] text-gray-400 uppercase tracking-widest bg-gray-100 px-2.5 py-1 rounded-lg">
                      /{srv.category}
                    </span>
                  </div>

                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-black mb-4 group-hover:text-brand-blue tracking-tight leading-tight transition-colors duration-300 relative z-10">
                    {srv.title}
                  </h3>
                  
                  <p className="font-sans text-gray-600 text-sm leading-relaxed mb-8 relative z-10">
                    {srv.description}
                  </p>

                  <ul className="flex flex-col gap-4 mb-8 relative z-10">
                    {srv.bulletPoints.map((pt, i) => (
                      <motion.li 
                        key={i} 
                        className="flex items-start gap-3 font-sans text-xs sm:text-sm text-brand-black"
                        whileHover={{ x: 3 }}
                        transition={{ duration: 0.2 }}
                      >
                        <CheckCircle2 className="w-4.5 h-4.5 text-brand-blue mt-0.5 flex-shrink-0" />
                        <span className="font-medium text-gray-700">{pt}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div 
                  className="border-t border-gray-200/60 pt-6 flex flex-col gap-4 mt-auto relative z-10"
                  onClick={(e) => e.stopPropagation()} 
                >
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      openDrawer('service', srv.id);
                    }}
                    className="w-full text-left font-mono text-[10px] sm:text-[11px] text-brand-blue bg-brand-blue/5 hover:bg-brand-blue/10 px-4 py-3 rounded-xl border border-[#0052ff]/10 font-bold uppercase tracking-wider cursor-pointer shadow-sm transition-all duration-300 flex items-center justify-between group"
                  >
                    <span className="flex-1 pr-4 leading-relaxed">{srv.metricsText}</span>
                    <ArrowRight className="w-4 h-4 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all shrink-0" />
                  </button>
                  
                  <div className="flex flex-col sm:flex-row items-center gap-2 w-full">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      icon={BookOpen}
                      onClick={(e) => {
                        e.stopPropagation();
                        openDrawer('service', srv.id);
                      }}
                      className="w-full flex-1 text-xs font-semibold py-2.5 px-4 rounded-xl cursor-pointer"
                    >
                      Advanced Analytics
                    </Button>
                    <Link to="/contact" className="w-full flex-1" onClick={(e) => e.stopPropagation()}>
                      <Button 
                        variant="solid" 
                        size="sm" 
                        icon={ArrowRight} 
                        className="w-full text-xs font-semibold py-2.5 px-4 bg-brand-blue text-white rounded-xl hover:bg-brand-blue-hover cursor-pointer"
                      >
                        Customize brief
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Global Catalog Footer CTA with pulse animation hover */}
        <div className="flex justify-center">
          <Link to="/services">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button variant="glow" size="lg" className="shadow-lg shadow-[#0052ff]/10 cursor-pointer text-sm font-semibold px-8 py-4 bg-brand-blue rounded-full text-white">
                View Detailed Deliverables Catalog
              </Button>
            </motion.div>
          </Link>
        </div>
      </Container>
    </section>
  );
}
