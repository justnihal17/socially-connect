import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Container } from '../ui/Container';
import { Card } from '../ui/Card';
import { AGENCY_METRICS, AgencyMetric } from '../../data/agencyData';
import { ArrowUpRight } from 'lucide-react';
import { useInteractiveDrawer } from '../../context/DrawerContext';

interface CountUpProps {
  value: string;
}

function CountUp({ value }: CountUpProps) {
  const [count, setCount] = useState<string | number>(0);
  const numericStr = value.replace(/[^0-9.]/g, '');
  const numericVal = parseFloat(numericStr) || 0;
  const prefix = value.match(/^[^0-9]*/)?.[0] || '';
  const suffix = value.match(/[0-9.]+(.*)$/)?.[1] || '';
  const hasDecimals = value.includes('.');
  
  const elementRef = useRef<HTMLSpanElement>(null);
  const isIntersecting = useInView(elementRef, { once: true, amount: 0.2 });
  
  useEffect(() => {
    if (!isIntersecting) return;

    let startTimestamp: number | null = null;
    const duration = 1800; // 1.8 seconds fluid animation
    
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Decelerating progress function
      const easeOutQuad = (t: number) => t * (2 - t);
      const easedProgress = easeOutQuad(progress);
      const currentVal = easedProgress * numericVal;
      
      if (hasDecimals) {
        setCount(parseFloat(currentVal.toFixed(1)));
      } else {
        setCount(Math.floor(currentVal));
      }
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(numericVal);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [isIntersecting, numericVal, hasDecimals]);
  
  return (
    <span ref={elementRef} className="tabular-nums">
      {prefix}{count}{suffix}
    </span>
  );
}

export function StatsCounter() {
  const { openDrawer } = useInteractiveDrawer();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: 'spring', stiffness: 90, damping: 16 } 
    },
  };

  return (
    <section className="py-24 relative overflow-hidden bg-brand-light border-y border-gray-100">
      
      {/* Mesh glowing backdrops with slight animation cycles */}
      <motion.div 
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.45, 0.3],
        }}
        transition={{
          repeat: Infinity,
          duration: 12,
          ease: "easeInOut"
        }}
        className="absolute top-[20%] left-[-10%] w-[420px] h-[420px] bg-[#1d4fff]/4 blur-[130px] rounded-full pointer-events-none" 
      />

      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {AGENCY_METRICS.map((metric: AgencyMetric, index: number) => (
              <motion.div key={index} variants={itemVariants}>
                <Card 
                  onClick={() => {
                    const keys = ['brands', 'views', 'spend', 'growth'];
                    openDrawer('metric', keys[index] || 'growth');
                  }}
                  className="p-8 relative group flex flex-col justify-between min-h-[190px] bg-white border border-gray-100/80 hover:border-[#ff6b00]/30 hover:shadow-xl hover:shadow-gray-100/50 transition-all duration-300 rounded-3xl cursor-pointer"
                >
                  
                  {/* Absolute interactive indicator arrow */}
                  <ArrowUpRight className="absolute top-5 right-5 w-4 h-4 text-gray-400 group-hover:text-[#ff6b00] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300" />

                  <div>
                    <span className="font-mono text-[9px] text-[#ff6b00] uppercase tracking-widest block mb-2 font-black">
                      Performance Index
                    </span>
                    <h3 className="font-display text-5xl sm:text-6xl text-brand-black group-hover:text-[#1d4fff] transition-colors duration-300 font-extrabold tracking-tight leading-none mb-4">
                      <CountUp value={metric.value} />
                    </h3>
                  </div>

                  <div>
                    <h4 className="font-display font-bold text-sm text-brand-black mb-1.5 leading-snug">
                      {metric.label}
                    </h4>
                    <p className="font-sans text-xs text-gray-500 leading-relaxed font-medium">
                      {metric.subtext}
                    </p>
                  </div>

                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
