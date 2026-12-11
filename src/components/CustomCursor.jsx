import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth trailing spring for the outer ring
  const ringX = useSpring(mouseX, { stiffness: 220, damping: 24, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 220, damping: 24, mass: 0.5 });

  // Snappier spring for the inner yellow dot
  const dotX = useSpring(mouseX, { stiffness: 700, damping: 35, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 700, damping: 35, mass: 0.2 });

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    if (!media.matches) return;
    setEnabled(true);

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      if (target instanceof Element) {
        const interactive = target.closest(
          'a, button, input, select, textarea, video, [data-cursor="true"]'
        );
        setHovering(Boolean(interactive));
      } else {
        setHovering(false);
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[95] hidden md:block transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      {/* Outer smooth trailing ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hovering ? 48 : 34,
          height: hovering ? 48 : 34,
          scale: pressed ? 0.85 : 1,
          borderColor: hovering ? 'rgba(255, 214, 0, 0.8)' : 'rgba(255, 214, 0, 0.42)',
          backgroundColor: hovering ? 'rgba(255, 214, 0, 0.08)' : 'rgba(255, 214, 0, 0)',
        }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        className="fixed top-0 left-0 rounded-full border will-change-transform"
      />

      {/* Inner crisp yellow dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: pressed ? 1.4 : hovering ? 1.2 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-acid shadow-[0_0_10px_rgba(255,214,0,0.85)] will-change-transform"
      />
    </div>
  );
}
