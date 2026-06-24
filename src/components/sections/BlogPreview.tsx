import { motion } from 'motion/react';
import { Container } from '../ui/Container';
import { Card } from '../ui/Card';
import { SectionHeader } from '../ui/SectionHeader';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';

export interface BlogPost {
  id: string;
  title: string;
  desc: string;
  date: string;
  writer: string;
  tag: string;
}

export function BlogPreview() {
  const posts: BlogPost[] = [
    {
      id: '1',
      title: 'How we hack vertical video curation to bypass community feed blindness',
      desc: 'An objective analysis exploring sound hooks, direct title safety borders, and localized text scripts governing algorithmic triggers.',
      date: 'June 08, 2026',
      writer: 'Nihal Sharma',
      tag: 'ORGANIC GROWTH',
    },
    {
      id: '2',
      title: 'Do CSS layout speeds govern Google performance campaign ad ranks?',
      desc: 'Analyzing the direct impact of layout paints, compressed image bundles, and JS weights on your CPC cost efficiency metrics in 2026.',
      date: 'May 24, 2026',
      writer: 'Sneha Patil',
      tag: 'WEB INFRASTRUCTURE',
    },
    {
      id: '3',
      title: 'Configuring custom checkouts for direct product conversions',
      desc: 'Why removing standard forms, implementing instant checkouts, and scaling direct buy features improves brand checkout counts by over 40%.',
      date: 'April 19, 2026',
      writer: 'Rohan Deshmukh',
      tag: 'CRO FUNNELS',
    }
  ];

  return (
    <section className="py-[80px] md:py-[100px] lg:py-[130px] bg-[#f8f9fa] border-y border-gray-100 relative overflow-hidden">
      
      {/* Decorative premium blurs */}
      <motion.div 
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.3, 0.45, 0.3]
        }}
        transition={{
          repeat: Infinity,
          duration: 13,
          ease: "easeInOut"
        }}
        className="absolute bottom-[10%] left-[-10%] w-[380px] h-[380px] bg-brand-blue/5 blur-[120px] rounded-full pointer-events-none" 
      />

      <Container>
        <SectionHeader
          tagline="Digital Intelligence"
          title="The 5-minute actionable brand teardowns"
          description="We do not write generic blog lists. We compile objective, code-centric, and visual-first performance teardowns."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {posts.map((post: BlogPost, idx: number) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                type: 'spring', 
                damping: 20, 
                stiffness: 95, 
                delay: idx * 0.12 
              }}
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{ y: -6 }}
              className="h-full"
            >
              <Card className="p-7 sm:p-8 flex flex-col justify-between h-full hover:border-[#ff6b00]/30 transition-all duration-300 group bg-white border border-gray-100/90 rounded-[30px] shadow-sm relative">
                <div>
                  
                  {/* Category tag */}
                  <span className="font-mono text-[9px] text-[#ff6b00] font-black tracking-wider block mb-4 uppercase">
                    {post.tag}
                  </span>

                  <h3 className="font-display font-bold text-lg text-brand-black mb-3 group-hover:text-brand-blue transition-colors duration-300 leading-snug">
                    {post.title}
                  </h3>

                  <p className="font-sans text-gray-500 text-xs sm:text-[13px] leading-relaxed mb-6 font-semibold">
                    {post.desc}
                  </p>

                </div>

                {/* Writer details footer */}
                <div className="border-t border-gray-200/50 pt-5 mt-auto flex items-center justify-between font-mono text-[10px] text-gray-400 font-bold">
                  <div className="flex items-center gap-1.5 hover:text-brand-blue transition-colors cursor-default">
                    <Calendar className="w-3.5 h-3.5 text-brand-blue" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5 hover:text-[#ff6b00] transition-colors cursor-default">
                    <User className="w-3.5 h-3.5 text-brand-blue" />
                    <span>By {post.writer}</span>
                  </div>
                </div>

              </Card>
            </motion.div>
          ))}
        </div>

        {/* Action button */}
        <div className="flex justify-center">
          <Link to="/contact">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button variant="solid" size="md" icon={ArrowRight} className="rounded-full px-6 py-3.5 bg-[#ff6b00] hover:bg-[#e05a00] text-xs font-bold text-white cursor-pointer shadow-md shadow-[#ff6b00]/20">
                Claim Your Free Performance Teardown
              </Button>
            </motion.div>
          </Link>
        </div>

      </Container>
    </section>
  );
}
