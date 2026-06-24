import { motion } from 'motion/react';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Card } from '../ui/Card';
import { Compass, Users, Sparkles, Target } from 'lucide-react';
import { useInteractiveDrawer } from '../../context/DrawerContext';

export function AboutAgency() {
  const { openDrawer } = useInteractiveDrawer();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', damping: 18, stiffness: 90 } },
  };

  return (
    <section className="py-[80px] md:py-[100px] lg:py-[130px] bg-white relative overflow-hidden">
      {/* Decorative smooth glowing backdrops */}
      <motion.div 
        animate={{
          x: [0, -30, 0],
          y: [0, 40, 0]
        }}
        transition={{
          repeat: Infinity,
          duration: 12,
          ease: "easeInOut"
        }}
        className="absolute top-1/2 right-0 w-96 h-96 bg-[#1d4fff]/4 blur-[130px] rounded-full pointer-events-none" 
      />

      <Container>
        <SectionHeader
          tagline="Vision & Curation"
          title="Digital connections driven by editorial aestheticism"
          description="We do not just purchase generic performance ads. We craft persistent organic systems, high-concept branding playbooks, and high conversion landing experiences."
          align="left"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Detailed Narrative */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-black tracking-tight leading-snug">
              Scaling premium organic engagement & ROAS dynamically in India & APAC.
            </h3>
            
            <p className="font-sans text-gray-600 text-sm sm:text-base leading-relaxed font-medium">
              We operate at the busy intersection of programmatic analytics and luxury typography. We believe design standards are the final bottleneck governing campaign conversion volumes. 
            </p>
            
            <p className="font-sans text-gray-600 text-sm sm:text-base leading-relaxed font-medium">
              By managing vertical video sets, script guidelines, optimized checkouts, and exact search matching structures, our clients see durable metric improvements without overspending.
            </p>
          </div>

          {/* Quick Pillar Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div 
              variants={cardVariants}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', damping: 12 }}
            >
              <Card 
                className="p-8 h-full flex flex-col justify-between bg-[#f8f9fa] border border-gray-100/80 hover:border-brand-blue hover:bg-brand-blue/[0.01] transition-all cursor-pointer rounded-3xl min-h-[220px]"
                onClick={() => openDrawer('mission', '')}
              >
                <div>
                  <div className="p-3 bg-brand-blue/10 text-brand-blue rounded-2xl w-fit mb-6 border border-brand-blue/10">
                    <Compass className="w-6 h-6 animate-spin" style={{ animationDuration: '10s' }} />
                  </div>
                  <h4 className="font-display font-bold text-lg text-brand-black mb-2 flex items-center gap-1.5 transition-colors duration-200 group-hover:text-brand-blue">
                    Our Mission
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-medium">
                    Transforming short-lived internet impressions into hyper-loyal customer nodes.
                  </p>
                </div>
              </Card>
            </motion.div>

            <motion.div 
              variants={cardVariants}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', damping: 12 }}
            >
              <Card 
                className="p-8 h-full flex flex-col justify-between bg-[#f8f9fa] border border-gray-100/80 hover:border-brand-blue hover:bg-brand-blue/[0.01] transition-all cursor-pointer rounded-3xl min-h-[220px]"
                onClick={() => openDrawer('culture', '')}
              >
                <div>
                  <div className="p-3 bg-brand-blue/10 text-brand-blue rounded-2xl w-fit mb-6 border border-brand-blue/10">
                    <Users className="w-6 h-6 text-brand-blue" />
                  </div>
                  <h4 className="font-display font-bold text-lg text-[#111111] mb-2 transition-colors duration-200 group-hover:text-brand-blue">Dynamic Culture</h4>
                  <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-medium">
                    Iterative weekly campaign reviews, precise analytics tables, and direct Slack integrations.
                  </p>
                </div>
              </Card>
            </motion.div>
          </div>

        </motion.div>
      </Container>
    </section>
  );
}
