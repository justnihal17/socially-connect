import { motion } from 'motion/react';
import { Container } from '../ui/Container';
import { Card } from '../ui/Card';
import { SectionHeader } from '../ui/SectionHeader';
import { ArrowUpRight, TrendingUp, Sparkles, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';

export interface CaseHighlight {
  brand: string;
  milestone: string;
  increase: string;
  metric: string;
  details: string;
}

export function CaseStudiesPreview() {
  const highlights: CaseHighlight[] = [
    {
      brand: 'UrbanLuxe properties',
      milestone: '₹2.8Cr In Sales Pipeline Value',
      increase: '+240%',
      metric: 'HNI inbound inquiries lead boost',
      details: 'Restructured high-intent local geometric Google Search campaigns paired with luxury-grade landing setups.',
    },
    {
      brand: 'BharatPay Merchants',
      milestone: '15M+ Video View Impressions',
      increase: '3.1x',
      metric: 'Organic client onboarding velocity',
      details: 'Produced 48 vertical short videos implementing high-level audio triggers and colloquial merchant pain-point scripts.',
    }
  ];

  return (
    <section className="py-[80px] md:py-[100px] lg:py-[130px] bg-white border-y border-gray-100 relative overflow-hidden">
      
      {/* Decorative smooth glowing backdrops */}
      <motion.div 
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{
          repeat: Infinity,
          duration: 13,
          ease: "easeInOut"
        }}
        className="absolute top-[30%] right-[-10%] w-[380px] h-[380px] bg-[#1d4fff]/4 blur-[120px] rounded-full pointer-events-none" 
      />

      <Container>
        <SectionHeader
          tagline="ROI Ledger"
          title="Conversion Amplifications Under Management"
          description="A direct dashboard of selected client pipeline scales driven by continuous multivariate split-testing."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {highlights.map((item: CaseHighlight, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx === 0 ? -40 : 40, scale: 0.98 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ type: 'spring', damping: 20, stiffness: 80, delay: idx * 0.1 }}
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <Card className="p-8 sm:p-10 relative overflow-hidden bg-[#f8f9fa] border border-gray-100 pb-11 rounded-[32px] hover:border-brand-blue/35 transition-all duration-300 shadow-sm">
                <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-brand-blue uppercase tracking-widest border-l border-b border-gray-250/20 bg-brand-blue/10 rounded-bl-2xl font-bold flex items-center gap-1.5 shadow-sm">
                  <Sparkles className="w-3 h-3 text-brand-blue animate-pulse" />
                  Active Growth Stream
                </div>

                <div className="mb-8 mt-4 sm:mt-1">
                  <span className="font-mono text-[9px] text-gray-400 tracking-wider block mb-1.5 uppercase font-bold">Client Profile</span>
                  <h3 className="font-display font-extrabold text-2xl text-brand-black group-hover:text-brand-blue transition-colors duration-300">
                    {item.brand}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-6 p-6 bg-white border border-gray-200/50 rounded-2xl mb-7 shadow-sm">
                  <div>
                    <span className="font-mono text-[9px] text-gray-400 uppercase block font-bold">Value Target</span>
                    <strong className="font-display text-brand-black text-sm sm:text-base font-bold block mt-1">{item.milestone}</strong>
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-gray-400 uppercase block font-bold flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5 text-brand-blue animate-pulse" />
                      Scale Magnitude
                    </span>
                    <strong className="font-display text-brand-blue text-2xl font-black block mt-1">{item.increase}</strong>
                  </div>
                </div>

                <ul className="flex flex-col gap-4 mb-2">
                  <li className="flex items-start gap-2.5 font-sans text-xs sm:text-sm text-brand-black">
                    <CheckCircle className="w-4.5 h-4.5 text-brand-blue mt-0.5 flex-shrink-0" />
                    <span className="font-medium text-gray-700"><strong>Metric:</strong> {item.metric}</span>
                  </li>
                  <li className="flex items-start gap-2.5 font-sans text-xs sm:text-sm text-gray-500">
                    <span className="w-2 h-2 rounded-full bg-[#ff6b00] mt-2 flex-shrink-0" />
                    <span className="font-semibold text-gray-650">{item.details}</span>
                  </li>
                </ul>

              </Card>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center">
          <Link to="/work">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button variant="outline" size="md" icon={ArrowUpRight} className="rounded-full px-6 py-3 border-gray-300 text-xs font-bold font-mono tracking-wider text-brand-black cursor-pointer hover:bg-gray-100">
                Analyze All Dynamic Strategies
              </Button>
            </motion.div>
          </Link>
        </div>

      </Container>
    </section>
  );
}
