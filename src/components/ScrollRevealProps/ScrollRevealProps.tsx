import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number; // Задержка для эффекта "лесенки" (stagger)
  duration?: number;
}

export function ScrollReveal({ children, delay = 0, duration = 0.8 }: ScrollRevealProps) {
  return (
    <motion.div
      // Начальное состояние: прозрачный, смещен вниз, размыт
      initial={{
        opacity: 0,
        y: 40,
        filter: 'blur(10px)',
      }}
      // Конечное состояние: непрозрачный, на месте, четкий
      whileInView={{
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
      }}
      viewport={{ once: true, amount: 0.2, margin: '0px 0px -50px 0px' }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1], // Плавная кривая
      }}
    >
      {children}
    </motion.div>
  );
}
