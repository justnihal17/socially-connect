import React from 'react';
import { motion } from 'motion/react';
import { servicesData } from './ServiceData';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function ServicesAdvanced() {
  const navigate = useNavigate();

  return (
    <div className="bg-brand-light min-h-screen pt-24 pb-16 text-brand-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <span className="text-brand-blue font-mono font-bold tracking-widest uppercase text-sm mb-3 block">
            Capabilities
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight mb-4">
            Services & Solutions
          </h2>
          <p className="font-sans text-brand-muted text-lg">
            Explore our sophisticated multi-channel architectures and interactive modules.
          </p>
        </div>

        {/* 4-Column Grid of Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service) => {
            const Icon = service.icon;
            
            return (
              <motion.div
                key={service.id}
                whileHover={{ y: -5 }}
                className="bg-white border border-gray-100 p-8 rounded-2xl cursor-pointer hover:shadow-xl hover:border-brand-blue/30 transition-all duration-300 group flex flex-col h-full"
                onClick={() => navigate(`/services/${service.id}`)}
              >
                <div className="w-12 h-12 bg-brand-light rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-blue/10 transition-colors">
                  <Icon className="w-6 h-6 text-brand-blue" />
                </div>
                <h3 className="font-display font-bold text-xl mb-3">{service.title}</h3>
                <p className="font-sans text-sm text-brand-muted mb-8 flex-grow">
                  {service.shortDescription}
                </p>
                <div className="mt-auto flex items-center text-brand-blue font-bold text-xs uppercase tracking-wider group-hover:gap-2 transition-all">
                  <span>Explore Module</span>
                  <ArrowRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
