import { Container } from '../ui/Container';
import { Sparkles, TrendingUp, Cpu, Flame, Target, Star } from 'lucide-react';
import { motion } from 'motion/react';

export interface ClientPartner {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  text: string;
}

export function TrustedClients() {
  const clients: ClientPartner[] = [
    { name: 'BharatPay Pro', icon: Flame, text: 'FINTECH' },
    { name: 'AURA LUXURY', icon: Star, text: 'LIFESTYLE' },
    { name: 'METRO RETAIL', icon: Target, text: 'E-COMMERCE' },
    { name: 'ELIXIR GLOW', icon: Sparkles, text: 'COSMETICS' },
    { name: 'VELO TECH', icon: Cpu, text: 'SaaS LOGISTICS' },
  ];

  return (
    <section className="py-14 bg-white border-y border-gray-100 relative z-10 overflow-hidden">
      <Container>
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="font-mono text-[9px] uppercase tracking-widest text-gray-400 mb-8 text-center font-bold"
        >
          Collaborating with fast-scaling consumer giants & VC-backed startups
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center">
          {clients.map((client: ClientPartner, idx: number) => {
            const Icon = client.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  type: 'spring', 
                  damping: 18, 
                  stiffness: 100, 
                  delay: idx * 0.08 
                }}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2.5 group cursor-pointer transition-all duration-300"
              >
                <div className="p-2.5 rounded-xl bg-[#f8f9fa] border border-gray-100 text-gray-400 group-hover:text-brand-blue group-hover:border-brand-blue/35 group-hover:bg-brand-blue/5 transition-all duration-300 shadow-sm">
                  <Icon className="w-4.5 h-4.5 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="flex flex-col">
                  <span className="font-display font-extrabold text-xs sm:text-sm text-gray-400 group-hover:text-brand-black transition-colors duration-300 uppercase tracking-tight">
                    {client.name}
                  </span>
                  <span className="font-mono text-[8px] text-gray-400/80 tracking-wider font-bold">
                    {client.text}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
