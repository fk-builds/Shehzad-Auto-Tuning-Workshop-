"use client";

import React, { memo, useMemo } from 'react';
import { motion, type MotionProps } from 'motion/react';
import { cn } from '@/lib/utils';

interface GradientTextProps extends Omit<React.HTMLAttributes<HTMLElement>, keyof MotionProps | 'style'> {
  className?: string;
  children: React.ReactNode;
  as?: React.ElementType;
  colors?: string;
  style?: React.CSSProperties;
}

const keyframesStyle = `
@keyframes gradient-border {
  0%, 100% { border-radius: 37% 29% 27% 27% / 28% 25% 41% 37%; }
  25% { border-radius: 47% 29% 39% 49% / 61% 19% 66% 26%; }
  50% { border-radius: 57% 23% 47% 72% / 63% 17% 66% 33%; }
  75% { border-radius: 28% 49% 29% 100% / 93% 20% 64% 25%; }
}
@keyframes gradient-1 { 0%, 100% { top: 0; right: 0; } 50% { top: 50%; right: 25%; } 75% { top: 25%; right: 50%; } }
@keyframes gradient-2 { 0%, 100% { top: 0; left: 0; } 60% { top: 75%; left: 25%; } 85% { top: 50%; left: 50%; } }
@keyframes gradient-3 { 0%, 100% { bottom: 0; left: 0; } 40% { bottom: 50%; left: 25%; } 65% { bottom: 25%; left: 50%; } }
@keyframes gradient-4 { 0%, 100% { bottom: 0; right: 0; } 50% { bottom: 25%; right: 40%; } 90% { bottom: 50%; right: 25%; } }
@media (prefers-reduced-motion: reduce) { .groot-orb { animation: none !important; } }
`;

const GradientText = memo(function GradientText({
  className,
  children,
  as: Component = 'span',
  colors = '#cc0066, #1aff53, #004d99, #f5f56b, #a600e6',
  style,
  ...props
}: GradientTextProps) {
  const MotionComponent = useMemo(() => motion.create(Component), [Component]);
  const colorArray = useMemo(() => colors.split(',').map((color) => color.trim()), [colors]);

  return (
    <MotionComponent className={cn('gradient-text-fill', className)} style={style} {...props}>
      <style dangerouslySetInnerHTML={{ __html: keyframesStyle }} />
      {children}
      <span aria-hidden="true" className="gradient-text-fill__orbs">
        {[0, 1, 2, 3].map((index) => (
          <span
            key={index}
            className={`groot-orb groot-orb--${index + 1}`}
            style={{ backgroundColor: colorArray[index] }}
          />
        ))}
      </span>
    </MotionComponent>
  );
});

GradientText.displayName = 'GradientText';
export { GradientText };
export default GradientText;
