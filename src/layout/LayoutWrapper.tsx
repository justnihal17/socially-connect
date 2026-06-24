import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollToTop } from '../components/ui/ScrollToTop';
import { DrawerProvider } from '../context/DrawerContext';

interface LayoutWrapperProps {
  children: React.ReactNode;
}

export function LayoutWrapper({ children }: LayoutWrapperProps) {
  const { pathname } = useLocation();

  // Scroll back to the absolute top of the page whenever a route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <DrawerProvider>
      <div className="min-h-screen bg-brand-light text-brand-black flex flex-col justify-between selection:bg-brand-blue selection:text-white">
        {/* Decorative Global Background Noise/Aurora Mesh */}
        <div className="fixed inset-0 bg-grid-light opacity-50 pointer-events-none z-0" />
        <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-blue/3 blur-[120px] pointer-events-none z-0" />
        <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brand-blue/2 blur-[120px] pointer-events-none z-0" />

        {/* Global Embedded Sticky Navbar Header */}
        <Navbar />

        {/* Primary Inner Routed Stage */}
        <main className="flex-grow pt-24 md:pt-28 relative z-10 w-full overflow-hidden">
          {children}
        </main>

        {/* Circular Dynamic Scroll Indicator and Button */}
        <ScrollToTop />

        {/* Global Large Footer Section */}
        <Footer />
      </div>
    </DrawerProvider>
  );
}
