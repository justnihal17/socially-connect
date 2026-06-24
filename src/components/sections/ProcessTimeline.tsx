import { motion } from 'motion/react';
import { Container } from '../ui/Container';
import { Card } from '../ui/Card';
import { SectionHeader } from '../ui/SectionHeader';
import { PROCESS_STEPS, ProcessStep } from '../../data/agencyData';
import { Compass, Sparkles, Sliders, LineChart, ChevronRight } from 'lucide-react';
import { useInteractiveDrawer } from '../../context/DrawerContext';

export function ProcessTimeline() {
  const { openDrawer } = useInteractiveDrawer();
  const stepIcons = [Compass, Sparkles, Sliders, LineChart];

  return (
    <section className="py-[80px] md:py-[100px] lg:py-[130px] bg-white border-y border-gray-100 relative overflow-hidden">
      <Container>
        <SectionHeader
          tagline="SOP Workflow"
          title="The SociallyConnect Execution Method"
          description="How we launch, scale, and optimize multi-channel brand layouts with surgical exactness."
        />

        {/* Connected Line Timeline */}
        <div className="relative mt-12 sm:mt-16">
          
          {/* Connector Line decoration with custom animated glowing particle flow */}
          <div className="absolute top-1/2 left-6 right-6 h-[1.5px] bg-gray-200 transform -translate-y-1/2 hidden lg:block z-0" />
          <motion.div 
            animate={{
              left: ["0%", "100%"],
              opacity: [0, 1, 0]
            }}
            transition={{
              repeat: Infinity,
              duration: 8,
              ease: "easeInOut"
            }}
            className="absolute top-1/2 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-[#ff6b00] to-transparent transform -translate-y-1/2 hidden lg:block z-0"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {PROCESS_STEPS.map((step: ProcessStep, idx: number) => {
              const Icon = stepIcons[idx] || Compass;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 35, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    type: 'spring', 
                    damping: 18, 
                    stiffness: 90, 
                    delay: idx * 0.12 
                  }}
                  viewport={{ once: true, margin: '-60px' }}
                >
                  <Card 
                    className="p-8 relative h-full flex flex-col justify-between hover:border-[#ff6b00]/30 hover:-translate-y-1.5 transition-all duration-300 group bg-[#f8f9fa] border border-gray-100/90 cursor-pointer rounded-[30px]"
                    onClick={() => openDrawer('process', step.step)}
                  >
                    <span className="font-display font-black text-6xl text-brand-blue/10 group-hover:text-[#ff6b00]/15 absolute top-5 right-5 transition-colors duration-300 select-none">
                      {step.step}
                    </span>

                    <div>
                      <div className="p-3.5 bg-brand-blue/10 text-brand-blue rounded-2xl border border-brand-blue/15 w-fit mb-6 group-hover:bg-[#ff6b00]/10 group-hover:text-[#ff6b00] group-hover:border-[#ff6b00]/15 transition-colors duration-300">
                        <Icon className="w-5.5 h-5.5 group-hover:rotate-12 transition-transform duration-300" />
                      </div>
                      
                      <h4 className="font-display font-bold text-lg text-brand-black mb-3 group-hover:text-brand-blue transition-colors duration-300">
                        {step.name}
                      </h4>
                      
                      <p className="font-sans text-xs sm:text-[13px] text-gray-500 leading-relaxed mb-6 font-semibold">
                        {step.text}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-brand-blue font-bold group-hover:text-[#ff6b00] transition-colors mt-auto">
                      <span>Inspect SOP Checklist</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
                    </div>

                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
