import { motion } from 'motion/react';
import { Eye, Smartphone, Heart, Target, TrendingUp } from 'lucide-react';

const steps = [
  {
    title: "AI Identity Build",
    desc: "We extract your clinical DNA using our AI framework to create an unbeatable digital authority.",
    icon: <Eye className="w-6 h-6" />,
  },
  {
    title: "Content Automation",
    desc: "Generate high-ticket educational content that establishes trust without stealing your time.",
    icon: <Smartphone className="w-6 h-6" />,
  },
  {
    title: "Patient Trust Engine",
    desc: "A systematic review and social proof collection system that compounds your reputation.",
    icon: <Heart className="w-6 h-6" />,
  },
  {
    title: "Lead Conversion System",
    desc: "Smart filters that qualify and prep patient leads before they even book a consultation.",
    icon: <Target className="w-6 h-6" />,
  },
  {
    title: "Reputation Compounding",
    desc: "Infinite growth loops where every patient becomes an authority builder for your clinic.",
    icon: <TrendingUp className="w-6 h-6" />,
  }
];

export default function AuthorityEngine() {
  return (
    <section id="process" className="py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h2 className="text-sm uppercase tracking-[0.3em] text-primary-purple font-bold mb-4">The Operating System</h2>
          <h3 className="text-4xl lg:text-6xl font-bold font-display tracking-tight mb-6">
            The AMO Authority Engine
          </h3>
          <p className="text-xl text-text-gray">
            Our 5-step clinical growth methodology designed for the elite 1% of healthcare specialists.
          </p>
        </div>
        
        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-px border-t border-dashed border-lavender md:block hidden" />
          
          <div className="grid md:grid-cols-5 gap-8 overflow-x-auto pb-8 md:pb-0">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative z-10 group"
              >
                <div className="bg-white glass-card rounded-[32px] p-8 h-full border-lavender/30 hover:border-primary-purple/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary-purple/5">
                  <div className="w-16 h-16 bg-lavender/30 rounded-2xl flex items-center justify-center text-primary-purple mb-8 group-hover:scale-110 group-hover:bg-primary-purple group-hover:text-white transition-all duration-500">
                    {step.icon}
                  </div>
                  <div className="text-5xl font-display font-black text-lavender/50 mb-4 tracking-tighter">
                    {(index + 1).toString().padStart(2, '0')}
                  </div>
                  <h4 className="text-xl font-bold mb-4 tracking-tight">{step.title}</h4>
                  <p className="text-text-gray text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
