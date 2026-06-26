import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import Button from '@/src/components/ui/Button';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl"
    >
      <div className="glass-card rounded-[32px] px-8 py-4 flex items-center justify-between border-white/20">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary-purple rounded-xl flex items-center justify-center text-white font-bold text-xl">
            A
          </div>
          <span className="text-2xl font-bold tracking-tight text-soft-black font-display">
            AMO
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-text-gray">
          <a href="#process" className="hover:text-primary-purple transition-colors">The Engine</a>
          <a href="#why" className="hover:text-primary-purple transition-colors">Why AMO</a>
          <a href="#results" className="hover:text-primary-purple transition-colors">Results</a>
          <a href="#calculator" className="hover:text-primary-purple transition-colors">Growth Tool</a>
        </div>

        <div className="flex items-center gap-4">
          <Button 
            variant="primary" 
            size="sm"
            href="https://calendly.com/avinaxh05/ai-clone-walkthrough"
            target="_blank"
            rel="noopener noreferrer"
          >
            Book Call
          </Button>
        </div>
      </div>
    </motion.nav>
  );
}
