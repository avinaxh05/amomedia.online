import { motion, useMotionValue, animate } from 'motion/react';
import { Quote, Star, Video, Play } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

const testimonials = [
  {
    name: "Dr. Sarah Mitchell",
    role: "Dermatologist",
    location: "London",
    revenue: "+6 New Patients (Month 1)",
    leads: "Full Waiting List",
    content: "Within the first month I had 6 new patient messages directly referencing my Instagram. My dermatology practice now has a waiting list for the first time. I didn't record a single video myself — just showed up for our monthly sessions and Avinash handled everything else.",
    image: "https://images.unsplash.com/photo-1559839734-2b71f1536785?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    name: "Dr. James Okafor",
    role: "Dentist",
    location: "Houston TX",
    revenue: "8–10 Inquiries/Mo",
    leads: "100% Hands-Off",
    content: "I'm not tech savvy, I hate being on camera, and I don't understand social media at all. AMO took this off my plate completely. Three months in, I'm getting 8–10 new patient inquiries a month from Instagram that I never had before. The content actually sounds like me.",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    name: "Dr. Priya Nair",
    role: "Dermatologist",
    location: "Dubai",
    revenue: "Paid Brand Deals",
    leads: "Market Differentiation",
    content: "Dubai is incredibly competitive for aesthetics. AMO positioned me differently. Within 60 days I had two skincare brands reach out for partnerships. I've already earned back more than the entire 3-month investment just from one brand deal. Patient inquiries are the bonus.",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    name: "Dr. Marcus Webb",
    role: "Dentist",
    location: "Manchester UK",
    revenue: "£40/Consult Fee",
    leads: "Medically Accurate",
    content: "The content AMO creates is medically accurate, it sounds exactly like me, and it addresses the questions my actual patients ask. In month two I started getting online consultation bookings at £40 each. That's income I simply didn't have before.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    name: "Dr. Ananya Krishnan",
    role: "Dermatologist",
    location: "Singapore",
    revenue: "8x Follower Growth",
    leads: "19-Day ROI",
    content: "What sold me was the guarantee — 3 new patient inquiries in 30 days or the next month is free. They hit it in 19 days. I now have consistent weekly content, my follower count grew from 400 to over 3,200, and a pipeline of patients who already trust me.",
    image: "https://images.unsplash.com/photo-1559839734-2b71f1536785?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    name: "Dr. Tobias Richter",
    role: "Dentist",
    location: "Frankfurt",
    revenue: "7 Bookings (Month 1)",
    leads: "AI Authority Clone",
    content: "My reputation was enough, but younger patients were choosing dentists they found on Instagram. AMO fixed that. My AI clone posts educational dental content every week. I had 7 new patient bookings in month one that came directly from Instagram.",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    name: "Dr. Fatima Al-Rashidi",
    role: "Dermatologist",
    location: "Abu Dhabi",
    revenue: "1,800 YT Subs",
    leads: "Regional Authority",
    content: "The content came out sounding genuinely like me. Three months later my YouTube channel has grown to 1,800 subscribers, I'm doing online consultations twice a week, and I have patients flying in from other emirates because they found me online.",
    image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    name: "Dr. Liam Brennan",
    role: "Dentist",
    location: "Dublin",
    revenue: "12 Online Consults",
    leads: "Guaranteed Outcomes",
    content: "AMO was completely different — specific outcomes, a clear guarantee, and a price that made sense. 5 new patient inquiries, 12 online consultations booked, and content that my existing patients kept sharing. People now say 'I saw your dentist on Instagram.'",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    name: "Dr. Natasha Petrova",
    role: "Dermatologist",
    location: "Toronto",
    revenue: "80% Conversion Rate",
    leads: "Affiliate Revenue",
    content: "My conversion rate from inquiry to booking went from about 40% to over 80% because patients arrive informed and already trusting me. On top of that I've started earning from affiliate partnerships with two Canadian skincare brands. Revenue is up significantly.",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    name: "Dr. Emmanuel Osei",
    role: "Dentist",
    location: "Accra / London",
    revenue: "10x Reach Growth",
    leads: "Dual-Clinic System",
    content: "I run two clinics and had no time for social media. AMO gave me a system that runs without me. My London clinic Instagram went from 200 followers to 2,100 in 3 months. I now have patients booking who would never have found me through referrals alone.",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200&h=200"
  }
];

export default function Testimonials() {
  const [isPaused, setIsPaused] = useState(false);
  const xTranslation = useMotionValue("0%");
  const controlsRef = useRef<any>(null);

  useEffect(() => {
    controlsRef.current = animate(xTranslation, ["0%", "-50%"], {
      ease: "linear",
      duration: 60,
      repeat: Infinity,
      repeatType: "loop",
      repeatDelay: 0,
    });

    return () => controlsRef.current?.stop();
  }, [xTranslation]);

  useEffect(() => {
    if (isPaused) {
      controlsRef.current?.pause();
    } else {
      controlsRef.current?.play();
    }
  }, [isPaused]);

  return (
    <section id="results" className="py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-sm uppercase tracking-[0.3em] text-primary-purple font-bold mb-4">Elite Proof</h2>
            <h3 className="text-4xl lg:text-5xl font-bold font-display tracking-tight mb-6">
               Verified Growth Metrics from Premium Specialists
            </h3>
          </div>
          <div className="bg-lavender/30 px-6 py-3 rounded-2xl border border-lavender/50 flex items-center gap-2">
             <Star className="w-5 h-5 text-primary-purple fill-primary-purple" />
             <span className="font-bold text-soft-black">4.9/5 Average ROI</span>
          </div>
        </div>

        <div 
          className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <motion.div 
            className="flex gap-8 py-4 px-4"
            style={{ x: xTranslation }}
          >
            {[...testimonials, ...testimonials].map((t, i) => (
              <div
                key={i}
                className="w-[350px] md:w-[400px] shrink-0 glass-card rounded-[40px] p-8 border-lavender/30 hover:border-primary-purple/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary-purple/5 group"
              >
                <div className="flex justify-between items-start mb-8">
                   <div className="relative">
                      <img src={t.image} alt={t.name} className="w-16 h-16 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                      <div className="absolute -bottom-2 -right-2 bg-primary-purple text-white p-1.5 rounded-lg">
                         <Video className="w-3 h-3" />
                      </div>
                   </div>
                   <Quote className="w-10 h-10 text-lavender opacity-50" />
                </div>

                <p className="text-lg text-soft-black font-medium leading-relaxed mb-8 italic">
                   "{t.content}"
                </p>

                <div className="space-y-4 mb-8">
                   <div className="flex justify-between text-sm">
                      <span className="text-text-gray">Growth Metric</span>
                      <span className="text-green-600 font-bold">{t.revenue}</span>
                   </div>
                   <div className="h-1.5 w-full bg-lavender/30 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        className="h-full bg-primary-purple" 
                      />
                   </div>
                   <div className="flex justify-between text-sm">
                      <span className="text-text-gray">Performance Indicator</span>
                      <span className="text-primary-purple font-bold">{t.leads}</span>
                   </div>
                </div>

                <div className="pt-8 border-t border-lavender/30 flex items-center justify-between">
                   <div>
                      <div className="font-bold text-soft-black">{t.name}</div>
                      <div className="text-xs text-text-gray font-medium uppercase tracking-wider">{t.role} • {t.location}</div>
                   </div>
                   <button className="w-10 h-10 rounded-full bg-lavender/30 text-primary-purple flex items-center justify-center hover:bg-primary-purple hover:text-white transition-all">
                      <Play className="w-4 h-4 fill-current" />
                   </button>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
