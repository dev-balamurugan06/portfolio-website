import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useIsMobile } from '@/hooks/useMobile';

const CustomCursor = () => {
  const isMobile = useIsMobile();
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter, true);
    document.addEventListener('mouseleave', handleMouseLeave, true);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter, true);
      document.removeEventListener('mouseleave', handleMouseLeave, true);
    };
  }, [cursorX, cursorY, isMobile]);

  // Don't render on mobile/touch devices
  if (isMobile) return null;

  return (
    <>
      {/* Main Cursor */}
      <motion.div
        className="fixed w-6 h-6 pointer-events-none z-[10000]"
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
          x: '-50%',
          y: '-50%',
        }}
      >
        <motion.div
          className="w-full h-full border-2 border-cyan-400 rounded-full"
          animate={{
            scale: isHovering ? 1.5 : 1,
            boxShadow: isHovering
              ? '0 0 20px rgba(0, 217, 255, 0.8)'
              : '0 0 10px rgba(0, 217, 255, 0.5)',
          }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>

      {/* Cursor Trail */}
      <motion.div
        className="fixed w-3 h-3 pointer-events-none z-[9999] bg-magenta-500 rounded-full"
        style={{
          left: cursorX,
          top: cursorY,
          x: '-50%',
          y: '-50%',
        }}
        animate={{
          opacity: isHovering ? 0.8 : 0.4,
          scale: isHovering ? 1.2 : 0.8,
        }}
        transition={{ duration: 0.3 }}
      />
    </>
  );
};

export default CustomCursor;
