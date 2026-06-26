import { motion } from 'motion/react';
import { Instagram, Linkedin, Twitter, Facebook, Mail } from 'lucide-react';

const socialLinks = [
  { Icon: Instagram, href: "https://www.instagram.com/avinaxh05/" },
  { Icon: Linkedin, href: "https://www.linkedin.com/in/avinash-sharma-amo/" },
  { Icon: Twitter, href: "https://x.com/avinaxh05" },
  { Icon: Facebook, href: "https://www.facebook.com/avinaxh05" },
  { Icon: Mail, href: "https://mail.google.com/mail/u/0/?fs=1&to=avinaxh05@gmail.com&tf=cm" },
];

export default function Footer() {
  return (
    <footer className="py-20 bg-[var(--color-bg-soft)] border-t border-lavender/30">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
               <div className="w-8 h-8 bg-primary-purple rounded-lg flex items-center justify-center text-white font-bold text-lg">
                  A
               </div>
               <span className="text-xl font-bold tracking-tight text-soft-black font-display">
                  AMO
               </span>
            </div>
            <p className="text-text-gray max-w-sm mb-8 leading-relaxed">
              Automate My Outcome (AMO) is the premier AI authority growth system 
              built exclusively for elite healthcare specialists who deserve 
              unshakable market dominance.
            </p>
            <div className="flex flex-wrap gap-4">
               {socialLinks.map(({ Icon, href }, i) => (
                 <a 
                   key={i} 
                   href={href} 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="w-10 h-10 rounded-xl bg-white border border-lavender/50 flex items-center justify-center text-text-gray hover:text-primary-purple hover:border-primary-purple transition-all"
                 >
                    <Icon className="w-5 h-5" />
                 </a>
               ))}
            </div>
          </div>

          <div>
             <h4 className="font-bold mb-6 tracking-tight">Navigation</h4>
             <ul className="space-y-4 text-sm text-text-gray font-medium">
               <li><a href="#process" className="hover:text-primary-purple transition-colors">The Engine</a></li>
               <li><a href="#why" className="hover:text-primary-purple transition-colors">Why Specialists</a></li>
               <li><a href="#results" className="hover:text-primary-purple transition-colors">Verified Metrics</a></li>
               <li><a href="#calculator" className="hover:text-primary-purple transition-colors">Growth Tool</a></li>
             </ul>
          </div>

          <div>
             <h4 className="font-bold mb-6 tracking-tight">Contact</h4>
             <ul className="space-y-4 text-sm text-text-gray font-medium">
               <li>Apply for Access</li>
               <li>Partner Logic</li>
               <li>HIPAA Compliance</li>
               <li>Privacy Policy</li>
             </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-lavender/20 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-text-gray/60 font-medium">
            © 2026 Automate My Outcome. Built for healthcare specialists who deserve authority.
          </p>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-text-gray/40">
             <span>Premium AI Operating System v4.2</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
