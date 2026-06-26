import { motion } from 'motion/react';
import { Sparkles, Brain, Clock, ShieldCheck, Target, Zap } from 'lucide-react';

const reasons = [
  {
    title: "Zero Content Stress",
    desc: "We extract your knowledge and create weeks of elite content in a 30-min monthly session.",
    icon: <Clock />,
  },
  {
    title: "AI + Human Strategy",
    desc: "The precision of artificial intelligence combined with elite healthcare marketing strategy.",
    icon: <Brain />,
  },
  {
    title: "Premium Patient Positioning",
    desc: "Move away from 'insurance-only' patients and attract high-ticket cash-pay cases.",
    icon: <Target />,
  },
  {
    title: "Predictable Lead Flow",
    desc: "A faucet of qualified leads that you can turn up or down based on your clinic's capacity.",
    icon: <Zap />,
  },
  {
    title: "Reputation Compounding",
    desc: "Every interaction is engineered to build long-term authority and digital assets.",
    icon: <ShieldCheck />,
  },
  {
    title: "Exclusively For Specialists",
    desc: "We don't work with generalists. Our systems are tuned for high-income medical experts.",
    icon: <Sparkles />,
  }
];

export default function WhyChooseAMO() {
  return (
    <section id="why" className="py-32 bg-[var(--color-bg-soft)] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h2 className="text-sm uppercase tracking-[0.3em] text-primary-purple font-bold mb-4">Elite Partnership</h2>
          <h3 className="text-4xl lg:text-6xl font-bold font-display tracking-tight mb-6">
            Why Specialists Choose AMO
          </h3>
          <p className="text-xl text-text-gray">
            Typical agencies deliver leads. We deliver authority.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
           {reasons.map((item, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ delay: i * 0.05 }}
               viewport={{ once: true }}
               className="group relative p-8 rounded-[32px] bg-white hover:bg-primary-purple transition-all duration-500 border border-lavender/50"
             >
                <div className="w-14 h-14 bg-lavender/30 rounded-2xl flex items-center justify-center text-primary-purple mb-8 group-hover:bg-white/20 group-hover:text-white transition-all duration-500">
                   {item.icon}
                </div>
                <h4 className="text-xl font-bold mb-4 tracking-tight group-hover:text-white transition-colors">{item.title}</h4>
                <p className="text-text-gray text-base leading-relaxed group-hover:text-white/80 transition-colors">
                  {item.desc}
                </p>
                
                {/* Subtle Glow Hover */}
                <div className="absolute inset-0 bg-primary-purple rounded-[32px] opacity-0 group-hover:opacity-10 transition-opacity blur-2xl -z-10" />
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}
