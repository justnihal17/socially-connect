import { Link } from 'react-router-dom';
import { Container } from '../ui/Container';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { CheckCircle, Sparkles, MessageSquare, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export function ContactCTA() {
  const gains = [
    'Comprehensive channel audit report booklet',
    'Custom split-test projection sheets',
    'Dedicated advisory slack briefing call slot',
    'Attribution analytics setups mapping'
  ];

  return (
    <section className="py-[80px] md:py-[100px] lg:py-[130px] relative overflow-hidden bg-[#f8f9fa] border-y border-gray-100">
      
      {/* Glow Backdrops with custom slow animations */}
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
        className="absolute top-[-10%] right-[-10%] w-[420px] h-[420px] bg-brand-blue/4 blur-[130px] rounded-full pointer-events-none" 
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
          delay: 1.5
        }}
        className="absolute bottom-[-10%] left-[-10%] w-[420px] h-[420px] bg-[#ff6b00]/3 blur-[130px] rounded-full pointer-events-none" 
      />

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', damping: 24, stiffness: 85 }}
          viewport={{ once: true, margin: '-60px' }}
        >
          <Card className="p-8 sm:p-14 relative overflow-hidden bg-white border border-gray-100 shadow-2xl rounded-[40px]">
            {/* Spotlight gradient effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#1d4fff]/2 to-transparent pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
              
              {/* Context Left Panel */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-brand-blue/10 border border-[#0052ff]/15 text-brand-blue rounded-xl font-mono text-[10px] sm:text-xs w-fit uppercase font-black shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-brand-blue animate-pulse" />
                  Active Strategic Briefings
                </span>
                
                <h2 className="font-display font-black text-3xl sm:text-5xl text-brand-black tracking-tight max-w-xl leading-tight">
                  Initiate your brand digital scale-up today
                </h2>
                
                <p className="font-sans text-gray-600 text-sm sm:text-base leading-relaxed max-w-lg font-medium">
                  Submit raw channel analytics. Our growth directors will audit your files, compile competitive benchmarks, and outline persistent opportunities completely free of charge.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                  {gains.map((gain: string, i: number) => (
                    <motion.div 
                      key={i} 
                      className="flex items-center gap-2.5 font-sans text-xs sm:text-sm text-brand-black font-semibold"
                      whileHover={{ x: 3 }}
                      transition={{ duration: 0.2 }}
                    >
                      <CheckCircle className="w-4.5 h-4.5 text-brand-blue flex-shrink-0" />
                      <span className="text-gray-700">{gain}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* CTAs Right Panel */}
              <div className="lg:col-span-5 flex flex-col gap-4.5 p-8 bg-[#f8f9fa] border border-gray-250/50 rounded-[30px] shadow-sm">
                <h4 className="font-display font-extrabold text-base sm:text-lg text-brand-black text-center mb-1 leading-tight">
                  Establish direct connectivity
                </h4>
                <p className="font-sans text-xs text-gray-500 font-semibold text-center leading-relaxed mb-4">
                  We review applications and respond within 24 working hours.
                </p>

                <Link to="/contact" className="w-full">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button variant="solid" size="lg" icon={MessageSquare} className="w-full shadow-lg shadow-[#0052ff]/15 bg-brand-blue text-white rounded-xl py-3.5 hover:bg-brand-blue-hover cursor-pointer font-bold text-sm">
                      Submit Conversion Questionnaire
                    </Button>
                  </motion.div>
                </Link>
                
                <Link to="/services" className="w-full">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button variant="outline" className="w-full gap-2 text-xs font-bold font-mono tracking-wider text-brand-black cursor-pointer border-gray-300 py-3 rounded-xl hover:bg-gray-150">
                      Review Deliverables Catalog
                    </Button>
                  </motion.div>
                </Link>
              </div>

            </div>
          </Card>
        </motion.div>
      </Container>
    </section>
  );
}
