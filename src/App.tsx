import { Suspense, lazy, useState, useEffect, useCallback, memo } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { theme } from "@/utils/theme";
import React from "react";
import NotFound from "./pages/not-found";

// Eager load critical components
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
// import ScrollProgressIndicator from "./components/ScrollProgressIndicator";
import PageTransition from "./components/PageTransition";

// Lazy load ALL pages for better performance
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import WhyPage from "./pages/WhyPage";
import QlingoPage from "./pages/QlingoPage";
import TemplatesPage from "./pages/TemplatesPage";
import TestimonialsPage from "./pages/TestimonialsPage";
import PartnerPage from "./pages/PartnerPage";
import ContactPage from "./pages/ContactPage";


// const HomePage = lazy(() => import("./pages/HomePage"));
// const ProductPage = lazy(() => import("./pages/ProductPage"));
// const WhyPage = lazy(() => import("./pages/WhyPage"));
// const QlingoPage = lazy(() => import("./pages/QlingoPage"));
// const TemplatesPage = lazy(() => import("./pages/TemplatesPage"));
// const TestimonialsPage = lazy(() => import("./pages/TestimonialsPage"));
// const PartnerPage = lazy(() => import("./pages/PartnerPage"));
// const ContactPage = lazy(() => import("./pages/ContactPage"));

import ContactForm from "./components/ContactForm";

// Optimized Sticky Contact Button with throttled scroll
const StickyContactButton = memo(({ onClick }: { onClick: () => void }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          setIsVisible(currentScrollY < lastScrollY || currentScrollY < 100);
          setLastScrollY(currentScrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{
        opacity: isVisible ? 1 : 0.7,
        x: isVisible ? 0 : 20
      }}
      className="fixed right-0 top-1/2 z-40"
      style={{
        transform: 'translateY(-50%)'
      }}
    >
      <motion.button
        onClick={onClick}
        className="w-16 h-48 text-white font-bold text-base shadow-lg flex items-center justify-center relative overflow-hidden"
        style={{
          background: theme.gradients.accent,
          boxShadow: theme.shadows.xl,
          borderRadius: '10px 0 0 10px'
        }}
        whileHover={{
          scale: 1.05,
          x: -4,
          boxShadow: theme.shadows['2xl']
        }}
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: [
            theme.shadows.xl,
            theme.shadows['2xl'],
            theme.shadows.xl
          ]
        }}
        transition={{
          boxShadow: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
      >
        {/* Animated pulse ring */}
        <motion.div
          className="absolute inset-0 border-2"
          style={{
            borderColor: theme.colors.neutral[0],
            borderRadius: '10px 0 0 10px'
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.8, 0, 0.8]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <div
          className="whitespace-nowrap font-bold tracking-wider"
          style={{
            transform: 'rotate(90deg)',
            transformOrigin: 'center'
          }}
        >
          GET FREE DEMO
        </div>
      </motion.button>
    </motion.div>
  );
});

// Error Boundary Component
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4" style={{ color: theme.primary }}>
              Oops! Something went wrong
            </h2>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-xl text-white font-semibold"
              style={{ background: theme.gradients.primary }}
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);

  const openContactForm = useCallback(() => setIsContactFormOpen(true), []);
  const closeContactForm = useCallback(() => setIsContactFormOpen(false), []);

  return (
    <ErrorBoundary>
      <Router>
        <div className="min-h-screen" style={{ background: theme.gradients.light.primary }}>

          <Navigation
            openContactForm={openContactForm}
          />
          <PageTransition>

            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/product" element={<ProductPage />} />
              <Route path="/why" element={<WhyPage />} />
              <Route path="/qlingo" element={<QlingoPage />} />
              <Route path="/templates" element={<TemplatesPage />} />
              <Route path="/testimonials" element={<TestimonialsPage />} />
              <Route path="/partner" element={<PartnerPage />} />
              <Route path="/about" element={<ContactPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            {/* </Suspense> */}
          </PageTransition>

          <ContactForm
            isOpen={isContactFormOpen}
            onClose={closeContactForm}
          />
          <StickyContactButton onClick={openContactForm} />
          <Footer openContactForm={openContactForm} />
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;