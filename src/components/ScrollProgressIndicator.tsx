import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgressIndicator() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const updateScrollY = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', updateScrollY);
    return () => window.removeEventListener('scroll', updateScrollY);
  }, []);

  return (
    <>
      {/* Top progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-teal-500 to-amber-500 origin-left z-50"
        style={{ scaleX }}
      />
      
      {/* Side scroll indicator */}
      <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-40 hidden md:flex flex-col space-y-2">
        {['Hero', 'Features', 'How It Works', 'Testimonials', 'Contact'].map((section, index) => (
          <motion.div
            key={section}
            className={`w-3 h-3 rounded-full border-2 transition-all duration-300 cursor-pointer ${
              scrollY > index * 800 && scrollY < (index + 1) * 800
                ? 'bg-blue-600 border-blue-600 scale-125'
                : 'bg-transparent border-gray-400 hover:border-blue-600'
            }`}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              document.getElementById(section.toLowerCase().replace(' ', '-'))?.scrollIntoView({
                behavior: 'smooth'
              });
            }}
            title={section}
          />
        ))}
      </div>
    </>
  );
}