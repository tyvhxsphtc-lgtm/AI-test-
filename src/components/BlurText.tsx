import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export function BlurText({ text, className, delay = 0 }: BlurTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { amount: 0.1, once: true });

  const words = text.split(' ');

  return (
    <p
      ref={ref}
      className={className}
      style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', rowGap: '0.1em' }}
    >
      {words.map((word, i) => {
        // Calculate total delay for this word (base delay + stagger)
        const wordDelay = delay + (i * 100) / 1000;

        return (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 26 }}
            animate={isInView ? {
              opacity: [0, 0.5, 1],
              y: [26, -3, 0]
            } : {}}
            transition={{
              duration: 0.7,
              times: [0, 0.5, 1],
              ease: 'easeOut',
              delay: wordDelay
            }}
            style={{ display: 'inline-block', marginRight: '0.28em' }}
          >
            {word}
          </motion.span>
        );
      })}
    </p>
  );
}
