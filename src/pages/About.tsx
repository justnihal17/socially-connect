import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { SectionHeader } from '../components/ui/SectionHeader';
import { PROCESS_STEPS } from '../data/agencyData';
import { Compass, Users, Sparkles } from 'lucide-react';
import { useInteractiveDrawer } from '../context/DrawerContext';

export default function About() {
  const { openDrawer } = useInteractiveDrawer();

  return (
    <div className="pt-28 pb-20 bg-brand-light text-brand-black min-h-screen relative overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute top-[10%] right-[-10%] w-96 h-96 bg-brand-blue/5 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-96 h-96 bg-brand-blue/4 blur-[130px] rounded-full pointer-events-none" />

      <Container className="relative z-10">
        <SectionHeader
          tagline="Our Vision"
          title="Digital connections driven by aesthetic conviction"
          description="We unify visual story curation with systematic, programmatic paid campaign distribution."
        />

        {/* Brand Philosophy Panel */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div className="flex flex-col gap-6">
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-brand-black">
              Cultivating engagement on modern platforms
            </h3>
            <p className="font-sans text-[#666666] text-sm sm:text-base leading-relaxed">
              We started with a single conviction: digital marketing agencies shouldn't just run ads or post templates. They must construct a holistic brand loop. 
            </p>
            <p className="font-sans text-[#666666] text-sm sm:text-base leading-relaxed">
              Our designs look premium because we pair strict typographical rules, custom spacing protocols, and dynamic reveal state triggers with custom, split-tested performance strategies.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card 
              className="p-8 bg-white border border-[#e5e7eb] hover:border-brand-blue hover:bg-brand-blue/[0.01] transition-all cursor-pointer"
              onClick={() => openDrawer('mission', '')}
            >
              <Compass className="w-8 h-8 text-brand-blue mb-4" />
              <h4 className="font-display font-bold text-lg text-brand-black mb-2">Our Mission</h4>
              <p className="font-sans text-xs text-brand-muted leading-relaxed">
                To transform ambient web attention into loyal client channels.
              </p>
            </Card>

            <Card 
              className="p-8 bg-white border border-[#e5e7eb] hover:border-brand-blue hover:bg-brand-blue/[0.01] transition-all cursor-pointer"
              onClick={() => openDrawer('culture', '')}
            >
              <Users className="w-8 h-8 text-brand-blue mb-4" />
              <h4 className="font-display font-bold text-lg text-brand-black mb-2">Our Culture</h4>
              <p className="font-sans text-xs text-brand-muted leading-relaxed">
                Hyper-focused, highly objective sprint planning with zero administrative fluff.
              </p>
            </Card>
          </div>
        </div>

        {/* Process Map */}
        <div className="mt-20">
          <SectionHeader
            tagline="Blueprint"
            title="Our structured digital pipeline"
            description="How we move from a blank slate to scaled distribution without friction."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, idx) => (
              <Card key={idx} className="p-8 bg-white border border-[#e5e7eb] hover:border-[#0052ff]/30 transition-all duration-300 relative group">
                <span className="font-mono font-black text-5xl text-brand-blue/10 absolute top-4 right-4 group-hover:text-brand-blue/25 transition-colors duration-300 pointer-events-none">
                  {step.step}
                </span>
                
                <h4 className="font-display font-bold text-lg text-brand-black mb-3 mt-4">
                  {step.name}
                </h4>
                
                <p className="font-sans text-xs sm:text-sm text-[#666666] leading-relaxed">
                  {step.text}
                </p>
              </Card>
            ))}
          </div>
        </div>

      </Container>
    </div>
  );
}
