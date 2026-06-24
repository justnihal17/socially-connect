import { motion } from 'motion/react';
import { Container } from '../ui/Container';
import { Card } from '../ui/Card';
import { SectionHeader } from '../ui/SectionHeader';
import { Linkedin, Sparkles, Award } from 'lucide-react';
import { useInteractiveDrawer } from '../../context/DrawerContext';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
}

export function TeamSection() {
  const { openDrawer } = useInteractiveDrawer();

  const team: TeamMember[] = [
    {
      id: 'nihal-sharma',
      name: 'Nihal Sharma',
      role: 'Chief Executive & Growth Strategist',
      bio: 'Ex-Performance Consultant. Engineered conversion funnels worth ₹10Cr+ across consumer landscapes.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
    },
    {
      id: 'rohan-deshmukh',
      name: 'Rohan Deshmukh',
      role: 'Director of Curation & Vertical Reel Media',
      bio: 'Viral video design expert. Spearheaded reels campaigns receiving over 50M organic views.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
    },
    {
      id: 'sneha-patil',
      name: 'Sneha Patil',
      role: 'Principal Brand Architect & UI Systems',
      bio: 'Bespoke branding designer. Handcrafted distinct visual style manuals for over 25 major startups.',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop',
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
          duration: 15,
          ease: "easeInOut"
        }}
        className="absolute top-1/2 left-[-10%] w-[380px] h-[380px] bg-[#1d4fff]/3 blur-[120px] rounded-full pointer-events-none" 
      />

      <Container>
        <SectionHeader
          tagline="Tactical Specialists"
          title="The minds driving visual authority"
          description="We operate with senior architects directly handling your campaigns. Zero administrative middle layers."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((mbr: TeamMember, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                type: 'spring', 
                damping: 20, 
                stiffness: 100, 
                delay: idx * 0.12 
              }}
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{ y: -6 }}
            >
              <Card 
                className="p-0 group flex flex-col justify-between h-full overflow-hidden bg-[#f8f9fa] border border-gray-100/95 cursor-pointer hover:border-brand-blue/35 transition-all duration-300 rounded-[32px] relative"
                onClick={() => openDrawer('team', mbr.id)}
              >
                <div>
                  
                  {/* Avatar Area with Grayscale -> Color smooth transition */}
                  <div className="relative h-72 overflow-hidden bg-gray-100 border-b border-gray-200/50 rounded-t-[32px]">
                    <img
                      src={mbr.avatar}
                      alt={mbr.name}
                      className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:scale-105 duration-700 transition-all scale-102"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                    
                    {/* Floating Brand Highlight Badge */}
                    <div className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur-md rounded-xl border border-gray-100/85">
                      <Sparkles className="w-4.5 h-4.5 text-brand-blue animate-spin" style={{ animationDuration: '8s' }} />
                    </div>
                  </div>

                  <div className="p-7 sm:p-8">
                    <span className="font-mono text-[9px] text-brand-blue tracking-widest uppercase block mb-2 font-black">
                      {mbr.role}
                    </span>
                    <h3 className="font-display font-extrabold text-xl text-brand-black mb-3 group-hover:text-brand-blue transition-colors duration-300">
                      {mbr.name}
                    </h3>
                    <p className="font-sans text-xs sm:text-[13px] text-gray-500 leading-relaxed font-semibold">
                      {mbr.bio}
                    </p>
                  </div>

                </div>

                {/* Social Button Footer */}
                <div 
                  className="p-7 sm:p-8 pt-0 border-t border-gray-200/50 mt-auto flex items-center justify-between"
                  onClick={(e) => e.stopPropagation()} // Prevent bubble up when triggering social icon
                >
                  <span 
                    onClick={() => openDrawer('team', mbr.id)} 
                    className="font-mono text-[9px] text-[#ff6b00] uppercase hover:underline cursor-pointer font-black flex items-center gap-1.5"
                  >
                    <Award className="w-4 h-4 text-[#ff6b00]" />
                    <span>Inspect Professional Bio</span>
                  </span>
                  
                  <motion.a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.12, rotate: 15 }}
                    className="p-2.5 border border-gray-200/80 hover:border-brand-blue rounded-xl text-gray-500 hover:text-brand-blue transition-all duration-300 bg-white"
                  >
                    <Linkedin className="w-4 h-4" />
                  </motion.a>
                </div>

              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
