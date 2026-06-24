import { Hero } from '../components/sections/Hero';
import { TrustedClients } from '../components/sections/TrustedClients';
import { StatsCounter } from '../components/sections/StatsCounter';
import { AboutAgency } from '../components/sections/AboutAgency';
import { ServicesAdvanced } from '../components/services/ServiceAdvancedLayout';
import { WhyChooseUs } from '../components/sections/WhyChooseUs';
import { PortfolioShowcase } from '../components/sections/PortfolioShowcase';
import { ProcessTimeline } from '../components/sections/ProcessTimeline';
import { TeamSection } from '../components/sections/TeamSection';
import { TestimonialsSlider } from '../components/sections/TestimonialsSlider';
import { CaseStudiesPreview } from '../components/sections/CaseStudiesPreview';
import { BlogPreview } from '../components/sections/BlogPreview';
import { ContactCTA } from '../components/sections/ContactCTA';
import { Newsletter } from '../components/sections/Newsletter';

export default function Home() {
  return (
    <div className="relative overflow-hidden w-full flex flex-col">
      {/* 1. Hero Banner Section */}
      <Hero />

      {/* 2. Trusted Client Logo Strip */}
      <TrustedClients />

      {/* 3. High Impact Statistics Counter */}
      <StatsCounter />

      {/* 4. Detailed Agency narrative & pillars */}
      <AboutAgency />

      {/* 5. Custom Services offerings grid layout */}
      <ServicesAdvanced />

      {/* 6. Why Choose Us Competitive Highlights block */}
      <WhyChooseUs />

      {/* 7. Portfolio Showcase Case studies filter matrix */}
      <PortfolioShowcase />

      {/* 8. SOP Process Roadmap Timeline */}
      <ProcessTimeline />

      {/* 9. Specialized Team Section */}
      <TeamSection />

      {/* 10. Testimonials Slider */}
      <TestimonialsSlider />

      {/* 11. Case Studies Teardown Preview Dashboard */}
      <CaseStudiesPreview />

      {/* 12. Newsletter weekly growth guide teaser */}
      <BlogPreview />

      {/* 13. High conversion Contact CTA Board */}
      <ContactCTA />

      {/* 14. Global Newsletter signup module */}
      <Newsletter />
    </div>
  );
}
