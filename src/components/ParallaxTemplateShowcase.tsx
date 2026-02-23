
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import TemplateShowcase from './TemplateShowcase';
import { useState } from 'react';

const ParallaxTemplateShowcase = ({ speed = -20 }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const smoothY = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <div ref={ref} className="relative">
      <motion.div style={{ y: smoothY }}>
        <TemplateShowcase />
      </motion.div>
    </div>
  );
};

export default ParallaxTemplateShowcase;
