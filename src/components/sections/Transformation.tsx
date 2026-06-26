import { motion } from 'motion/react';
import { XCircle, CheckCircle2, AlertTriangle, ShieldCheck, Heart, User, Instagram } from 'lucide-react';

export default function Transformation() {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-display tracking-tight mb-6">
              From "Cringe" to <span className="text-primary-purple">Authority</span>
            </h2>
            <p className="text-lg text-text-gray">
              We bridge the gap between medical expertise and modern digital consumption. 
              No trends, no dancing—just pure clinical value.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 max-w-5xl mx-auto items-center">
          {/* Before Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3 text-red-500 font-bold uppercase tracking-widest text-sm">
              <XCircle className="w-5 h-5" />
              <span>The Before (Typical Agency)</span>
            </div>
            
            <div className="relative group">
              <div className="absolute inset-0 bg-red-500/5 blur-3xl rounded-full -z-10 group-hover:bg-red-500/10 transition-colors" />
              
              {/* Phone Mockup (Before) */}
              <div className="w-[300px] h-[600px] bg-soft-black rounded-[50px] p-4 mx-auto border-[8px] border-text-gray/20 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-soft-black rounded-b-2xl z-20" />
                
                <div className="h-full bg-white flex flex-col pt-8">
                  {/* Fake Instagram Interface */}
                  <div className="px-4 py-3 flex items-center justify-between border-b border-lavender/30">
                    <span className="text-sm font-bold">dr_smith_77</span>
                    <div className="flex gap-4">
                        <div className="w-5 h-5 rounded border-2 border-soft-black/20" />
                        <div className="w-5 h-5 rounded-full border-2 border-soft-black/20" />
                    </div>
                  </div>
                  
                  <div className="p-4 flex-1 overflow-y-auto bg-slate-50">
                    {/* Header Info */}
                    <div className="flex items-center gap-6 mb-4">
                        <div className="w-20 h-20 rounded-full bg-slate-200 flex items-center justify-center">
                            <User className="w-10 h-10 text-slate-400" />
                        </div>
                        <div className="flex-1 flex justify-around text-center">
                            <div>
                                <div className="text-sm font-bold">42</div>
                                <div className="text-[10px] text-text-gray">Posts</div>
                            </div>
                            <div>
                                <div className="text-sm font-bold">128</div>
                                <div className="text-[10px] text-text-gray">Followers</div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Bio */}
                    <div className="space-y-1 mb-6">
                        <div className="text-xs font-bold text-soft-black">Dr. J. Smith</div>
                        <div className="text-xs text-text-gray">Helping you stay healthy! 🍎 | Love hiking 🥾 | DM for questions.</div>
                    </div>

                    {/* Low Quality Grid */}
                    <div className="grid grid-cols-3 gap-1">
                        {Array.from({ length: 9 }).map((_, i) => (
                            <div key={i} className="aspect-square bg-slate-200 flex items-center justify-center">
                                {i % 2 === 0 ? <AlertTriangle className="w-4 h-4 text-orange-400/50" /> : <div className="w-full h-full bg-slate-300/30" />}
                            </div>
                        ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Red List */}
              <ul className="mt-8 space-y-4 text-sm font-medium text-text-gray max-w-[300px] mx-auto">
                <li className="flex gap-3">
                  <XCircle className="w-5 h-5 text-red-400 shrink-0" />
                  <span>Generic "Engagement" Posts</span>
                </li>
                <li className="flex gap-3">
                  <XCircle className="w-5 h-5 text-red-400 shrink-0" />
                  <span>Unprofessional Stock Videos</span>
                </li>
                <li className="flex gap-3">
                  <XCircle className="w-5 h-5 text-red-400 shrink-0" />
                  <span>No Clinical Substance</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* After Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3 text-primary-purple font-bold uppercase tracking-widest text-sm">
              <CheckCircle2 className="w-5 h-5" />
              <span>The After (AMO Strategy)</span>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-primary-purple/5 blur-3xl rounded-full -z-10 group-hover:bg-primary-purple/10 transition-colors" />
              
              {/* Phone Mockup (After) */}
              <div className="w-[300px] h-[600px] bg-soft-black rounded-[50px] p-4 mx-auto border-[8px] border-primary-purple/40 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-soft-black rounded-b-2xl z-20" />
                
                <div className="h-full bg-white flex flex-col pt-8">
                  {/* Luxury Instagram Header */}
                  <div className="px-4 py-3 flex items-center justify-between border-b border-lavender/30">
                    <div className="flex items-center gap-1">
                        <span className="text-sm font-bold">dr.marcusthorne</span>
                        <ShieldCheck className="w-3 h-3 text-blue-500 fill-current" />
                    </div>
                    <Instagram className="w-5 h-5 text-soft-black" />
                  </div>
                  
                  <div className="p-4 flex-1 overflow-y-auto">
                    {/* Header Info */}
                    <div className="flex items-center gap-6 mb-4">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 p-[2px]">
                            <div className="w-full h-full rounded-full bg-white p-0.5">
                                <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200&h=200" className="w-full h-full rounded-full object-cover" alt="Profile" />
                            </div>
                        </div>
                        <div className="flex-1 flex justify-around text-center">
                            <div>
                                <div className="text-sm font-bold">284</div>
                                <div className="text-[10px] text-text-gray">Posts</div>
                            </div>
                            <div>
                                <div className="text-sm font-bold">124K</div>
                                <div className="text-[10px] text-text-gray">Followers</div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Bio */}
                    <div className="space-y-1 mb-4">
                        <div className="text-xs font-bold text-soft-black">Dr. Marcus Thorne | Plastic Surgeon</div>
                        <div className="text-[11px] text-text-gray leading-tight">
                            🏥 Board Certified Surgeon | London<br />
                            🔬 The Authority Engine Methodology™<br />
                            📺 Record once a month, booked for 3 months.<br />
                            👇 Book a Consultation
                        </div>
                        <div className="text-[11px] text-primary-purple font-bold">authority-engine.com/book</div>
                    </div>

                    {/* Highlights */}
                    <div className="flex gap-4 mb-6 overflow-hidden">
                        {[ 'Results', 'Education', 'Media', 'Clinics' ].map((h) => (
                            <div key={h} className="shrink-0 flex flex-col items-center gap-1">
                                <div className="w-12 h-12 rounded-full border border-lavender bg-slate-50 flex items-center justify-center">
                                    <ShieldCheck className="w-6 h-6 text-primary-purple/40" />
                                </div>
                                <span className="text-[9px] text-text-gray font-medium">{h}</span>
                            </div>
                        ))}
                    </div>

                    {/* High-Authority Grid */}
                    <div className="grid grid-cols-3 gap-0.5">
                        {Array.from({ length: 9 }).map((_, i) => (
                            <div key={i} className="aspect-square relative overflow-hidden bg-primary-purple/10">
                                <ShieldCheck className="absolute top-1 right-1 w-2 h-2 text-white/50" />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary-purple/40 to-transparent" />
                                {i === 0 && <div className="absolute inset-0 flex items-center justify-center"><div className="w-1/2 h-0.5 bg-white/50 rounded-full" /></div>}
                            </div>
                        ))}
                    </div>
                  </div>
                </div>
              </div>

               {/* Purple List */}
               <ul className="mt-8 space-y-4 text-sm font-medium text-soft-black max-w-[300px] mx-auto">
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary-purple shrink-0" />
                  <span>High-Level Clinical Education</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary-purple shrink-0" />
                  <span>Cinematic Professional Polish</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary-purple shrink-0" />
                  <span>AI-Optimized Retention Hooks</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
