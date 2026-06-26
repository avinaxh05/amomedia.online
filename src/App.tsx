/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useMotionValue, useSpring } from 'motion/react';
import { useEffect } from 'react';
import Navbar from '@/src/components/sections/Navbar';
import Hero from '@/src/components/sections/Hero';
import AuthorityEngine from '@/src/components/sections/AuthorityEngine';
import ROICalculator from '@/src/components/sections/ROICalculator';
import Testimonials from '@/src/components/sections/Testimonials';
import WhyChooseAMO from '@/src/components/sections/WhyChooseAMO';
import MarketGap from '@/src/components/sections/MarketGap';
import Transformation from '@/src/components/sections/Transformation';
import CTA from '@/src/components/sections/CTA';
import Footer from '@/src/components/sections/Footer';

export default function App() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 400);
      mouseY.set(e.clientY - 400);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="relative min-h-screen">
      {/* Premium Mouse Follow Glow */}
      <motion.div
        style={{
          x: springX,
          y: springY,
        }}
        className="fixed top-0 left-0 w-[800px] h-[800px] bg-primary-purple/5 rounded-full blur-[120px] pointer-events-none z-0 hidden lg:block"
      />

      <Navbar />
      
      <main>
        <Hero />
        <AuthorityEngine />
        <WhyChooseAMO />
        <Transformation />
        <MarketGap />
        <Testimonials />
        <ROICalculator />
        <CTA />
      </main>

      <Footer />
      
      {/* Sticky Mobile CTA */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%]">
         <motion.button
            whileTap={{ scale: 0.95 }}
            className="w-full bg-primary-purple text-white py-4 rounded-2xl font-bold shadow-2xl flex items-center justify-center gap-2"
         >
            Book Strategy Call
         </motion.button>
      </div>
    </div>
  );
}

