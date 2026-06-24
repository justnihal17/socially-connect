import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Linkedin, Instagram, ArrowRight, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert("Thanks for subscribing to our Digital Mindset newsletter!");
  };

  return (
    <footer className="bg-brand-black border-t border-zinc-900 pt-20 pb-10 relative overflow-hidden text-brand-muted">
      {/* Decorative Aurora Backdrop Blur */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-blue/5 blur-3xl rounded-full -mr-20 -mb-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-blue/5 blur-3xl rounded-full -ml-20 -mb-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-16">
          
          {/* Brand Intro Column */}
          <div className="md:col-span-4 flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-2">
              <span className="p-1.5 bg-gradient-to-tr from-brand-blue to-[#0040e6] rounded-lg text-white font-bold">
                <Sparkles className="w-4 h-4" />
              </span>
              <span className="font-display font-bold text-xl text-white">
                Socially <span className="text-brand-blue">Connect</span>
              </span>
            </Link>
            
            <p className="font-sans text-sm text-brand-muted leading-relaxed max-w-sm">
              We engineer conversion-optimized social ecosystems, strategic branding systems, and high-performance paid distribution funnels for growth-minded brands globally.
            </p>

            <div className="flex items-center gap-3">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 border border-zinc-800 rounded-full text-brand-muted hover:text-white hover:border-brand-blue transition-colors duration-300 bg-zinc-900">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 border border-zinc-800 rounded-full text-brand-muted hover:text-white hover:border-brand-blue transition-colors duration-300 bg-zinc-900">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div className="md:col-span-2 flex flex-col gap-5">
            <h4 className="font-display font-semibold text-sm text-white tracking-widest uppercase mb-1">
              What We Do
            </h4>
            <ul className="flex flex-col gap-3 font-sans text-xs sm:text-sm text-brand-muted">
              <li><Link to="/services" className="hover:text-brand-blue transition-colors duration-200">Social Media Playbooks</Link></li>
              <li><Link to="/services" className="hover:text-brand-blue transition-colors duration-200">Paid Performance Ads</Link></li>
              <li><Link to="/services" className="hover:text-brand-blue transition-colors duration-200">Bespoke UI/UX Design</Link></li>
              <li><Link to="/services" className="hover:text-brand-blue transition-colors duration-200">Web App Engineering</Link></li>
              <li><Link to="/services" className="hover:text-brand-blue transition-colors duration-200">Influencer Retargeting</Link></li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="md:col-span-2 flex flex-col gap-5">
            <h4 className="font-display font-semibold text-sm text-white tracking-widest uppercase mb-1">
              Company
            </h4>
            <ul className="flex flex-col gap-3 font-sans text-xs sm:text-sm text-brand-muted">
              <li><Link to="/about" className="hover:text-brand-blue transition-colors duration-200">Who We Are</Link></li>
              <li><Link to="/work" className="hover:text-brand-blue transition-colors duration-200">Our Portfolio</Link></li>
              <li><Link to="/case-studies" className="hover:text-brand-blue transition-colors duration-200">Case Studies</Link></li>
              <li><Link to="/blog" className="hover:text-brand-blue transition-colors duration-200">Blog Insights</Link></li>
              <li><Link to="/careers" className="hover:text-brand-blue transition-colors duration-200">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-brand-blue transition-colors duration-200">Work With Us</Link></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-4 flex flex-col gap-5">
            <h4 className="font-display font-semibold text-sm text-white tracking-widest uppercase mb-1">
              The Digital Edge
            </h4>
            <p className="font-sans text-xs sm:text-sm text-brand-muted leading-relaxed">
              Get our signature 5-minute growth teardowns delivered straight to your inbox weekly.
            </p>
            
            <form onSubmit={handleSubscribe} className="flex gap-2 w-full max-w-sm mt-1">
              <div className="relative flex-grow">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-muted" />
                <input
                  type="email"
                  required
                  placeholder="Enter work email"
                  className="w-full bg-zinc-900 border border-zinc-800 hover:border-brand-blue/50 focus:border-brand-blue rounded-full py-2.5 pl-10 pr-4 text-xs sm:text-sm text-white focus:outline-none transition-colors duration-300"
                />
              </div>
              <button
                type="submit"
                className="p-2.5 bg-brand-blue hover:bg-[#0040e6] text-white rounded-full transition-colors duration-300 flex items-center justify-center cursor-pointer select-none shadow-lg shadow-brand-blue/15"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="flex flex-col gap-2 mt-2 font-mono text-xs text-brand-muted">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-brand-blue" />
                <span>Navi Mumbai, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-brand-blue" />
                <span>+91 98765 43210</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Credits Panel */}
        <div className="border-t border-zinc-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-brand-muted">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
            <span>&copy; {currentYear} Socially Connect. All rights reserved.</span>
            <div className="flex items-center gap-4">
              <Link to="/privacy" className="hover:text-brand-blue transition-colors duration-200">Privacy Policy</Link>
              <span>&bull;</span>
              <Link to="/terms" className="hover:text-brand-blue transition-colors duration-200">Terms & Conditions</Link>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <span>Powered by Premium Tech Architecture</span>
            <span className="px-2.5 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-brand-blue font-semibold">
              High Performance Mode
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
