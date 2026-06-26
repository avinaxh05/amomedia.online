import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import React, { ReactNode, ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  icon,
  ...props
}: ButtonProps) {
  const variants = {
    primary: 'bg-primary-purple text-white hover:bg-secondary-purple shadow-[0_0_20px_rgba(124,58,237,0.3)]',
    secondary: 'bg-white text-primary-purple hover:bg-lavender border border-lavender/50',
    outline: 'bg-transparent border border-primary-purple/20 text-primary-purple hover:bg-primary-purple hover:text-white',
    ghost: 'bg-transparent text-text-gray hover:text-primary-purple hover:bg-lavender/20',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg font-medium',
    xl: 'px-10 py-5 text-xl font-semibold tracking-tight',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'relative inline-flex items-center justify-center rounded-2xl transition-all duration-300 gap-2 cursor-pointer',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
      {icon && <span className="transition-transform duration-300 group-hover:translate-x-1">{icon}</span>}
    </motion.button>
  );
}
