import { motion } from 'motion/react';
import Button from '@/src/components/ui/Button';
import { Play, Shield, Sparkles, UserCheck, TrendingUp } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden">
      {/* Mesh Gradient Background */}
      <div className="absolute top-0 right-0 w-2/3 h-2/3 bg-radial from-primary-purple/10 to-transparent blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-radial from-lavender/20 to-transparent blur-3xl -z-10" />
      
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 bg-lavender/30 text-primary-purple px-4 py-1.5 rounded-full text-sm font-semibold mb-6 border border-lavender/50">
            <Sparkles className="w-4 h-4" />
            <span>AI Authority System v4.0</span>
          </div>
          
          <div className="relative group">
            <h1 className="text-5xl lg:text-7xl font-bold font-display leading-[1.05] tracking-tight mb-6">
              You Heal Patients.<br />
              <span className="text-primary-purple">We Build Your Authority.</span>
            </h1>
            
            {/* Relatable Interest Element */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="hidden lg:flex absolute -right-32 top-0 flex-col gap-3 glass-card p-4 rounded-2xl border-primary-purple/20 shadow-xl max-w-[180px] rotate-3 hover:rotate-0 transition-transform cursor-pointer"
            >
              <div className="flex items-center gap-2 text-green-600 font-bold text-xs uppercase tracking-wider">
                <TrendingUp className="w-4 h-4" />
                <span>The 1-Hour ROI</span>
              </div>
              <p className="text-[11px] text-text-gray font-medium leading-tight">
                "Record once a month, booked for 3 months. Simple."
              </p>
              <div className="flex -space-x-2 mt-1">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-lavender flex items-center justify-center text-[8px] font-bold">
                    DR
                  </div>
                ))}
                <div className="w-6 h-6 rounded-full border-2 border-white bg-primary-purple text-white flex items-center justify-center text-[8px] font-bold">
                  +12
                </div>
              </div>
            </motion.div>
          </div>
          
          <p className="text-xl text-text-gray mb-10 leading-relaxed max-w-xl">
            The AI-powered healthcare growth engine that turns your expertise into patient trust, 
            premium positioning, and predictable growth.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-12">
            <Button 
              size="xl" 
              variant="primary"
              href="https://calendly.com/avinaxh05/ai-clone-walkthrough"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book Strategy Call
            </Button>
            <Button size="xl" variant="secondary" icon={<Play className="w-5 h-5 fill-primary-purple" />}>
              Watch Demo
            </Button>
          </div>
          
          <div className="flex flex-wrap items-center gap-8 text-sm font-medium text-text-gray/70">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-green-500" />
              <span>HIPAA Friendly</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary-purple" />
              <span>AI Assisted</span>
            </div>
            <div className="flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-blue-500" />
              <span>Built For Specialists</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-orange-500" />
              <span>Done-For-You System</span>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          {/* Dashboard Mockup Shadow */}
          <div className="absolute inset-0 bg-primary-purple/10 blur-[120px] rounded-full -z-10" />
          
          <div className="relative glass-card rounded-3xl p-8 aspect-square flex items-center justify-center border-white/40 overflow-hidden">
             {/* Fake Analytics Grid */}
             <div className="grid grid-cols-2 gap-4 w-full h-full opacity-40">
                <div className="bg-lavender/20 rounded-2xl animate-pulse" />
                <div className="bg-primary-purple/10 rounded-2xl animate-pulse delay-75" />
                <div className="bg-primary-purple/5 rounded-2xl animate-pulse delay-150" />
                <div className="bg-lavender/10 rounded-2xl animate-pulse delay-200" />
             </div>
             
             {/* Floating UI Elements */}
             <motion.div 
               animate={{ y: [0, -20, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-[10%] left-[5%] glass-card p-4 rounded-2xl shadow-xl border-white/50 w-48"
             >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-green-500/20 text-green-600 flex items-center justify-center">
                    <UserCheck className="w-4 h-4" />
                  </div>
                  <div className="text-xs font-semibold">New Lead: Premium</div>
                </div>
                <div className="h-2 w-full bg-lavender/30 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "85%" }}
                    transition={{ duration: 2, delay: 0.5 }}
                    className="h-full bg-green-500" 
                  />
                </div>
             </motion.div>
             
             <motion.div 
               animate={{ y: [0, 20, 0] }}
               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
               className="absolute bottom-[10%] right-[5%] glass-card p-4 rounded-2xl shadow-xl border-white/50 w-56"
             >
                <div className="text-sm font-bold mb-1">Clinic Growth</div>
                <div className="text-2xl font-display text-primary-purple font-bold">+240%</div>
                <div className="flex gap-1 mt-2 h-12 items-end">
                   {[40, 70, 45, 90, 65, 80, 100].map((h, i) => (
                     <div key={i} className="flex-1 bg-primary-purple/30 rounded-t-sm" style={{ height: `${h}%` }} />
                   ))}
                </div>
             </motion.div>

             <motion.div 
               animate={{ scale: [1, 1.05, 1] }}
               transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-[40%] right-[-5%] glass-card p-4 rounded-2xl shadow-2xl border-white/50 w-40"
             >
                <div className="text-[10px] uppercase tracking-wider text-text-gray font-bold mb-1">AI Content Gen</div>
                <div className="space-y-2">
                  <div className="h-1.5 w-full bg-lavender/30 rounded-full" />
                  <div className="h-1.5 w-2/3 bg-lavender/30 rounded-full" />
                  <div className="h-1.5 w-5/6 bg-lavender/30 rounded-full text-right" />
                </div>
             </motion.div>

             <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Sparkles className="w-20 h-20 text-primary-purple opacity-20 mb-4" />
                <div className="text-sm font-semibold text-primary-purple/60 uppercase tracking-[0.2em]">Authority Engine</div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
