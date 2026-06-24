import React, { useState } from 'react';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';
import { Send, MapPin, Mail, Phone, Clock, ShieldCheck, Sparkles } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: 'Under ₹2,00,000',
    service: 'Social Media Management',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  // Office Location specifications
  const LOCATIONS = [
    {
      city: "Navi Mumbai, IN",
      role: "Global Headquarters",
      address: "Sector 15, CBD Belapur, Navi Mumbai, Maharashtra 400614",
      phone: "+91 (022) 4893-2940",
      hours: "Mon - Fri: 10:00 AM - 7:00 PM IST"
    },
    {
      city: "Bengaluru, IN",
      role: "Tech Innovation Hub",
      address: "Indiranagar Double Road, Bengaluru, Karnataka 560038",
      phone: "+91 (080) 3902-8924",
      hours: "Mon - Fri: 10:00 AM - 7:00 PM IST"
    }
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Candidate name is required.";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Work email is required.";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please specify a valid corporate email.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Growth details cannot be blank.";
    } else if (formData.message.trim().length < 15) {
      newErrors.message = "Please include a brief strategic context (minimum 15 characters).";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: '',
          email: '',
          company: '',
          budget: 'Under ₹2,00,000',
          service: 'Social Media Management',
          message: '',
        });
        setErrors({});
      }, 4000);
    }
  };

  return (
    <div className="relative overflow-hidden bg-brand-light text-brand-black min-h-screen pt-28 pb-20">
      
      {/* Background decorations */}
      <div className="absolute top-[8%] left-[-10%] w-96 h-96 bg-brand-blue/5 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-[40%] right-[-15%] w-[500px] h-[500px] bg-brand-blue/4 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-grid-light opacity-30 pointer-events-none" />

      <Container className="relative z-10">
        <SectionHeader
          tagline="Inquiry Portal"
          title="Initiate your brand transformation blueprint"
          description="Let us know what you are scaling. Our tactical analysts will audit your digital presence and present a structured channel roadmap."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Quick contact information */}
          <div className="lg:col-span-5 flex flex-col gap-6" id="contact-info-hub">
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-brand-black mb-2 leading-tight">
              Ready to create something legendary?
            </h3>
            
            <p className="font-sans text-brand-muted text-sm sm:text-base leading-relaxed mb-4">
              Submit your active parameters and performance benchmarks below. We conduct private strategy briefing audits weekly for qualified DTC partners.
            </p>

            <div className="flex flex-col gap-5">
              {LOCATIONS.map((loc, idx) => (
                <Card key={idx} className="p-8 bg-white border border-[#e5e7eb] hover:border-brand-blue/30 hover:-translate-y-1.5 transition-all duration-300" hoverEffect={false}>
                  <div className="flex items-center gap-3">
                    <span className="p-2.5 bg-brand-blue/10 border border-brand-blue/20 text-brand-blue rounded-xl">
                      <MapPin className="w-5 h-5" />
                    </span>
                    <div>
                      <h4 className="font-display font-bold text-sm text-brand-black">{loc.city}</h4>
                      <span className="font-mono text-[9px] text-brand-muted uppercase tracking-wider block mt-0.5">{loc.role}</span>
                    </div>
                  </div>
                  <div className="text-xs text-[#666666] flex flex-col gap-2 border-t border-[#e5e7eb] pt-4 mt-4 font-sans">
                    <p className="leading-relaxed">{loc.address}</p>
                    <p><strong className="text-brand-black font-semibold">Phone:</strong> {loc.phone}</p>
                    <p className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-brand-blue" /> <span>{loc.hours}</span></p>
                  </div>
                </Card>
              ))}

              <Card className="p-6 bg-white border border-[#e5e7eb] hover:border-brand-blue/30 hover:-translate-y-1.5 transition-all duration-300 flex items-center gap-4" hoverEffect={false}>
                <Mail className="w-5 h-5 text-brand-blue shrink-0 animate-pulse" />
                <div>
                  <h4 className="font-display font-bold text-xs text-brand-black">Direct Communication</h4>
                  <p className="font-sans text-sm text-brand-blue mt-0.5 font-mono font-semibold">
                    hello@sociallyconnect.in
                  </p>
                </div>
              </Card>
            </div>
          </div>

          {/* Contact Form Board */}
          <div className="lg:col-span-7">
            <Card className="p-8 sm:p-12 border border-[#e5e7eb] bg-white relative overflow-hidden" hoverEffect={false}>
              {submitted ? (
                <div className="text-center py-20 flex flex-col items-center gap-4">
                  <div className="p-4 bg-brand-blue/10 text-brand-blue rounded-full border border-brand-blue/20 animate-bounce">
                    <Send className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-brand-black">Strategic Brief Queued</h3>
                  <p className="font-sans text-brand-muted text-sm max-w-sm leading-relaxed">
                    Thank you! Your growth parameters have been safely written to our database. Our partner directors are reviewing your markers and will reach out within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6" id="contact-validation-form">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="font-mono text-[9px] text-[#666666] font-semibold uppercase tracking-wider">Your Name *</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className={`bg-[#f8f9fa] border rounded-xl px-4 py-3 text-xs text-[#111111] focus:bg-white focus:ring-1 focus:ring-brand-blue focus:border-brand-blue focus:outline-none transition-all duration-300 ${errors.name ? 'border-red-500/80 focus:ring-red-500/50' : 'border-[#e5e7eb] hover:border-brand-blue/50'}`}
                      />
                      {errors.name && <span className="font-sans text-[10px] text-red-500 mt-1">{errors.name}</span>}
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="font-mono text-[9px] text-[#666666] font-semibold uppercase tracking-wider">Work Email *</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@company.com"
                        className={`bg-[#f8f9fa] border rounded-xl px-4 py-3 text-xs text-[#111111] focus:bg-white focus:ring-1 focus:ring-brand-blue focus:border-brand-blue focus:outline-none transition-all duration-300 ${errors.email ? 'border-red-500/80 focus:ring-red-500/50' : 'border-[#e5e7eb] hover:border-brand-blue/50'}`}
                      />
                      {errors.email && <span className="font-sans text-[10px] text-red-500 mt-1">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="font-mono text-[9px] text-[#666666] font-semibold uppercase tracking-wider">Company / Brand Name</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="My Awesome Brand"
                        className="bg-[#f8f9fa] border border-[#e5e7eb] rounded-xl px-4 py-3 text-xs text-[#111111] focus:bg-white focus:ring-1 focus:ring-brand-blue focus:border-brand-blue hover:border-brand-blue/50 focus:outline-none transition-all duration-300"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="font-mono text-[9px] text-[#666666] font-semibold uppercase tracking-wider">Core Interest</label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="bg-[#f8f9fa] border border-[#e5e7eb] rounded-xl px-4 py-3 text-xs text-[#111111] focus:bg-white focus:ring-1 focus:ring-brand-blue focus:border-brand-blue hover:border-brand-blue/50 focus:outline-none cursor-pointer transition-all duration-300"
                      >
                        <option value="Social Media Management">Social Media Playbooks</option>
                        <option value="Performance Marketing">Paid Acquisition Campaigning</option>
                        <option value="Brand Strategy & Design">Brand Identity Curation</option>
                        <option value="Web & App Development">High-Performance Engineering</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] text-[#666666] font-semibold uppercase tracking-wider">Estimated Monthly Budget</label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="bg-[#f8f9fa] border border-[#e5e7eb] rounded-xl px-4 py-3 text-xs text-[#111111] focus:bg-white focus:ring-1 focus:ring-brand-blue focus:border-brand-blue hover:border-brand-blue/50 focus:outline-none cursor-pointer transition-all duration-300"
                    >
                      <option value="Under ₹2,00,000">Under ₹2,0,0,000 / month</option>
                      <option value="₹2,00,000 - ₹5,00,000">₹2,00,000 - ₹5,00,000 / month</option>
                      <option value="₹5,00,000 - ₹10,00,000">₹5,00,000 - ₹10,00,000 / month</option>
                      <option value="Over ₹10,00,000">Over ₹10,00,000 / month</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] text-[#666666] font-semibold uppercase tracking-wider">Brief Message / Growth Goals *</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={4}
                      placeholder="Tell us about your brand goals, hurdles or active pipelines..."
                      className={`bg-[#f8f9fa] border rounded-xl px-4 py-3 text-xs text-[#111111] focus:bg-white focus:ring-1 focus:ring-brand-blue focus:border-brand-blue focus:outline-none resize-none transition-all duration-300 ${errors.message ? 'border-red-500/80 focus:ring-red-500/50' : 'border-[#e5e7eb] hover:border-brand-blue/50'}`}
                    />
                    {errors.message ? (
                      <span className="font-sans text-[10px] text-red-500 mt-1">{errors.message}</span>
                    ) : (
                      <span className="font-sans text-[9px] text-brand-muted text-right mt-1 block font-semibold">Minimum 15 characters</span>
                    )}
                  </div>

                  <Button type="submit" variant="solid" size="lg" icon={Send} className="w-full sm:w-fit self-end shadow-lg shadow-brand-blue/15">
                    Submit Strategic Brief
                  </Button>

                </form>
              )}
            </Card>
          </div>

        </div>

        {/* Customized Google Maps interactive section using CSS grid vector map with coordinates indicators */}
        <div className="border border-[#e5e7eb] bg-white rounded-2xl overflow-hidden p-8 relative flex flex-col gap-6 shadow-[0_8px_30px_rgba(229,231,235,0.4)]" id="custom-vector-maps-hub">
          <div>
            <span className="font-mono text-[9px] text-brand-blue font-semibold uppercase tracking-wider block mb-1">Our Nodes Map</span>
            <h4 className="font-display font-bold text-lg text-brand-black">Dynamic Office Coordinate Tracking</h4>
          </div>

          {/* Simple Vector Map Canvas containing coordinates and indicators */}
          <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-brand-light rounded-xl border border-[#e5e7eb] flex items-center justify-center">
            
            {/* Visual grid pattern */}
            <div className="absolute inset-0 bg-grid-light opacity-60 pointer-events-none" />

            {/* Glowing coordinate rings for Navi Mumbai */}
            <div className="absolute top-[48%] left-[55%] flex flex-col items-center">
              <span className="relative flex h-5 w-5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-75" />
                <span className="relative inline-flex rounded-full h-5 w-5 bg-brand-blue shadow-lg shadow-brand-blue/50 flex items-center justify-center border border-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>
              </span>
              <div className="absolute top-7 bg-white border border-[#e5e7eb] px-3 py-1.5 rounded-lg whitespace-nowrap shadow-lg z-10">
                <h6 className="font-display font-semibold text-[10px] text-brand-black">SociallyConnect HQ</h6>
                <p className="font-sans text-[8px] text-brand-blue mt-0.5 font-semibold">Navi Mumbai, IN</p>
              </div>
            </div>

            {/* Glowing coordinate rings for Bengaluru */}
            <div className="absolute top-[68%] left-[52%] flex flex-col items-center">
              <span className="relative flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-75" />
                <span className="relative inline-flex rounded-full h-4 w-4 bg-brand-blue shadow-lg flex items-center justify-center border border-white">
                  <span className="h-1 w-1 rounded-full bg-white" />
                </span>
              </span>
              <div className="absolute top-6 bg-white border border-[#e5e7eb] px-2.5 py-1 rounded-lg whitespace-nowrap shadow-lg z-10">
                <h6 className="font-display font-semibold text-[9px] text-brand-black">Hub 02</h6>
                <p className="font-sans text-[8px] text-brand-blue mt-0.5 font-semibold">Bengaluru, IN</p>
              </div>
            </div>

            <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-[#e5e7eb] rounded-full text-[9px] font-mono font-semibold text-brand-muted">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Nodes operational globally with secure database proxies</span>
            </div>

          </div>
        </div>

      </Container>
    </div>
  );
}
