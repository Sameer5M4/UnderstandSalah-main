import { useState, useEffect, useRef, useCallback } from "react";
import { useInView } from "framer-motion";

// Animation states for different scroll positions
export type ScrollAnimationState = 
  | "initial" 
  | "entering" 
  | "inView" 
  | "exiting" 
  | "complete";

// Configuration options for scroll animations
interface ScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  delay?: number;
  staggerDelay?: number;
  resetOnExit?: boolean;
}

// Hook for individual element scroll animations
export function useScrollAnimation(options: ScrollAnimationOptions = {}) {
  const {
    threshold = 0.1,
    rootMargin = "0px",
    triggerOnce = true,
    delay = 0,
    resetOnExit = false
  } = options;

  const ref = useRef<HTMLElement>(null);
  const [animationState, setAnimationState] = useState<ScrollAnimationState>("initial");
  const [hasTriggered, setHasTriggered] = useState(false);
  
  const isInView = useInView(ref, {
    amount: threshold,
    margin: rootMargin
  });

  useEffect(() => {
    if (!ref.current) return;

    const timer = setTimeout(() => {
      if (isInView && (!hasTriggered || !triggerOnce)) {
        setAnimationState("entering");
        
        const enterTimer = setTimeout(() => {
          setAnimationState("inView");
          setHasTriggered(true);
        }, 100);

        return () => clearTimeout(enterTimer);
      } else if (!isInView && hasTriggered && resetOnExit) {
        setAnimationState("exiting");
        
        const exitTimer = setTimeout(() => {
          setAnimationState("initial");
          setHasTriggered(false);
        }, 100);

        return () => clearTimeout(exitTimer);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [isInView, hasTriggered, triggerOnce, delay, resetOnExit]);

  return {
    ref,
    animationState,
    isInView,
    hasTriggered
  };
}

// Hook for staggered animations (useful for lists or grids)
export function useStaggeredScrollAnimation(
  itemCount: number, 
  options: ScrollAnimationOptions = {}
) {
  const {
    threshold = 0.1,
    rootMargin = "0px",
    triggerOnce = true,
    staggerDelay = 100
  } = options;

  const containerRef = useRef<HTMLElement>(null);
  const [itemStates, setItemStates] = useState<ScrollAnimationState[]>(
    Array(itemCount).fill("initial")
  );
  const [hasTriggered, setHasTriggered] = useState(false);
  
  const isInView = useInView(containerRef, {
    amount: threshold,
    margin: rootMargin
  });

  useEffect(() => {
    if (!containerRef.current) return;

    if (isInView && (!hasTriggered || !triggerOnce)) {
      setHasTriggered(true);
      
      // Stagger the animation of each item
      itemStates.forEach((_, index) => {
        const timer = setTimeout(() => {
          setItemStates(prev => {
            const newStates = [...prev];
            newStates[index] = "entering";
            return newStates;
          });

          // Move to inView state after entering
          const inViewTimer = setTimeout(() => {
            setItemStates(prev => {
              const newStates = [...prev];
              newStates[index] = "inView";
              return newStates;
            });
          }, 100);

          return () => clearTimeout(inViewTimer);
        }, index * staggerDelay);

        return () => clearTimeout(timer);
      });
    }
  }, [isInView, hasTriggered, triggerOnce, itemCount, staggerDelay, itemStates]);

  const getItemProps = useCallback((index: number) => ({
    animationState: itemStates[index],
    isVisible: itemStates[index] === "inView" || itemStates[index] === "entering"
  }), [itemStates]);

  return {
    containerRef,
    itemStates,
    isInView,
    hasTriggered,
    getItemProps
  };
}

// Hook for scroll progress tracking
export function useScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollDirection, setScrollDirection] = useState<"up" | "down">("down");
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(currentScrollY / documentHeight, 1);
      
      setScrollProgress(progress);
      setScrollDirection(currentScrollY > lastScrollY ? "down" : "up");
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return {
    scrollProgress,
    scrollDirection,
    scrollY: lastScrollY
  };
}

// Hook for section-based scroll tracking
export function useSectionScrollTracking(sectionIds: string[]) {
  const [activeSection, setActiveSection] = useState<string>("");
  const [sectionProgress, setSectionProgress] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      
      for (const sectionId of sectionIds) {
        const element = document.getElementById(sectionId);
        if (!element) continue;

        const rect = element.getBoundingClientRect();
        const elementTop = rect.top + window.scrollY;
        const elementBottom = elementTop + rect.height;

        // Calculate progress through this section
        if (scrollPosition >= elementTop && scrollPosition <= elementBottom) {
          setActiveSection(sectionId);
          const progress = (scrollPosition - elementTop) / rect.height;
          setSectionProgress(prev => ({
            ...prev,
            [sectionId]: Math.min(Math.max(progress, 0), 1)
          }));
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => window.removeEventListener("scroll", handleScroll);
  }, [sectionIds]);

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: "smooth",
        block: "start"
      });
    }
  }, []);

  return {
    activeSection,
    sectionProgress,
    scrollToSection
  };
}

// Hook for parallax scroll effects
export function useParallaxScroll(speed: number = 0.5) {
  const [offset, setOffset] = useState(0);
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!elementRef.current) return;

      const rect = elementRef.current.getBoundingClientRect();
      const scrolled = window.scrollY;
      const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;

      if (isInViewport) {
        const yPos = -(scrolled * speed);
        setOffset(yPos);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => window.removeEventListener("scroll", handleScroll);
  }, [speed]);

  return {
    elementRef,
    offset,
    transform: `translateY(${offset}px)`
  };
}

// Utility function to get animation variants for Framer Motion
export function getScrollAnimationVariants(
  animationType: "fadeIn" | "slideUp" | "slideLeft" | "slideRight" | "scale" | "rotate" = "fadeIn"
) {
  const variants = {
    fadeIn: {
      initial: { opacity: 0 },
      entering: { opacity: 0.5 },
      inView: { opacity: 1 },
      exiting: { opacity: 0.5 }
    },
    slideUp: {
      initial: { opacity: 0, y: 50 },
      entering: { opacity: 0.5, y: 25 },
      inView: { opacity: 1, y: 0 },
      exiting: { opacity: 0.5, y: 25 }
    },
    slideLeft: {
      initial: { opacity: 0, x: 50 },
      entering: { opacity: 0.5, x: 25 },
      inView: { opacity: 1, x: 0 },
      exiting: { opacity: 0.5, x: 25 }
    },
    slideRight: {
      initial: { opacity: 0, x: -50 },
      entering: { opacity: 0.5, x: -25 },
      inView: { opacity: 1, x: 0 },
      exiting: { opacity: 0.5, x: -25 }
    },
    scale: {
      initial: { opacity: 0, scale: 0.8 },
      entering: { opacity: 0.5, scale: 0.9 },
      inView: { opacity: 1, scale: 1 },
      exiting: { opacity: 0.5, scale: 0.9 }
    },
    rotate: {
      initial: { opacity: 0, rotate: -10, scale: 0.9 },
      entering: { opacity: 0.5, rotate: -5, scale: 0.95 },
      inView: { opacity: 1, rotate: 0, scale: 1 },
      exiting: { opacity: 0.5, rotate: -5, scale: 0.95 }
    }
  };

  return variants[animationType];
}

// Animation timing presets
export const animationTimings = {
  fast: { duration: 0.3, ease: "easeOut" },
  normal: { duration: 0.6, ease: "easeInOut" },
  slow: { duration: 1.0, ease: "easeInOut" },
  spring: { type: "spring", stiffness: 100, damping: 15 },
  bounce: { type: "spring", stiffness: 400, damping: 10 }
};
