import { motion } from 'motion/react';
import Button from '@/src/components/ui/Button';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-32 bg-soft-black relative overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
         {[...Array(20)].map((_, i) => (
           <motion.div
             key={i}
             initial={{ opacity: 0, scale: 0 }}
             animate={{ 
               opacity: [0, 0.5, 0], 
               scale: [0, 1, 0],
               x: Math.random() * 2000 - 1000,
               y: Math.random() * 1000 - 500
             }}
             transition={{ 
               duration: Math.random() * 5 + 5, 
               repeat: Infinity,
               delay: Math.random() * 5
             }}
             className="absolute top-1/2 left-1/2 w-2 h-2 bg-primary-purple rounded-full blur-sm"
           />
         ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-[60px] p-12 md:p-24 text-center border-white/10 bg-white/5 backdrop-blur-3xl overflow-hidden relative"
        >
          {/* Animated Gradient Border Overlay */}
          <div className="absolute inset-0 border-4 border-transparent bg-linear-to-r from-primary-purple via-lavender to-primary-purple opacity-20 -z-10 animate-gradient" />
          
          <div className="inline-flex items-center gap-2 bg-primary-purple/20 text-lavender px-6 py-2 rounded-full text-sm font-bold mb-8 border border-white/10">
            <Sparkles className="w-4 h-4" />
            <span>Limited Partnerships for 2026</span>
          </div>
          
          <h2 className="text-5xl lg:text-8xl font-bold font-display tracking-tight text-white mb-8 leading-[1.1]">
             Own Your City Before <br />
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-purple to-secondary-purple">Someone Else Does.</span>
          </h2>
          
          <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            AMO partners with a limited number of specialists in each region to ensure 
            complete aesthetic and clinical dominance.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button 
              size="xl" 
              variant="primary" 
              className="py-6 px-12 group"
              href="https://calendly.com/avinaxh05/ai-clone-walkthrough"
              target="_blank"
              rel="noopener noreferrer"
            >
               Apply For Private Access
               <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </Button>
          </div>
          
          <div className="mt-16 flex flex-wrap justify-center items-center gap-x-12 gap-y-6 text-white/40 text-sm font-bold uppercase tracking-[0.2em]">
             <span>Priority Onboarding</span>
             <span className="w-2 h-2 bg-primary-purple rounded-full" />
             <span>AI Strategy Suite</span>
             <span className="w-2 h-2 bg-primary-purple rounded-full" />
             <span>Clinical DNA Extraction</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
