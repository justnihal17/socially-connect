import { Container } from '../ui/Container';
import { Card } from '../ui/Card';
import { SectionHeader } from '../ui/SectionHeader';
import { Slider } from '../ui/Slider';
import { AGENCY_TESTIMONIALS, AgencyTestimonial } from '../../data/agencyData';
import { Quote, Star } from 'lucide-react';
import { motion } from 'motion/react';

export function TestimonialsSlider() {
  const renderCard = (testimonial: AgencyTestimonial) => (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', damping: 15 }}
      className="h-full"
    >
      <Card className="p-8 sm:p-10 flex flex-col justify-between h-full hover:border-[#ff6b00]/30 transition-all duration-300 bg-white border border-gray-100 rounded-[32px] shadow-sm relative">
        <div>
          <div className="flex items-center justify-between mb-6">
            <div className="flex gap-0.5">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current text-yellow-500 stroke-none animate-pulse" style={{ delay: `${i * 0.1}s` }} />
              ))}
            </div>
            
            <Quote className="w-8 h-8 text-brand-blue opacity-15" />
          </div>

          <p className="font-sans text-brand-black text-sm sm:text-base leading-relaxed italic mb-8 font-medium">
            "{testimonial.content}"
          </p>
        </div>

        <div className="flex items-center gap-4 mt-auto border-t border-gray-200/50 pt-6">
          <img
            src={testimonial.avatarUrl}
            alt={testimonial.name}
            className="w-12 h-12 rounded-full border border-gray-100 object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div>
            <h4 className="font-display font-extrabold text-sm text-brand-black">
              {testimonial.name}
            </h4>
            <span className="font-sans text-xs text-gray-500 block font-semibold mt-0.5">
              {testimonial.role} &bull; <strong className="text-brand-blue">{testimonial.company}</strong>
            </span>
          </div>
        </div>
      </Card>
    </motion.div>
  );

  return (
    <section className="py-[80px] md:py-[100px] lg:py-[130px] relative overflow-hidden bg-[#f8f9fa] border-y border-gray-100">
      
      {/* Mesh glowing decoration */}
      <motion.div 
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{
          repeat: Infinity,
          duration: 12,
          ease: "easeInOut"
        }}
        className="absolute top-[20%] left-[-10%] w-[450px] h-[450px] bg-brand-blue/5 blur-[130px] rounded-full pointer-events-none" 
      />

      <Container>
        <SectionHeader
          tagline="Client Feedback"
          title="Direct insights from brand operators"
          description="We let our conversion percentage numbers do the talking, but our clients' direct words echo our team's operational standard."
        />

        <div className="mt-8">
          <Slider
            items={AGENCY_TESTIMONIALS}
            renderItem={renderCard}
            autoplay={true}
            slidesPerView={1}
            spaceBetween={28}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          />
        </div>
      </Container>
    </section>
  );
}
