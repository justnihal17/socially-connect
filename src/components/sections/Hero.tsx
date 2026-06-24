import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { 
  ArrowRight, Sparkles, Star, TrendingUp, Zap, 
  Award, Globe, Users, Target, CheckCircle2, ShieldCheck,
  MousePointer, ZapOff, Activity, RefreshCw
} from 'lucide-react';
import { Button } from '../ui/Button';
import { useInteractiveDrawer } from '../../context/DrawerContext';

export function Hero() {
  const { openDrawer } = useInteractiveDrawer();

  // Animated Statistics State for dynamic count-up effect
  const [metricViews, setMetricViews] = useState(0);
  const [metricRoas, setMetricRoas] = useState(0);
  const [metricSpeed, setMetricSpeed] = useState(5.0);

  // Parallax Effect for the Core Cutout Card
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring animations for ultra smooth response
  const springX = useSpring(mouseX, { damping: 25, stiffness: 120 });
  const springY = useSpring(mouseY, { damping: 25, stiffness: 120 });

  // Map mouse positions to rotational degrees
  const rotateX = useTransform(springY, [-300, 300], [10, -10]);
  const rotateY = useTransform(springX, [-300, 300], [-10, 10]);

  // Translate coordinates for floating layers
  const floatX = useTransform(springX, [-300, 300], [-15, 15]);
  const floatY = useTransform(springY, [-300, 300], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const centerX = rect.left + width / 2;
    const centerY = rect.top + height / 2;
    const x = e.clientX - centerX;
    const y = e.clientY - centerY;

    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    // Return smoothly to center
    mouseX.set(0);
    mouseY.set(0);
  };

  useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 2000; // Fast-paced 2-second count-up

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      const easeOutQuad = (t: number) => t * (2 - t);
      const easedProgress = easeOutQuad(progress);

      setMetricViews(Math.floor(easedProgress * 58)); // Target: 58M
      setMetricRoas(Math.floor(easedProgress * 240)); // Target: 240%
      setMetricSpeed(parseFloat((5.0 - easedProgress * 3.9).toFixed(1))); // Target: 1.1s down from 5.0s

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, []);

  const servicePills = [
    { title: "Paid Search Bidding Optimization", key: "google-ads" },
    { title: "Core Web Vitals Engineering", key: "web-development" },
    { title: "Vertical Reel Scripting", key: "social-media" },
    { title: "Bespoke Logotype Kerning", key: "graphic-design" },
    { title: "Conversion Path Auditing", key: "cro" }
  ];

  // Title Splitting for Advanced Reveal Effects (letter-by-letter, word-by-word)
  const titleWords = "High-Curation Agency Protocol".split(" ");

  return (
    <section 
      id="homepage-agency-hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="min-h-screen w-full bg-[#f6f8fb] text-[#111111] overflow-hidden relative flex items-center justify-center py-20 lg:py-28 font-sans selection:bg-[#ff6b00] selection:text-white"
    >
      {/* Absolute Dynamic Grid Matrix Pattern with CSS animation */}
      <div 
        className="absolute inset-0 bg-grid-light opacity-[0.35] pointer-events-none z-0" 
        style={{
          backgroundSize: '40px 40px',
          backgroundImage: 'linear-gradient(to right, rgba(0, 82, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 82, 255, 0.05) 1px, transparent 1px)'
        }}
      />

      {/* Floating Ambient Glowing Mesh Orbs (Custom moving states via Framer Motion) */}
      <motion.div 
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 40, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[-10%] right-[-10%] w-[55%] h-[55%] rounded-full bg-[#1d4fff]/4 blur-[130px] pointer-events-none z-0" 
      />
      <motion.div 
        animate={{
          scale: [1, 1.15, 1],
          x: [0, -30, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5
        }}
        className="absolute bottom-[-10%] left-[-15%] w-[50%] h-[50%] rounded-full bg-[#ff6b00]/3 blur-[130px] pointer-events-none z-0" 
      />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Columns Grid Composition */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* ====================================================
              1. LEFT COLUMN: Creative text entrance, counters, CTAs
             ==================================================== */}
          <div className="lg:col-span-5 flex flex-col gap-7">
            {/* Top Micro Capsule Badge with custom entrance */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.85, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', damping: 15, stiffness: 150 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200/80 shadow-md shadow-gray-100 w-fit cursor-pointer hover:border-[#1d4fff] transition-all"
            >
              <div className="relative">
                <Sparkles className="w-4 h-4 text-[#ff6b00]" />
                <motion.span 
                  animate={{ scale: [1, 1.6, 1], opacity: [1, 0, 1] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  className="absolute inset-0 bg-[#ff6b00]/30 rounded-full -z-10"
                />
              </div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-gray-600 font-bold flex items-center gap-1.5">
                Elite Growth SOP Node <span className="text-[#1d4fff]">&bull;</span> India
              </span>
            </motion.div>

            {/* Title block with custom multi-stage text reveal */}
            <div className="flex flex-col gap-2">
              <motion.span 
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-mono text-xs uppercase tracking-widest text-[#ff6b00] font-extrabold flex items-center gap-2"
              >
                <Activity className="w-3.5 h-3.5 text-[#ff6b00] animate-pulse" />
                Socially Connect Performance
              </motion.span>
              
              <h2 className="font-display font-black text-3.5xl sm:text-4.5xl text-[#111111] tracking-tight leading-tight">
                {titleWords.map((word, i) => (
                  <span key={i} className="inline-block overflow-hidden mr-2.5">
                    <motion.span
                      initial={{ y: "100%", rotate: 4 }}
                      animate={{ y: 0, rotate: 0 }}
                      transition={{ 
                        type: "spring", 
                        damping: 18, 
                        stiffness: 110, 
                        delay: 0.1 + i * 0.08 
                      }}
                      className="inline-block"
                    >
                      {word === "High-Curation" ? (
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#111111] to-[#1d4fff]">
                          {word}
                        </span>
                      ) : word === "Protocol" ? (
                        <span className="text-[#1d4fff] font-bold underline decoration-brand-orange decoration-3 underline-offset-4">
                          {word}
                        </span>
                      ) : (
                        word
                      )}
                    </motion.span>
                  </span>
                ))}
              </h2>
            </div>

            {/* High Impact stats counter block with parallax spring tilt */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 90, delay: 0.3 }}
              className="p-6 bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/40 flex flex-col gap-5 relative overflow-hidden group hover:border-[#ff6b00]/30 transition-all duration-500"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-[#ff6b00]/5 rounded-bl-[40px] pointer-events-none transition-all duration-500 group-hover:scale-110 group-hover:bg-[#ff6b00]/10" />
              
              <div>
                <span className="font-mono text-[9px] uppercase tracking-wider text-gray-400 font-extrabold flex items-center gap-1">
                  <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-ping" />
                  Live Campaign Scale
                </span>
                <div className="flex items-baseline gap-1.5 mt-1">
                  <span className="font-display font-black text-4xl text-[#111111] tracking-tight">
                    {metricViews}M+
                  </span>
                  <span className="text-xs font-semibold text-[#ff6b00] font-mono tracking-wide">Verified Organic Views</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                <div className="flex flex-col">
                  <span className="font-mono text-[8px] uppercase tracking-widest text-gray-400 font-extrabold">Verify Lift Target</span>
                  <span className="text-lg font-extrabold text-emerald-600 mt-0.5 flex items-center gap-1">
                    +{metricRoas}% <span className="text-[10px] font-mono text-emerald-500">ROAS</span>
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-[8px] uppercase tracking-widest text-gray-400 font-extrabold">Instant Mobile Paint</span>
                  <span className="text-lg font-extrabold text-[#1d4fff] mt-0.5 flex items-center gap-1">
                    {metricSpeed}s <span className="text-[10px] font-mono text-[#1d4fff]/70">LCP</span>
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Description focused specifically on no-fluff delivery */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="font-sans text-gray-600 text-sm sm:text-[15px] leading-relaxed"
            >
              We replace standard administrative layers with high-precision creative engineering. Moving beyond basic layouts, we assemble optimized checkout nodes, customized brand systems, and comedic mobile videos designed to convert at scale.
            </motion.p>

            {/* Team Avatar Group with direct Interactive Linkages to their Profiles */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center gap-3.5 bg-white/80 backdrop-blur-md p-3.5 rounded-2xl border border-white shadow-sm hover:border-[#1d4fff]/35 hover:shadow-md transition-all duration-300"
            >
              <div className="flex -space-x-3">
                {[
                  { id: 'nihal-sharma', name: 'Nihal Sharma', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop' },
                  { id: 'rohan-deshmukh', name: 'Rohan Deshmukh', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' },
                  { id: 'sneha-patil', name: 'Sneha Patil', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop' }
                ].map((user, uIdx) => (
                  <motion.img 
                    key={user.id}
                    onClick={() => openDrawer('team', user.id)}
                    whileHover={{ scale: 1.18, zIndex: 30 }}
                    src={user.img} 
                    alt={user.name}
                    title={`${user.name} (Direct Partner Specialist)`}
                    className="w-11 h-11 rounded-full border-2 border-white object-cover cursor-pointer shadow-sm transition-all"
                  />
                ))}
                <div className="w-11 h-11 rounded-full border-2 border-white bg-[#ff6b00]/10 flex items-center justify-center text-[10px] font-mono text-[#ff6b00] font-extrabold shadow-sm">
                  +12
                </div>
              </div>
              <div className="text-[11px] leading-tight">
                <p className="font-extrabold text-[#111111] flex items-center gap-1">
                  Direct Core Strategists
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </p>
                <p className="text-gray-500 font-mono text-[8px] uppercase tracking-wider mt-0.5">Asynchronous Slack Collaboration</p>
              </div>
            </motion.div>

            {/* Premium CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', damping: 15, stiffness: 100, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-3 pt-1"
            >
              <Link to="/contact" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-auto px-8 py-4.5 bg-[#ff6b00] text-white rounded-2xl text-sm font-semibold hover:bg-[#e05a00] transition-colors focus:outline-none focus:ring-2 focus:ring-[#ff6b00]/40 shadow-lg shadow-[#ff6b00]/25 flex items-center justify-center gap-2.5 cursor-pointer group"
                >
                  <span>Formulate Custom Brief</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </motion.button>
              </Link>
              <Link to="/portfolio" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-auto px-8 py-4.5 bg-white text-[#111111] border border-gray-200 rounded-2xl text-sm font-semibold hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Inspect Case Ledger</span>
                </motion.button>
              </Link>
            </motion.div>

            {/* Trust Badges Collage */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="flex items-center gap-4 text-[10px] font-mono text-gray-500 pt-1"
            >
              <div className="flex items-center gap-1.5 hover:text-[#1d4fff] transition-colors cursor-default">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Zero Attribution Leak</span>
              </div>
              <span className="text-gray-300">|</span>
              <div className="flex items-center gap-1.5 hover:text-[#ff6b00] transition-colors cursor-default">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#1d4fff]" />
                <span>Hourly Logs Grid</span>
              </div>
            </motion.div>

          </div>

          {/* ====================================================
              2. CENTER COLUMN: 3D Parallax Cutout Collage
             ==================================================== */}
          <div className="lg:col-span-4 relative flex flex-col items-center justify-center py-8 lg:py-0">
            
            {/* Supporting Blue abstract background shape with spring translations */}
            <motion.div 
              style={{ x: floatX, y: floatY }}
              className="absolute w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] rounded-full bg-gradient-to-tr from-[#1d4fff]/12 to-[#1d4fff]/5 blur-2xl pointer-events-none -z-10"
            />
            
            {/* Interactive Dappled Ring */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
              className="absolute w-[380px] h-[380px] border border-dashed border-[#1d4fff]/25 rounded-full -z-10 pointer-events-none hidden sm:block"
            />

            {/* Typography Header behind human cutout */}
            <div className="absolute inset-0 flex flex-col items-center justify-center -z-10 select-none pointer-events-none">
              <h1 className="font-display font-black text-[45px] sm:text-[60px] lg:text-[75px] text-gray-200/40 leading-[0.85] tracking-tighter text-center">
                SCALED <br />
                CREATIVE <br />
                ENGINE
              </h1>
            </div>

            {/* Interactive Photo Collage */}
            <motion.div 
              style={{
                rotateX: rotateX,
                rotateY: rotateY,
                transformStyle: "preserve-3d"
              }}
              className="relative w-full max-w-[310px] sm:max-w-[360px]"
            >
              {/* Massive back headline overlay */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="absolute top-[-25px] left-1/2 -translate-x-1/2 w-full text-center z-20 pointer-events-none"
              >
                <h1 className="font-display font-black text-[48px] sm:text-[68px] text-[#111111] leading-none tracking-tight drop-shadow-sm select-none">
                  ENGAGE
                </h1>
              </motion.div>

              {/* Main Cutout Sticker Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", damping: 18, stiffness: 80, delay: 0.25 }}
                className="relative z-10"
              >
                <div className="p-3 bg-white rounded-[40px] shadow-2xl shadow-gray-400/40 border border-gray-100/90 group cursor-grab active:cursor-grabbing">
                  <div className="overflow-hidden rounded-[30px] bg-gradient-to-b from-gray-100 to-gray-200 aspect-[4/5] relative">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop"
                      alt="Modern Digital Specialist"
                      className="w-full h-full object-cover grayscale brightness-95 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-[#111111]/20 to-transparent" />
                    
                    {/* Bottom overlay text */}
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="font-mono text-[8px] uppercase tracking-widest text-gray-300 font-extrabold">Creative Node Active</span>
                      </div>
                      <p className="font-display font-bold text-sm tracking-tight text-white leading-snug">Sustaining 4.8x Return Bidding Caps</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* FLOATING BADGE 1: TikTok CTR Rating */}
              <motion.div 
                style={{ x: floatX, y: floatY }}
                whileHover={{ scale: 1.08 }}
                transition={{ type: 'spring', damping: 12 }}
                className="absolute top-[20%] left-[-45px] z-20 bg-white p-3 sm:p-3.5 rounded-2xl border border-gray-100 shadow-xl flex items-center gap-2.5 max-w-[170px] cursor-pointer hover:border-[#1d4fff] transition-all"
                onClick={() => openDrawer('portfolio', 'fintech-pro')}
              >
                <div className="p-2 bg-[#1d4fff]/10 rounded-xl">
                  <Zap className="w-4 h-4 text-[#1d4fff]" />
                </div>
                <div className="leading-tight">
                  <p className="text-[10px] font-black text-[#111111]">TikTok CTR</p>
                  <p className="text-[9px] font-mono text-emerald-600 font-bold uppercase tracking-wider">4.8% Active</p>
                </div>
              </motion.div>

              {/* FLOATING BADGE 2: Instagram Reel Hook Metric */}
              <motion.div 
                style={{ x: useTransform(springX, (v) => -v * 0.4), y: useTransform(springY, (v) => -v * 0.4) }}
                whileHover={{ scale: 1.08 }}
                className="absolute bottom-[18%] right-[-55px] z-20 bg-white p-3.5 rounded-2xl border border-gray-100 shadow-xl flex items-center gap-3 max-w-[190px] cursor-pointer hover:border-[#ff6b00] transition-all"
                onClick={() => openDrawer('service', 'social-media')}
              >
                <div className="p-2 bg-[#ff6b00]/10 rounded-xl">
                  <TrendingUp className="w-4 h-4 text-[#ff6b00]" />
                </div>
                <div className="leading-tight">
                  <p className="text-[10px] font-black text-[#111111]">Watch Rate</p>
                  <p className="text-[9px] font-mono text-[#ff6b00] font-bold uppercase tracking-wider">72% Hook Loop</p>
                </div>
              </motion.div>

              {/* FLOATING NOTIFICATION CARD 1: Lead Conversion Tracker */}
              <motion.div 
                style={{ y: useTransform(springY, (v) => v * 0.2 + 10) }}
                className="absolute bottom-[-15px] left-3 right-3 z-20 bg-gradient-to-r from-brand-dark to-brand-black p-3.5 rounded-2xl border border-zinc-800 shadow-2xl flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <span className="p-1 px-2 bg-[#ff6b00]/10 border border-[#ff6b00]/25 rounded-md text-[8px] font-mono text-[#ff6b00] font-extrabold tracking-widest animate-pulse">
                    CRM WEBHOOK
                  </span>
                  <span className="text-[10px] text-zinc-300 font-medium">Verified lead: Skypoint HNI</span>
                </div>
                <span className="font-mono text-[10px] text-[#ff6b00] font-extrabold whitespace-nowrap">+₹1.2Cr</span>
              </motion.div>

            </motion.div>

          </div>

          {/* ====================================================
              3. RIGHT COLUMN: Interactive Service badges & capsules
             ==================================================== */}
          <div className="lg:col-span-3 flex flex-col gap-7 lg:pl-2">
            
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff6b00] animate-ping" />
              <span className="font-mono text-[10px] text-[#ff6b00] tracking-widest uppercase block font-extrabold leading-none">
                Strategic Matrix
              </span>
            </div>

            <div>
              <h3 className="font-display font-black text-xl text-[#111111] leading-tight mb-2">
                The Performance Engine
              </h3>
              <p className="text-xs text-gray-500 font-sans leading-relaxed">
                Aligning creative visual architecture with dynamic search and bidding algorithms to protect ROI.
              </p>
            </div>

            {/* Service Category Pills - Stagger Reveal animation */}
            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[8px] uppercase tracking-wider text-gray-400 font-extrabold block">
                Conforming Service Capsules
              </span>
              <motion.div 
                className="flex flex-wrap gap-2 lg:flex-col"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } }
                }}
              >
                {servicePills.map((pill, idx) => (
                  <motion.div 
                    key={idx} 
                    variants={{
                      hidden: { opacity: 0, x: 25 },
                      visible: { opacity: 1, x: 0, transition: { type: 'spring', damping: 14 } }
                    }}
                    whileHover={{ scale: 1.03, x: 4, borderColor: '#ff6b00/40' }}
                    onClick={() => openDrawer('service', pill.key)}
                    className="p-3 bg-white hover:bg-[#ff6b00]/5 border border-gray-100 rounded-xl flex items-center justify-between gap-3 text-xs font-semibold text-[#111111] shadow-sm cursor-pointer hover:border-[#ff6b00]/30 transition-all group"
                  >
                    <span>{pill.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#ff6b00] group-hover:translate-x-1 transition-all shrink-0" />
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Rounded SOP Service Badges */}
            <div className="flex flex-col gap-3">
              <span className="font-mono text-[8px] uppercase tracking-wider text-gray-400 font-extrabold block">
                Standard Protocols
              </span>
              <motion.div 
                whileHover={{ scale: 1.02 }}
                onClick={() => openDrawer('process', '01')}
                className="p-4 bg-white hover:bg-[#1d4fff]/5 rounded-2xl border border-gray-100 shadow-sm flex gap-3.5 cursor-pointer hover:border-[#1d4fff]/30 transition-all group"
              >
                <div className="h-8 w-8 rounded-full bg-[#1d4fff]/10 flex items-center justify-center font-mono text-[10px] text-[#1d4fff] font-bold group-hover:bg-[#1d4fff]/20 transition-colors shrink-0">
                  01
                </div>
                <div className="leading-tight">
                  <h4 className="text-xs font-bold text-[#111111]">Deep Blueprint Audit</h4>
                  <p className="text-[10px] text-gray-400 mt-0.5">Diagnosing campaign leak parameters</p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.02 }}
                onClick={() => openDrawer('process', '02')}
                className="p-4 bg-white hover:bg-[#123acc]/5 rounded-2xl border border-gray-100 shadow-sm flex gap-3.5 cursor-pointer hover:border-[#ff6b00]/30 transition-all group"
              >
                <div className="h-8 w-8 rounded-full bg-[#ff6b00]/10 flex items-center justify-center font-mono text-[10px] text-[#ff6b00] font-bold group-hover:bg-[#ff6b00]/20 transition-colors shrink-0">
                  02
                </div>
                <div className="leading-tight">
                  <h4 className="text-xs font-bold text-[#111111]">Creative Asset Curation</h4>
                  <p className="text-[10px] text-gray-400 mt-0.5">Humorstoryboards & custom type layout</p>
                </div>
              </motion.div>
            </div>

            {/* Custom decorative tech pill labels */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["1.1s Paint Target", "Zero Leak Bidding", "CPM Optimization", "Full Attribution"].map((text, idx) => (
                <span 
                  key={idx} 
                  className="font-mono text-[9px] px-2.5 py-1 bg-gray-100 text-gray-500 rounded-full font-bold border border-transparent hover:bg-gray-200/50 hover:text-[#111111] transition-all cursor-default"
                >
                  #{text}
                </span>
              ))}
            </div>

          </div>

        </div>

      </div>

      <div className="absolute bottom-0 left-0 right-0 h-14 w-full pointer-events-none select-none z-10 bg-gradient-to-t from-white to-transparent opacity-90" />
    </section>
  );
}
