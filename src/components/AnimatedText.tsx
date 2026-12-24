// src/components/AnimatedText.tsx
import { useRef, type CSSProperties } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: CSSProperties;
}

export default function AnimatedText({ text, className = '', style }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const characters = text.split('');

  return (
    <p ref={containerRef} className={`relative ${className}`} style={style}>
      {characters.map((char, i) => {
        const charStart = i / characters.length;
        const charEnd = (i + 1) / characters.length;

        const opacity = useTransform(
          scrollYProgress,
          [charStart * 0.7, charStart * 0.7 + 0.3],
          [0.2, 1]
        );

        return (
          <span key={i} className="relative inline">
            <span className="invisible">{char}</span>
            <motion.span
              className="absolute inset-0 inline"
              style={{ opacity }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          </span>
        );
      })}
    </p>
  );
}