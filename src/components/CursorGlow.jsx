import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function CursorGlow() {
  const [isVisible, setIsVisible] = useState(false);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth spring physics for fluid trailing
  const springX = useSpring(mouseX, { damping: 25, stiffness: 200, mass: 0.5 });
  const springY = useSpring(mouseY, { damping: 25, stiffness: 200, mass: 0.5 });

  useEffect(() => {
    // Only enable on pointer-capable devices (desktop/laptop)
    if (window.matchMedia('(pointer: fine)').matches) {
      setIsVisible(true);
      const handleMouseMove = (e) => {
        mouseX.set(e.clientX - 125);
        mouseY.set(e.clientY - 125);
      };
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 w-[250px] h-[250px] rounded-full pointer-events-none z-30 opacity-30 mix-blend-screen blur-[80px]"
      style={{
        x: springX,
        y: springY,
        background: 'radial-gradient(circle, rgba(255, 42, 26, 0.45) 0%, rgba(255, 42, 26, 0.1) 45%, transparent 70%)',
      }}
    />
  );
}
