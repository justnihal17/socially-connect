import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Container } from '../ui/Container';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Mail, ArrowRight, Sparkles, Star } from 'lucide-react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubscribed(true);
    setTimeout(() => {
      setIsSubscribed(false);
      setEmail('');
    }, 4000);
  };

  return (
    <section className="py-[80px] md:py-[100px] lg:py-[130px] bg-white border-y border-gray-100 relative overflow-hidden">
      
      {/* Decorative Blur bubbles */}
      <motion.div 
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.3, 0.45, 0.3]
        }}
        transition={{
          repeat: Infinity,
          duration: 11,
          ease: "easeInOut"
        }}
        className="absolute top-[20%] left-[-10%] w-[380px] h-[380px] bg-brand-blue/5 blur-[120px] rounded-full pointer-events-none" 
      />

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', damping: 22, stiffness: 90 }}
          viewport={{ once: true, margin: '-60px' }}
        >
          <Card className="p-8 sm:p-14 relative overflow-hidden bg-[#f8f9fa] flex flex-col items-center text-center border border-gray-150/50 shadow-sm rounded-[40px]">
            
            <div className="p-4 bg-white hover:bg-brand-blue/5 border border-gray-200/60 transition-colors text-brand-blue rounded-2xl w-fit mb-6 shadow-sm">
              <Mail className="w-6 h-6 text-[#ff6b00] animate-pulse" />
            </div>

            <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-black tracking-tight max-w-xl mb-4 leading-tight">
              Undergo continuous performance transformation
            </h2>

            <p className="font-sans text-gray-500 text-sm sm:text-base leading-relaxed max-w-lg mb-8 font-semibold">
              Join 4,200+ marketing directors, brand designers, and digital builders claiming our signature 5-minute growth teardowns. Delivered every Thursday.
            </p>

            <AnimatePresence mode="wait">
              {isSubscribed ? (
                <motion.div
                  key="subscribed"
                  initial={{ scale: 0.9, opacity: 0, y: 10 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.9, opacity: 0, y: -10 }}
                  transition={{ type: 'spring', damping: 15 }}
                  className="px-6 py-4 rounded-2xl bg-brand-blue/10 text-brand-blue border border-brand-blue/20 flex items-center gap-2 shadow-sm"
                >
                  <Sparkles className="w-4.5 h-4.5 text-brand-blue animate-pulse" />
                  <span className="font-sans text-sm font-bold">Teardown bridge synchronization active! Check your inbox soon.</span>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubscribe} 
                  className="flex flex-col sm:flex-row gap-3 w-full max-w-md pt-2"
                >
                  <div className="relative flex-grow">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter work email address"
                      className="w-full bg-white border border-gray-200/80 hover:border-[#1d4fff]/40 focus:border-[#1d4fff] rounded-full py-3.5 pl-12 pr-4 text-sm text-brand-black focus:outline-none transition-colors duration-300 shadow-sm font-semibold"
                    />
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button type="submit" variant="solid" icon={ArrowRight} className="cursor-pointer select-none py-3.5 px-6 rounded-full bg-brand-blue text-white hover:bg-brand-blue-hover text-sm font-bold">
                      Subscribe
                    </Button>
                  </motion.div>
                </motion.form>
              )}
            </AnimatePresence>

            <div className="flex items-center gap-1.5 mt-6 font-mono text-[10px] text-gray-400 font-bold">
              <Star className="w-3.5 h-3.5 fill-current text-yellow-500 stroke-none animate-pulse" />
              <span>Zero ad promotions. Opt-out at any single instant.</span>
            </div>

          </Card>
        </motion.div>
      </Container>
    </section>
  );
}
