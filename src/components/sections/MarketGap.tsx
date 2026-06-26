import { motion } from 'motion/react';
import { Eye, EyeOff, CheckCircle2, XCircle } from 'lucide-react';

export default function MarketGap() {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <h2 className="text-sm uppercase tracking-[0.3em] text-primary-purple font-bold mb-4">The Invisible Gap</h2>
          <h3 className="text-4xl lg:text-6xl font-bold font-display tracking-tight mb-8">
            The best doctors are often the least visible online.
          </h3>
          <p className="text-xl text-text-gray max-w-2xl mx-auto">
            While you're mastering your craft, average practitioners are mastering attention. 
            AMO closes that gap, giving your expertise the visibility it deserves.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* The Expert (Invisible) */}
            <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative p-12 rounded-[40px] border-2 border-dashed border-lavender/50 group"
            >
                <div className="absolute -top-6 -left-6 bg-lavender/30 p-4 rounded-2xl group-hover:bg-lavender/50 transition-colors">
                    <EyeOff className="w-8 h-8 text-text-gray" />
                </div>
                
                <div className="space-y-8">
                    <div className="flex items-center gap-4 opacity-50">
                        <div className="w-16 h-16 rounded-full bg-gray-200" />
                        <div className="space-y-2 flex-1">
                            <div className="h-4 w-1/2 bg-gray-200 rounded" />
                            <div className="h-3 w-1/4 bg-gray-200 rounded" />
                        </div>
                    </div>
                    
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 text-text-gray">
                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                            <span className="font-medium">World-class clinical skill</span>
                        </div>
                        <div className="flex items-center gap-3 text-text-gray">
                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                            <span className="font-medium">Elite education & pedigree</span>
                        </div>
                        <div className="flex items-center gap-3 text-red-400">
                            <XCircle className="w-5 h-5" />
                            <span className="font-bold underline">Virtually invisible to patients</span>
                        </div>
                    </div>
                    
                    <div className="pt-8 text-center">
                        <span className="text-text-gray/50 uppercase tracking-widest text-xs font-bold">Losing Market Share Daily</span>
                    </div>
                </div>
            </motion.div>

            {/* The Dominator (Visible) - With AMO */}
            <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative p-12 rounded-[40px] bg-primary-purple text-white shadow-2xl shadow-primary-purple/20 overflow-hidden"
            >
                {/* Background Sparkle */}
                <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-1/2 -right-1/2 w-full h-full bg-white/5 blur-[100px] rounded-full" 
                />
                
                <div className="absolute -top-6 -right-6 bg-white/20 p-4 rounded-2xl backdrop-blur-lg">
                    <Eye className="w-8 h-8" />
                </div>
                
                <div className="relative z-10 space-y-8">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-white/20 border border-white/30 flex items-center justify-center">
                            <CheckCircle2 className="w-8 h-8" />
                        </div>
                        <div className="space-y-2 flex-1">
                            <div className="h-4 w-1/2 bg-white/40 rounded" />
                            <div className="h-3 w-1/4 bg-white/20 rounded" />
                        </div>
                    </div>
                    
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <CheckCircle2 className="w-5 h-5 text-white" />
                            <span className="font-medium">Supreme digital authority</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <CheckCircle2 className="w-5 h-5 text-white" />
                            <span className="font-medium">Premium patient inquiries only</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <CheckCircle2 className="w-5 h-5 text-white" />
                            <span className="font-bold">Total market dominance</span>
                        </div>
                    </div>
                    
                    <div className="pt-8 text-center">
                        <span className="text-white/60 uppercase tracking-widest text-xs font-bold">The Elite Standard</span>
                    </div>
                </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
}
