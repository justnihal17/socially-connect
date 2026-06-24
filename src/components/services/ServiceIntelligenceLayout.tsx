import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Layers,
  Network,
  Cpu,
  BarChart3,
  CheckCircle2,
  Play,
  Zap,
  Target,
  LineChart
} from 'lucide-react';
import { servicesData } from './ServiceData';
import { AGENCY_TESTIMONIALS } from '../../data/agencyData';
import { Button } from '../ui/Button';

export function ServiceIntelligenceLayout() {
  const { serviceId, subServiceId } = useParams();
  const navigate = useNavigate();

  const activeService = servicesData.find(s => s.id === serviceId) || servicesData[0];
  const activeSubService = subServiceId 
    ? activeService.subServices?.find(ss => ss.id === subServiceId)
    : null;

  const displayData = activeSubService || activeService;

  const [activeTab, setActiveTab] = useState(activeService?.architectureTabs?.[0]?.id || '');
  const [activeAdvantage, setActiveAdvantage] = useState(0);
  const [activeProcess, setActiveProcess] = useState(0);
  const [activeCapsule, setActiveCapsule] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Update tabs if data changes
  useEffect(() => {
    if (displayData.architectureTabs && displayData.architectureTabs.length > 0) {
      setActiveTab(displayData.architectureTabs[0].id);
    }
  }, [displayData]);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  // Left Sidebar
  const renderSidebar = () => (
    <div className="w-[300px] flex-shrink-0 border-r border-gray-100 bg-white h-[calc(100vh-80px)] sticky top-[80px] overflow-y-auto no-scrollbar pb-10">
      <div className="p-6">
        <h4 className="font-mono text-[10px] text-brand-muted uppercase tracking-widest font-bold mb-4">Core Systems</h4>
        <div className="space-y-1">
          {servicesData.map(s => {
            const isActive = s.id === activeService.id;
            return (
              <div key={s.id}>
                <button
                  onClick={() => navigate(`/services/${s.id}`)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center justify-between group ${
                    isActive 
                      ? 'bg-brand-blue text-white shadow-md' 
                      : 'text-brand-black hover:bg-brand-light'
                  }`}
                >
                  <span className="font-bold text-sm">{s.title}</span>
                  {isActive && <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />}
                </button>

                {/* Sub Services */}
                <AnimatePresence>
                  {isActive && s.subServices && (
                    <motion.initial
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden mt-1 ml-4 space-y-1"
                    >
                      {s.subServices.map(sub => {
                        const isSubActive = sub.id === subServiceId;
                        return (
                          <button
                            key={sub.id}
                            onClick={() => navigate(`/services/${s.id}/${sub.id}`)}
                            className={`w-full text-left px-4 py-2 rounded-lg text-xs transition-all ${
                              isSubActive
                                ? 'bg-brand-blue/10 text-brand-blue font-bold border border-brand-blue/20'
                                : 'text-gray-500 hover:text-brand-black hover:bg-gray-50'
                            }`}
                          >
                            {sub.title}
                          </button>
                        );
                      })}
                    </motion.initial>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* On-page quick nav */}
        <div className="mt-12">
          <h4 className="font-mono text-[10px] text-brand-muted uppercase tracking-widest font-bold mb-4">Page Architecture</h4>
          <div className="space-y-2 border-l-2 border-gray-100 ml-2 pl-4">
            <a href="#hero" className="block text-xs text-brand-muted hover:text-brand-blue font-semibold">System Overview</a>
            {displayData.benchmarks && <a href="#benchmarks" className="block text-xs text-brand-muted hover:text-brand-blue font-semibold">Certified Benchmarks</a>}
            {displayData.architectureTabs && <a href="#architecture" className="block text-xs text-brand-muted hover:text-brand-blue font-semibold">Operational Architecture</a>}
            {displayData.advantages && <a href="#advantages" className="block text-xs text-brand-muted hover:text-brand-blue font-semibold">Primary Advantages</a>}
            {displayData.process && <a href="#matrix" className="block text-xs text-brand-muted hover:text-brand-blue font-semibold">Standard SOP Matrix</a>}
            {displayData.featureCapsules && <a href="#capsules" className="block text-xs text-brand-muted hover:text-brand-blue font-semibold">Feature Capsules</a>}
            {displayData.pricing && <a href="#pricing" className="block text-xs text-brand-muted hover:text-brand-blue font-semibold">Investment Arrays</a>}
          </div>
        </div>
      </div>
    </div>
  );

  // Right Sidebar
  const renderRightPanel = () => (
    <div className="w-[340px] flex-shrink-0 bg-brand-light h-[calc(100vh-80px)] sticky top-[80px] overflow-y-auto no-scrollbar p-6 border-l border-gray-200">
      
      {/* Live Stats Box */}
      <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm mb-6">
        <h4 className="font-mono text-[9px] uppercase tracking-widest text-[#a1a1aa] font-bold mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          Live Module Status
        </h4>
        <div className="space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-gray-50">
            <span className="text-xs text-gray-500 font-semibold">Current Bandwidth</span>
            <span className="text-xs font-mono font-bold text-brand-black bg-gray-100 px-2 py-0.5 rounded">High Capacity</span>
          </div>
          <div className="flex justify-between items-center pb-3 border-b border-gray-50">
            <span className="text-xs text-gray-500 font-semibold">Setup Latency</span>
            <span className="text-xs font-mono font-bold text-brand-blue">4-7 Days</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-500 font-semibold">ROI Consistency</span>
            <span className="text-xs font-mono font-bold text-green-600">94.2%</span>
          </div>
        </div>
      </div>

      {/* Pricing Quick View */}
      {displayData.pricing && (
        <div className="space-y-4 mb-8" id="pricing">
          <h4 className="font-display font-bold text-lg">Acquisition Plans</h4>
          {displayData.pricing.map((plan, i) => (
            <div key={i} className={`p-5 rounded-xl border bg-white ${plan.isPopular ? 'border-brand-blue shadow-md' : 'border-gray-200'}`}>
              <div className="flex justify-between items-start mb-2">
                <span className="font-bold text-sm">{plan.name}</span>
                {plan.isPopular && <span className="text-[8px] uppercase tracking-wider font-bold bg-brand-blue text-white px-2 py-0.5 rounded">Optimal</span>}
              </div>
              <div className="flex items-baseline gap-1 mb-3">
                <span className="font-display font-black text-2xl text-brand-blue">{plan.price}</span>
                <span className="font-mono text-[10px] text-gray-400">/{plan.billing}</span>
              </div>
              <ul className="space-y-1">
                {plan.features.slice(0, 3).map((f, idx) => (
                  <li key={idx} className="text-[10px] sm:text-xs text-gray-600 flex items-start gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-brand-blue mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Testimonials mini */}
      <div className="mb-6">
        <h4 className="font-display font-bold text-lg mb-4">Confirmed Success</h4>
        <div className="bg-brand-black text-white p-5 rounded-xl relative overflow-hidden group cursor-pointer hover:shadow-lg transition-all">
          <div className="absolute inset-0 bg-brand-blue/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex gap-1 mb-3">
            {[1,2,3,4,5].map(i => <Target key={i} className="w-3 h-3 text-brand-blue" />)}
          </div>
          <p className="text-xs leading-relaxed italic mb-4 text-gray-300">
            "{AGENCY_TESTIMONIALS[0].content}"
          </p>
          <div className="flex items-center gap-3 border-t border-white/10 pt-3">
            <img src={AGENCY_TESTIMONIALS[0].avatarUrl} alt="" className="w-7 h-7 rounded-full" />
            <div>
              <p className="text-[10px] font-bold">{AGENCY_TESTIMONIALS[0].name}</p>
              <p className="text-[9px] text-brand-blue font-mono">{AGENCY_TESTIMONIALS[0].company}</p>
            </div>
          </div>
        </div>
      </div>

      <Link to="/contact" className="block sticky bottom-6">
        <Button variant="solid" className="w-full shadow-lg shadow-brand-blue/20">
          Initiate Infrastructure
        </Button>
      </Link>
    </div>
  );

  return (
    <div className="flex bg-[#fafafa] min-h-screen pt-20">
      
      {/* Left Navigation */}
      {renderSidebar()}

      {/* Center Main Content Area */}
      <div className="flex-1 bg-white min-h-[calc(100vh-80px)] w-full overflow-y-auto no-scrollbar scroll-smooth p-8 lg:p-16 relative">
        <div className="max-w-4xl mx-auto space-y-24 pb-32">
          
          {/* HERO */}
          <div id="hero" className="pt-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-blue/10 text-brand-blue rounded border border-brand-blue/10 font-mono text-[10px] font-bold uppercase tracking-widest mb-6">
                <span>Enterprise Service View</span>
              </div>
              <h1 className="font-display font-extrabold text-5xl sm:text-6xl text-brand-black leading-[1.1] mb-6 tracking-tight">
                {displayData.title}
              </h1>
              <p className="font-sans text-xl sm:text-2xl text-gray-500 leading-relaxed mb-10 border-l-4 border-brand-blue pl-6 py-2">
                {displayData.overview || displayData.shortDescription}
              </p>

              {/* Animated Metrics Strip */}
              {displayData.metrics && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {displayData.metrics.map((m, i) => (
                    <div key={i} className="bg-brand-light border border-gray-100 p-5 rounded-2xl flex flex-col justify-center items-center text-center">
                      <span className="font-display font-black text-3xl sm:text-4xl text-brand-blue mb-1">{m.value}</span>
                      <span className="font-mono text-[9px] uppercase tracking-wider font-bold text-gray-500">{m.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>

          {/* BENCHMARKS */}
          {displayData.benchmarks && (
            <div id="benchmarks" className="p-8 sm:p-10 bg-brand-black text-white rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 blur-[100px] rounded-full pointer-events-none" />
              <div className="relative z-10">
                <h3 className="font-display font-bold text-2xl mb-8 flex items-center gap-3">
                  <Target className="w-6 h-6 text-brand-blue" />
                  Certified Benchmarks
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                  {displayData.benchmarks.map((bm, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                        <span className="font-mono text-[10px] text-brand-blue font-bold">0{i+1}</span>
                      </div>
                      <span className="font-semibold text-sm">{bm}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* OPERATIONAL ARCHITECTURE TABS */}
          {displayData.architectureTabs && (
            <div id="architecture" className="scroll-mt-32">
              <span className="font-mono text-[10px] text-brand-blue font-bold tracking-widest uppercase mb-3 block">Operational Architecture</span>
              <h3 className="font-display font-bold text-3xl sm:text-4xl mb-8">System Engineering</h3>
              
              <div className="border border-gray-200 rounded-3xl overflow-hidden bg-white shadow-sm flex flex-col md:flex-row min-h-[400px]">
                {/* Tabs selection */}
                <div className="md:w-1/3 border-b md:border-b-0 md:border-r border-gray-200 bg-[#fafafa]">
                  {displayData.architectureTabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full text-left p-6 border-b border-gray-100 transition-all font-semibold ${
                        activeTab === tab.id 
                          ? 'bg-white text-brand-blue border-l-4 !border-l-brand-blue' 
                          : 'text-gray-500 hover:bg-gray-50 border-l-4 border-l-transparent'
                      }`}
                    >
                      {tab.title}
                    </button>
                  ))}
                </div>
                {/* Tab Content */}
                <div className="md:w-2/3 p-8 sm:p-12 bg-white relative">
                  <AnimatePresence mode="wait">
                    {displayData.architectureTabs.map((tab) => (
                      activeTab === tab.id && (
                        <motion.div
                          key={tab.id}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="flex flex-col h-full"
                        >
                          <div className="w-12 h-12 bg-brand-blue/10 rounded-xl flex items-center justify-center mb-6">
                            <Layers className="w-6 h-6 text-brand-blue" />
                          </div>
                          <h4 className="font-display font-bold text-2xl mb-4">{tab.title}</h4>
                          <p className="font-sans text-gray-600 leading-relaxed text-lg mb-8">
                            {tab.content}
                          </p>
                          <div className="mt-auto h-32 rounded-xl bg-gray-50 border border-gray-100 border-dashed flex items-center justify-center text-gray-400 font-mono text-xs overflow-hidden relative">
                            {/* Simulated diagram animation */}
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 pointer-events-none" />
                            <motion.div animate={{ backgroundPosition: ['0px 0px', '20px 20px'] }} transition={{ repeat: Infinity, duration: 2, ease: 'linear' }} className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-blue/5 to-transparent bg-[length:200%_100%]" />
                            [ Interactive Architecture Diagram: {tab.diagram} ]
                          </div>
                        </motion.div>
                      )
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          )}

          {/* PRIMARY ADVANTAGES ACCORDION / EXPANDABLE */}
          {displayData.advantages && (
            <div id="advantages" className="scroll-mt-32">
              <span className="font-mono text-[10px] text-brand-blue font-bold tracking-widest uppercase mb-3 block">Proprietary Edges</span>
              <h3 className="font-display font-bold text-3xl sm:text-4xl mb-8">Primary Advantages</h3>
              
              <div className="space-y-4">
                {displayData.advantages.map((adv, idx) => {
                  const isOpen = activeAdvantage === idx;
                  return (
                    <div key={idx} className={`border rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'border-brand-blue bg-white shadow-md' : 'border-gray-200 bg-brand-light'}`}>
                      <button
                        onClick={() => setActiveAdvantage(isOpen ? -1 : idx)}
                        className="w-full text-left p-6 flex justify-between items-center"
                      >
                        <span className="font-display font-bold text-lg sm:text-xl">{adv.title}</span>
                        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isOpen ? 'rotate-180 text-brand-blue' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: 'auto' }}
                            exit={{ height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="p-6 pt-0 border-t border-gray-50 flex flex-col md:flex-row gap-8">
                              <div className="md:w-1/2 space-y-6">
                                <div>
                                  <span className="font-mono text-[9px] uppercase tracking-widest font-bold text-gray-400 block mb-2">Benefits</span>
                                  <ul className="space-y-2">
                                    {adv.benefits.map((b, i) => (
                                      <li key={i} className="flex gap-2 text-sm text-gray-700">
                                        <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" /> {b}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                                <div className="bg-brand-blue/5 border border-brand-blue/10 p-4 rounded-xl">
                                  <span className="font-mono text-[9px] uppercase tracking-widest font-bold text-brand-blue block mb-1">Impact Event</span>
                                  <span className="font-display font-bold text-xl text-brand-black">{adv.metrics}</span>
                                </div>
                              </div>
                              <div className="md:w-1/2 space-y-6">
                                <div>
                                  <span className="font-mono text-[9px] uppercase tracking-widest font-bold text-gray-400 block mb-2">Workflow</span>
                                  <p className="text-sm text-gray-600 font-mono tracking-tight leading-relaxed p-3 bg-gray-50 rounded-lg border border-gray-100">{adv.workflow}</p>
                                </div>
                                <div>
                                  <span className="font-mono text-[9px] uppercase tracking-widest font-bold text-gray-400 block mb-2">Real-World Execution</span>
                                  <p className="text-sm text-gray-700">{adv.examples}</p>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STANDARD SOP MATRIX (TIMELINE) */}
          {displayData.process && (
            <div id="matrix" className="scroll-mt-32">
              <span className="font-mono text-[10px] text-brand-blue font-bold tracking-widest uppercase mb-3 block">Execution Logic</span>
              <h3 className="font-display font-bold text-3xl sm:text-4xl mb-8">Standard SOP Matrix</h3>

              <div className="flex flex-col md:flex-row gap-6 h-full">
                {/* Timeline Selector */}
                <div className="md:w-1/3 space-y-2 relative border-l border-gray-200 ml-4 pl-6">
                  {displayData.process.map((p, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveProcess(idx)}
                      className={`w-full text-left p-4 rounded-xl transition-all relative group ${
                        activeProcess === idx 
                          ? 'bg-brand-black text-white shadow-lg' 
                          : 'bg-white border border-gray-100 hover:border-brand-blue/30'
                      }`}
                    >
                      {/* Timeline dot */}
                      <div className={`absolute top-1/2 -left-[31px] w-4 h-4 rounded-full border-2 transform -translate-y-1/2 transition-colors ${activeProcess === idx ? 'bg-brand-blue border-brand-blue' : 'bg-white border-gray-300'}`} />
                      
                      <span className={`font-mono text-[9px] uppercase tracking-widest font-bold block mb-1 ${activeProcess === idx ? 'text-gray-400' : 'text-brand-blue'}`}>
                        Phase {p.step || idx + 1}
                      </span>
                      <span className="font-bold text-sm block">{p.title}</span>
                    </button>
                  ))}
                </div>

                {/* Timeline Detail View */}
                <div className="md:w-2/3">
                  <AnimatePresence mode="wait">
                    {displayData.process.map((p, idx) => (
                      activeProcess === idx && (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="bg-brand-light border border-gray-200 rounded-3xl p-8 sm:p-10 h-full"
                        >
                          <div className="inline-flex px-3 py-1 bg-white text-xs font-mono font-bold uppercase tracking-widest rounded shadow-sm mb-6 border border-gray-100">
                            Objective // {p.objective || 'Execution'}
                          </div>
                          
                          <h4 className="font-display font-bold text-2xl mb-4">{p.title}</h4>
                          <p className="text-gray-600 mb-8 leading-relaxed">{p.desc}</p>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white p-4 rounded-xl border border-gray-100">
                              <span className="block text-[9px] font-mono text-gray-400 uppercase font-bold tracking-wider mb-2">Deliverables</span>
                              <span className="text-sm font-semibold">{p.deliverables || 'Standard outputs'}</span>
                            </div>
                            <div className="bg-white p-4 rounded-xl border border-gray-100">
                              <span className="block text-[9px] font-mono text-gray-400 uppercase font-bold tracking-wider mb-2">Target KPI</span>
                              <span className="text-sm font-bold text-brand-blue">{p.kpiTarget || 'Scale'}</span>
                            </div>
                            <div className="bg-white p-4 rounded-xl border border-gray-100">
                              <span className="block text-[9px] font-mono text-gray-400 uppercase font-bold tracking-wider mb-2">Tools Deployed</span>
                              <span className="text-sm font-semibold">{p.tools || 'Internal Stack'}</span>
                            </div>
                            <div className="bg-brand-blue text-white p-4 rounded-xl border border-brand-blue/20">
                              <span className="block text-[9px] font-mono text-blue-200 uppercase font-bold tracking-wider mb-2">Outcome Limit</span>
                              <span className="text-sm font-bold">{p.expectedOutcomes || 'Profitability'}</span>
                            </div>
                          </div>
                        </motion.div>
                      )
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          )}

          {/* FEATURE CAPSULES */}
          {displayData.featureCapsules && (
            <div id="capsules" className="scroll-mt-32">
              <span className="font-mono text-[10px] text-brand-blue font-bold tracking-widest uppercase mb-3 block">Deployment Plugins</span>
              <h3 className="font-display font-bold text-3xl sm:text-4xl mb-8">Feature Capsules</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {displayData.featureCapsules.map((fc, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveCapsule(idx)}
                    className={`text-left p-5 rounded-2xl relative overflow-hidden transition-all ${
                      activeCapsule === idx 
                        ? 'bg-brand-black text-white shadow-xl scale-105 z-10' 
                        : 'bg-white border border-gray-200 hover:border-brand-blue/40'
                    }`}
                  >
                    <span className={`font-mono text-[10px] font-bold uppercase tracking-widest block mb-2 ${activeCapsule === idx ? 'text-brand-blue' : 'text-gray-400'}`}>
                      Capsule /0{idx + 1}
                    </span>
                    <span className="font-display font-bold text-lg block">{fc.title}</span>
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {displayData.featureCapsules.map((fc, idx) => (
                  activeCapsule === idx && (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm flex flex-col md:flex-row gap-8"
                    >
                      <div className="md:w-1/2">
                        <h4 className="font-display font-bold text-2xl mb-4">{fc.title}</h4>
                        <p className="text-gray-600 mb-6">{fc.desc}</p>
                        <div className="p-4 bg-brand-light rounded-xl border border-gray-100">
                          <span className="block text-[9px] font-mono text-brand-blue uppercase font-bold tracking-wider mb-2">Technical Explanation</span>
                          <p className="text-sm text-gray-700 leading-relaxed font-mono tracking-tight">{fc.techExplanation}</p>
                        </div>
                      </div>
                      <div className="md:w-1/2 flex flex-col gap-4">
                        <div className="p-5 border border-gray-100 rounded-2xl">
                          <span className="block text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-1">Optimal Use Cases</span>
                          <span className="text-base font-semibold">{fc.useCases}</span>
                        </div>
                        <div className="p-5 border border-gray-100 rounded-2xl">
                          <span className="block text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-1">Expected Results</span>
                          <span className="text-base font-semibold">{fc.expectedResults}</span>
                        </div>
                        <div className="p-5 bg-brand-blue text-white rounded-2xl relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none" />
                          <span className="block text-[10px] text-blue-200 uppercase font-bold tracking-wider mb-1">Performance Impact</span>
                          <span className="text-2xl font-display font-black tracking-tight">{fc.impact}</span>
                        </div>
                      </div>
                    </motion.div>
                  )
                ))}
              </AnimatePresence>
            </div>
          )}

          {/* FAQs (if deeply nested) */}
          {displayData.faqs && (
            <div className="pt-8 border-t border-gray-100">
               <h3 className="font-display font-bold text-2xl mb-6">Execution FAQs</h3>
               <div className="space-y-3">
                 {displayData.faqs.map((faq, idx) => {
                   const isOpen = activeFaq === idx;
                   return (
                     <div key={idx} className="border border-gray-200 rounded-xl bg-white overflow-hidden">
                       <button onClick={() => toggleFaq(idx)} className="w-full text-left p-5 flex justify-between items-center bg-white">
                         <span className="font-bold text-sm">{faq.q}</span>
                         <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180 text-brand-blue' : ''}`} />
                       </button>
                       <AnimatePresence>
                         {isOpen && (
                           <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                             <div className="p-5 pt-0 text-sm text-gray-600 leading-relaxed border-t border-gray-50 bg-brand-light">
                               {faq.a}
                             </div>
                           </motion.div>
                         )}
                       </AnimatePresence>
                     </div>
                   )
                 })}
               </div>
            </div>
          )}

        </div>
      </div>

      {/* Right Navigation */}
      {renderRightPanel()}

    </div>
  );
}
