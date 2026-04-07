'use client';
import React, { useRef, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

interface GlassCard3DProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  maxTilt?: number;
  glowColor?: string;
  disabled?: boolean;
}

export default function GlassCard3D({
  children,
  className = '',
  style = {},
  maxTilt = 5,
  glowColor = '#1FD6FF',
  disabled = false,
}: GlassCard3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useSpring(0, { stiffness: 150, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-maxTilt, maxTilt]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  }

  const glowHex = glowColor;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: disabled ? 0 : rotateX,
        rotateY: disabled ? 0 : rotateY,
        transformStyle: 'preserve-3d',
        perspective: 1000,
        boxShadow: isHovered
          ? `0 0 0 1px ${glowHex}44, 0 0 24px ${glowHex}22, 0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)`
          : `0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)`,
        transition: 'box-shadow 0.3s ease',
        ...style,
      }}
      animate={{ scale: isHovered && !disabled ? 1.02 : 1 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`card-3d ${className}`}
    >
      {children}
    </motion.div>
  );
}
