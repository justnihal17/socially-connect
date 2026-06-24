import React, { useState } from 'react';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';
import { JOB_OPENINGS, JobOpening } from '../data/careersData';
import { Briefcase, Send, MapPin, Users, Flame, Sparkles, Check } from 'lucide-react';

export default function Careers() {
  const [selectedDept, setSelectedDept] = useState<string>("All");
  const [activeJobId, setActiveJobId] = useState<string | null>(null);

  // Application form states
  const [applyJobId, setApplyJobId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    portfolio: "",
    experience: "Junior (1-2 years)",
    msg: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Filter Jobs list
  const filteredJobs = selectedDept === "All"
    ? JOB_OPENINGS
    : JOB_OPENINGS.filter(j => j.department === selectedDept);

  const departments = ["All", "Tech & Dev", "Growth & Performance", "Creative & Design"];

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        portfolio: "",
        experience: "Junior (1-2 years)",
        msg: ""
      });
      setApplyJobId(null);
    }, 4000);
  };

  return (
    <div className="relative overflow-hidden bg-brand-black text-white min-h-screen pt-24 pb-16">
      
      {/* Visual gradients */}
      <div className="absolute top-[10%] right-[-10%] w-96 h-96 bg-brand-indigo/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[450px] h-[450px] bg-brand-purple/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-grid-white opacity-5 pointer-events-none" />

      <Container className="relative z-10">
        <SectionHeader
          tagline="Join Our Node"
          title="Do the best operational work of your life"
          description="We do not match standard agency hours. We replace corporate filler briefs with hyper-focused sprints designed for elite conversions."
        />

        {/* Culture highlights panel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16" id="careers-culture-panel">
          <Card className="p-8">
            <div className="p-3 bg-brand-indigo/10 text-brand-indigo border border-brand-indigo/15 rounded-xl w-fit mb-6">
              <Flame className="w-5 h-5 text-brand-indigo" />
            </div>
            <h4 className="font-display font-bold text-lg text-white mb-2">High Agency Density</h4>
            <p className="font-sans text-brand-muted text-xs sm:text-sm leading-relaxed">
              We operate in small, highly communicative teams. No complex corporate layers or slow progress pipelines.
            </p>
          </Card>

          <Card className="p-8">
            <div className="p-3 bg-brand-indigo/10 text-brand-indigo border border-brand-indigo/15 rounded-xl w-fit mb-6">
              <Sparkles className="w-5 h-5 text-brand-indigo animate-pulse" />
            </div>
            <h4 className="font-display font-bold text-lg text-white mb-2">Bespoke Visual Focus</h4>
            <p className="font-sans text-brand-muted text-xs sm:text-sm leading-relaxed">
              We pair precise mathematical results with clean typography to deliver high-quality, professional results.
            </p>
          </Card>

          <Card className="p-8">
            <div className="p-3 bg-brand-indigo/10 text-brand-indigo border border-brand-indigo/15 rounded-xl w-fit mb-6">
              <Users className="w-5 h-5 text-brand-indigo" />
            </div>
            <h4 className="font-display font-bold text-lg text-white mb-2">Compounded Perks</h4>
            <p className="font-sans text-brand-muted text-xs sm:text-sm leading-relaxed">
              Standard competitive wages, direct performance gains dividends, premium hardware provisions, and remote/hybrid comfort setups.
            </p>
          </Card>
        </div>

        {/* Department Filters tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10" id="careers-dept-filters">
          {departments.map((dept) => {
            const isActive = selectedDept === dept;
            return (
              <span key={dept}>
                <Button
                  variant={isActive ? "solid" : "outline"}
                  size="sm"
                  onClick={() => { setSelectedDept(dept); setActiveJobId(null); }}
                  className="text-xs font-semibold"
                >
                  {dept}
                </Button>
              </span>
            );
          })}
        </div>

        {/* Job Listings stack */}
        <div className="flex flex-col gap-6 max-w-4xl mx-auto mb-16" id="careers-job-list-hub">
          {filteredJobs.map((job) => {
            const isExpanded = activeJobId === job.id;
            return (
              <div 
                key={job.id} 
                className="border border-glass hover:border-brand-indigo/40 bg-brand-slate/40 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <div 
                  onClick={() => setActiveJobId(isExpanded ? null : job.id)}
                  className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer select-none"
                >
                  <div className="flex flex-col gap-1.5">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-brand-indigo font-bold">
                      {job.department} &bull; {job.commitment}
                    </span>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                      {job.title}
                    </h3>
                    <div className="flex items-center gap-1.5 font-mono text-[9px] text-brand-muted mt-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{job.location}</span>
                    </div>
                  </div>

                  <Button variant="outline" size="sm" className="font-semibold text-xs transition-colors shrink-0">
                    {isExpanded ? "Hide Details" : "Inspect Opening"}
                  </Button>
                </div>

                {isExpanded && (
                  <div className="p-6 sm:p-8 pt-0 border-t border-glass/40 flex flex-col gap-6">
                    <div>
                      <h4 className="font-display font-bold text-sm text-white mb-2">Scope Summary:</h4>
                      <p className="font-sans text-xs sm:text-sm text-brand-muted leading-relaxed">
                        {job.summary}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-display font-bold text-sm text-white mb-3">Key Responsibilities:</h4>
                        <ul className="flex flex-col gap-2 pl-4 list-disc text-xs sm:text-sm text-brand-muted leading-relaxed">
                          {job.responsibilities.map((resp, i) => (
                            <li key={i}>{resp}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-display font-bold text-sm text-white mb-3">Requirements Profile:</h4>
                        <ul className="flex flex-col gap-2 pl-4 list-disc text-xs sm:text-sm text-brand-muted leading-relaxed">
                          {job.requirements.map((req, i) => (
                            <li key={i}>{req}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="border-t border-glass/30 pt-6 flex items-center justify-between gap-4 mt-2">
                      <span className="font-mono text-[10px] text-brand-muted uppercase">Experience required: {job.experienceRequired}</span>
                      <Button variant="solid" size="sm" className="font-semibold text-xs" onClick={() => { setApplyJobId(job.id); setIsSubmitted(false); }}>
                        Initiate Application
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Application submission Modal Drawer overlay */}
        {applyJobId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/80 backdrop-blur-md" id="candidate-apply-drawer">
            <Card className="w-full max-w-lg p-8 relative bg-brand-slate border-brand-indigo/35">
              
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-2">Apply for Role</h3>
              <p className="font-sans text-brand-muted text-xs leading-relaxed mb-6">
                Fill in the candidate coordinates. We review portfolios actively and reach out for screening calls within 48 hours.
              </p>

              {isSubmitted ? (
                <div className="text-center py-8 flex flex-col items-center gap-3">
                  <div className="p-3 bg-brand-indigo/10 text-brand-indigo border border-brand-indigo/25 rounded-full">
                    <Check className="w-6 h-6 text-brand-indigo" />
                  </div>
                  <h4 className="font-display font-bold text-lg text-white">Coordinates Registered</h4>
                  <p className="font-sans text-brand-muted text-xs max-w-xs leading-relaxed">
                    Thank you! Your profile has been queued securely into our personnel database.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[9px] uppercase text-brand-muted">Candidate Name *</label>
                    <input 
                      type="text" 
                      required 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="bg-brand-black border border-glass rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-indigo"
                      placeholder="Jane Doe"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[9px] uppercase text-brand-muted">Email Address *</label>
                    <input 
                      type="email" 
                      required 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="bg-brand-black border border-glass rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-indigo"
                      placeholder="jane@behance.net"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[9px] uppercase text-brand-muted">Portfolio / Resume link *</label>
                    <input 
                      type="url" 
                      required 
                      value={formData.portfolio}
                      onChange={(e) => setFormData({...formData, portfolio: e.target.value})}
                      className="bg-brand-black border border-glass rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-indigo"
                      placeholder="https://behance.net/jane-creative"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[9px] uppercase text-brand-muted">Relevant Experience</label>
                    <select
                      value={formData.experience}
                      onChange={(e) => setFormData({...formData, experience: e.target.value})}
                      className="bg-brand-black border border-glass rounded-xl px-4 py-2.5 text-xs text-white cursor-pointer focus:outline-none"
                    >
                      <option value="Junior (1-2 years)">Junior (1-2 Years)</option>
                      <option value="Mid-Level (2-4 years)">Mid-Level (2-4 Years)</option>
                      <option value="Senior (4+ years)">Senior (4+ Years)</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[9px] uppercase text-brand-muted">Brief Cover statement</label>
                    <textarea 
                      rows={3} 
                      value={formData.msg}
                      onChange={(e) => setFormData({...formData, msg: e.target.value})}
                      className="bg-brand-black border border-glass rounded-xl px-4 py-2.5 text-xs text-white resize-none focus:outline-none"
                      placeholder="Highlight key campaigns or technical stacks you scaled recently..."
                    />
                  </div>

                  <div className="flex items-center justify-end gap-3 mt-4 border-t border-glass pt-5">
                    <Button type="button" variant="outline" size="sm" onClick={() => setApplyJobId(null)}>
                      Cancel
                    </Button>
                    <Button type="submit" variant="solid" size="sm" icon={Send}>
                      Submit Profile
                    </Button>
                  </div>

                </form>
              )}

            </Card>
          </div>
        )}

      </Container>
    </div>
  );
}
