import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles, MessageSquare, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useScrollPosition } from '../hooks/useScrollPosition';
import { Button } from '../components/ui/Button';
import { MegaMenu } from './MegaMenu';

export function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const [showNoteBanner, setShowNoteBanner] = useState(true);
  const { isScrolled } = useScrollPosition();
  const location = useLocation();

  // Reset menu toggles on location path shift
  useEffect(() => {
    setIsMobileOpen(false);
    setIsMegaOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services', isMega: true },
    { name: 'Our Work', path: '/work' },
    { name: 'About Us', path: '/about' },
  ];

  return (
    <header className="relative">
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm' 
          : 'bg-transparent'
      }`}>
        <AnimatePresence>
          {showNoteBanner && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-brand-blue text-white text-xs py-2 px-4 flex items-center justify-between overflow-hidden relative z-50 border-b border-white/5 select-none"
            >
              <div className="flex-1 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center font-sans font-medium">
                <span className="p-0.5 px-1.5 bg-white/20 rounded text-[9px] font-mono font-bold tracking-wider uppercase">
                  Growth Note
                </span>
                <span className="text-white">
                  SociallyConnect awarded <strong className="font-semibold text-white">APAC Brand Creator 2026</strong>. Ad conversion stats updated.
                </span>
                <Link 
                  to="/work" 
                  className="font-bold text-white hover:text-white/80 underline underline-offset-2 transition-colors ml-1"
                >
                  Explore Work &rarr;
                </Link>
              </div>
              <button 
                onClick={() => setShowNoteBanner(false)}
                className="p-1 text-white/80 hover:text-white rounded-full hover:bg-white/10 transition-colors flex items-center justify-center cursor-pointer ml-1"
                aria-label="Close note"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-300 ${isScrolled ? 'py-4' : 'py-6'}`}>
          <div className="flex items-center justify-between">
            
            {/* Logo Brand Title */}
            <Link to="/" className="flex items-center gap-2 group pointer-events-auto">
              <span className="p-2 bg-gradient-to-tr from-brand-blue to-[#0040e6] rounded-xl text-white shadow-lg shadow-brand-blue/20 group-hover:rotate-6 transition-transform duration-300">
                <Sparkles className="w-5 h-5" />
              </span>
              <span className="font-display font-bold text-xl sm:text-2xl text-brand-black tracking-tight">
                Socially <span className="text-brand-blue font-semibold">Connect</span>
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => {
                if (link.isMega) {
                  return (
                    <div
                      key={link.name}
                      className="relative h-full flex items-center"
                      onMouseEnter={() => setIsMegaOpen(true)}
                    >
                      <button className="flex items-center gap-1 font-sans font-medium text-sm text-brand-muted hover:text-brand-blue transition-colors duration-200 cursor-pointer py-2">
                        <span>{link.name}</span>
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isMegaOpen ? 'rotate-180 text-brand-blue' : ''}`} />
                      </button>
                    </div>
                  );
                }

                return (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    className={({ isActive }) => `
                      font-sans font-medium text-sm transition-colors duration-300 relative py-2
                      ${isActive ? 'text-brand-blue' : 'text-brand-muted hover:text-brand-blue'}
                    `}
                  >
                    {({ isActive }) => (
                      <>
                        <span>{link.name}</span>
                        {isActive && (
                          <motion.span 
                            layoutId="activeNavIndicator"
                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-blue to-[#0040e6] rounded-full" 
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>

            {/* Contact CTA Action Trigger */}
            <div className="hidden md:flex items-center gap-4">
              <Link to="/contact">
                <Button variant="glow" size="sm" icon={MessageSquare}>
                  Let's Talk
                </Button>
              </Link>
            </div>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden p-2 text-brand-muted hover:text-brand-blue rounded-lg focus:outline-none cursor-pointer"
              aria-label="Toggle Navigation Drawer"
            >
              {isMobileOpen ? <X className="w-6 h-6 animate-pulse" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Desktop Connected Mega Menu Dropper */}
        <AnimatePresence>
          {isMegaOpen && (
            <MegaMenu onClose={() => setIsMegaOpen(false)} />
          )}
        </AnimatePresence>
      </nav>

      {/* Underlay glass click trigger for MegaMenu safety */}
      {isMegaOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black/10 backdrop-blur-sm pointer-events-auto hidden md:block" 
          onMouseEnter={() => setIsMegaOpen(false)}
        />
      )}

      {/* Mobile Right Edge Drawer Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop Shading overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-black z-40 md:hidden"
            />

            {/* Slideout Drawer Container */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-[45%] min-w-[280px] bg-white border-l border-gray-100 z-50 p-8 flex flex-col justify-between md:hidden shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between mb-10">
                  <span className="font-display font-semibold text-xs tracking-wider uppercase text-[#0052ff]">
                    Explore Sections
                  </span>
                  <button 
                    onClick={() => setIsMobileOpen(false)}
                    className="p-1 rounded-full hover:bg-gray-50 text-brand-muted hover:text-brand-blue cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex flex-col gap-5">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.name}
                      to={link.path}
                      className={({ isActive }) => `
                        font-display font-medium text-lg py-1 transition-colors duration-200 block border-b border-gray-100
                        ${isActive ? 'text-[#0052ff] font-bold' : 'text-brand-black hover:text-[#0052ff]'}
                      `}
                    >
                      {link.name}
                    </NavLink>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <Link to="/contact">
                  <Button variant="solid" className="w-full" icon={MessageSquare}>
                    Contact Briefing
                  </Button>
                </Link>
                <span className="text-[10px] font-mono text-center text-brand-muted">
                  SociallyConnect &bull; Premium Delivery
                </span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
