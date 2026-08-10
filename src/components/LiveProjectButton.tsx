// src/components/LiveProjectButton.tsx
import { motion } from 'framer-motion';

interface LiveProjectButtonProps {
  className?: string;
}

export default function LiveProjectButton({ className = '' }: LiveProjectButtonProps) {
  return (
    <motion.a
      href="#"
      className={`inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest cursor-pointer
        px-8 py-3 sm:px-10 sm:py-3.5
        text-sm sm:text-base
        ${className}`}
      whileHover={{ backgroundColor: 'rgba(215, 226, 234, 0.1)' }}
      whileTap={{ scale: 0.97 }}
    >
      Live Project
    </motion.a>
  );
}