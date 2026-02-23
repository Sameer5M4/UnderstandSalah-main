import { Suspense, useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink, useNavigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import WhyPage from "./pages/WhyPage";
import QlingoPage from "./pages/QlingoPage";
import TemplatesPage from "./pages/TemplatesPage";
import TestimonialsPage from "./pages/TestimonialsPage";
import PartnerPage from "./pages/PartnerPage";
import ContactPage from "./pages/ContactPage";
import { Canvas } from "@react-three/fiber";
import { Loader } from "@react-three/drei";
import "@fontsource/inter";

// Import components
import Hero from "./components/HeroModern";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import ClockTemplates from "./components/ClockTemplates";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import ProductOverview from "./components/ProductOverview";
import Benefits from "./components/Benefits";
import WhyUnderstand from "./components/WhyUnderstand";
import YouthFocus from "./components/YouthFocus";
import CommonMistakes from "./components/CommonMistakes";
import QlingoFeatures from "./components/QlingoFeatures";
import QlingoDownload from "./components/QlingoDownload";
import TemplateShowcase from "./components/TemplateShowcase";
import PartnershipOpportunities from "./components/PartnershipOpportunities";
import WhyPartner from "./components/WhyPartner";
import AboutUs from "./components/AboutUs";
import Terms from "./components/Terms";
import Privacy from "./components/Privacy";
import ScrollProgressIndicator from "./components/ScrollProgressIndicator";

import PageTransition from "./components/PageTransition";

// Loading component
function LoadingFallback() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-teal-600">
      <div className="text-center text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
        <h3 className="text-xl font-semibold mb-2">Loading UnderstandSalah</h3>
        <p className="text-blue-200">Preparing your spiritual journey...</p>
      </div>
    </div>
  );
}

// Navigation component
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigate = useNavigate();
  const scrollToSectionOnPage = (path: string, sectionId?: string) => {
    navigate(path);
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  };

  const handleDropdownToggle = (dropdown: string) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white shadow-2xl border-b border-gray-200' : 'bg-white/40 backdrop-blur-lg shadow-lg border-b border-white/20'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #0a7c6a 0%, #064e3b 100%)' }}>
              <span className="text-white font-bold text-lg">US</span>
            </div>
            <span className={`font-bold text-xl ${isScrolled ? 'text-gray-900' : 'text-gray-900 drop-shadow-md'}`}>
              UnderstandSalah
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <NavLink to="/" className={`font-medium transition-all duration-300 hover:scale-105 ${isScrolled ? 'text-gray-700 hover:text-teal-600' : 'text-gray-900 hover:text-teal-600 drop-shadow-md'}`}>Home</NavLink>

            {/* Product Dropdown */}
            <div className="relative group">
              <button
                className={`font-medium transition-all duration-300 hover:scale-105 flex items-center space-x-1 ${isScrolled ? 'text-gray-700 hover:text-teal-600' : 'text-gray-900 hover:text-teal-600 drop-shadow-md'}`}
                onMouseEnter={() => setActiveDropdown('product')}
              >
                <span>Product</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`absolute top-full left-0 mt-2 w-64 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 py-3 transition-all duration-300 ${activeDropdown === 'product' ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2'
                  }`}
                onMouseEnter={() => setActiveDropdown('product')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button type="button" onClick={() => scrollToSectionOnPage('/product', 'product-overview')} className="block w-full text-left px-6 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 transition-colors">What is UnderstandSalah?</button>
                <button type="button" onClick={() => scrollToSectionOnPage('/product', 'features')} className="block w-full text-left px-6 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 transition-colors">Features</button>
                <button type="button" onClick={() => scrollToSectionOnPage('/product', 'how-it-works')} className="block w-full text-left px-6 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 transition-colors">How does it work</button>
                <button type="button" onClick={() => scrollToSectionOnPage('/product', 'benefits')} className="block w-full text-left px-6 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 transition-colors">Benefits at a Glance</button>
              </div>
            </div>

            {/* Why Dropdown */}
            <div className="relative group">
              <button
                className={`font-medium transition-all duration-300 hover:scale-105 flex items-center space-x-1 ${isScrolled ? 'text-gray-700 hover:text-teal-600' : 'text-gray-900 hover:text-teal-600 drop-shadow-md'}`}
                onMouseEnter={() => setActiveDropdown('why')}
              >
                <span>Why</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`absolute top-full left-0 mt-2 w-72 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 py-3 transition-all duration-300 ${activeDropdown === 'why' ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2'
                  }`}
                onMouseEnter={() => setActiveDropdown('why')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button type="button" onClick={() => scrollToSectionOnPage('/why', 'why-understand')} className="block w-full text-left px-6 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 transition-colors">Why should we Understand Salah?</button>
                <button type="button" onClick={() => scrollToSectionOnPage('/why', 'youth-focus')} className="block w-full text-left px-6 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 transition-colors">Why kids and Youth must be addressed?</button>
                <button type="button" onClick={() => scrollToSectionOnPage('/why', 'common-mistakes')} className="block w-full text-left px-6 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 transition-colors">Common Mistakes in Salah</button>
              </div>
            </div>

            {/* Qlingo Dropdown */}
            <div className="relative group">
              <button
                className={`font-medium transition-all duration-300 hover:scale-105 flex items-center space-x-1 ${isScrolled ? 'text-gray-700 hover:text-teal-600' : 'text-gray-900 hover:text-teal-600 drop-shadow-md'}`}
                onMouseEnter={() => setActiveDropdown('qlingo')}
              >
                <span>Qlingo</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`absolute top-full left-0 mt-2 w-56 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 py-3 transition-all duration-300 ${activeDropdown === 'qlingo' ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2'
                  }`}
                onMouseEnter={() => setActiveDropdown('qlingo')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button type="button" onClick={() => scrollToSectionOnPage('/qlingo', 'qlingo-features')} className="block w-full text-left px-6 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 transition-colors">Features and Benefits</button>
                <button type="button" onClick={() => scrollToSectionOnPage('/qlingo', 'qlingo-download')} className="block w-full text-left px-6 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 transition-colors">Download</button>
              </div>
            </div>

            {/* Templates Dropdown */}
            <div className="relative group">
              <button
                className={`font-medium transition-all duration-300 hover:scale-105 flex items-center space-x-1 ${isScrolled ? 'text-gray-700 hover:text-teal-600' : 'text-gray-900 hover:text-teal-600 drop-shadow-md'}`}
                onMouseEnter={() => setActiveDropdown('templates')}
              >
                <span>Templates</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`absolute top-full left-0 mt-2 w-48 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 py-3 transition-all duration-300 ${activeDropdown === 'templates' ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2'
                  }`}
                onMouseEnter={() => setActiveDropdown('templates')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button type="button" onClick={() => scrollToSectionOnPage('/templates', 'template-elegant')} className="block w-full text-left px-6 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 transition-colors">Elegant</button>
                <button type="button" onClick={() => scrollToSectionOnPage('/templates', 'template-heritage')} className="block w-full text-left px-6 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 transition-colors">Heritage</button>
                <button type="button" onClick={() => scrollToSectionOnPage('/templates', 'template-classic1')} className="block w-full text-left px-6 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 transition-colors">Classic1</button>
                <button type="button" onClick={() => scrollToSectionOnPage('/templates', 'template-classic2')} className="block w-full text-left px-6 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 transition-colors">Classic2</button>
                <button type="button" onClick={() => scrollToSectionOnPage('/templates', 'template-classic3')} className="block w-full text-left px-6 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 transition-colors">Classic3</button>
              </div>
            </div>

            <NavLink to="/testimonials" className={`font-medium transition-all duration-300 hover:scale-105 ${isScrolled ? 'text-gray-700 hover:text-teal-600' : 'text-gray-900 hover:text-teal-600 drop-shadow-md'}`}>Testimonials</NavLink>

            {/* Partner Dropdown */}
            <div className="relative group">
              <button
                className={`font-medium transition-all duration-300 hover:scale-105 flex items-center space-x-1 ${isScrolled ? 'text-gray-700 hover:text-teal-600' : 'text-gray-900 hover:text-teal-600 drop-shadow-md'}`}
                onMouseEnter={() => setActiveDropdown('partner')}
              >
                <span>Partner</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`absolute top-full left-0 mt-2 w-56 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 py-3 transition-all duration-300 ${activeDropdown === 'partner' ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2'
                  }`}
                onMouseEnter={() => setActiveDropdown('partner')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button type="button" onClick={() => scrollToSectionOnPage('/partner', 'partnership-opportunities')} className="block w-full text-left px-6 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 transition-colors">Opportunities for?</button>
                <button type="button" onClick={() => scrollToSectionOnPage('/partner', 'why-partner')} className="block w-full text-left px-6 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 transition-colors">Why partner with us?</button>
              </div>
            </div>

            {/* Contact Dropdown */}
            <div className="relative group">
              <button
                className="px-6 py-3 rounded-2xl text-white font-semibold transition-all duration-300 text-center hover:scale-105 flex items-center space-x-2"
                style={{ background: 'linear-gradient(135deg, #0a7c6a 0%, #064e3b 100%)' }}
                onMouseEnter={() => setActiveDropdown('contact')}
              >
                <span>Contact Us</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`absolute top-full right-0 mt-2 w-48 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 py-3 transition-all duration-300 ${activeDropdown === 'contact' ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2'
                  }`}
                onMouseEnter={() => setActiveDropdown('contact')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button type="button" onClick={() => scrollToSectionOnPage('/contact', 'contact')} className="block w-full text-left px-6 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 transition-colors">Contact Us</button>
                <button type="button" onClick={() => scrollToSectionOnPage('/contact', 'about-us')} className="block w-full text-left px-6 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 transition-colors">About Us</button>
                <button type="button" onClick={() => scrollToSectionOnPage('/contact', 'terms')} className="block w-full text-left px-6 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 transition-colors">Terms & Conditions</button>
                <button type="button" onClick={() => scrollToSectionOnPage('/contact', 'privacy')} className="block w-full text-left px-6 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 transition-colors">Privacy Policy</button>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-3 rounded-2xl transition-all duration-300 ${isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-6 border-t border-white/10">
            <div className="space-y-3">
              <NavLink to="/" className="block w-full text-left px-4 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 rounded-xl transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Home</NavLink>

              {/* Mobile Product Section */}
              <div className="space-y-2">
                <button
                  onClick={() => handleDropdownToggle('mobile-product')}
                  className="flex items-center justify-between w-full px-4 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 rounded-xl transition-colors"
                >
                  <span>Product</span>
                  <svg className={`w-4 h-4 transition-transform ${activeDropdown === 'mobile-product' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {activeDropdown === 'mobile-product' && (
                  <div className="pl-6 space-y-2">
                    <button type="button" onClick={() => scrollToSectionOnPage('/product', 'product-overview')} className="block w-full text-left px-4 py-2 text-gray-600 hover:text-teal-600">What is UnderstandSalah?</button>
                    <button type="button" onClick={() => scrollToSectionOnPage('/product', 'features')} className="block w-full text-left px-4 py-2 text-gray-600 hover:text-teal-600">Features</button>
                    <button type="button" onClick={() => scrollToSectionOnPage('/product', 'how-it-works')} className="block w-full text-left px-4 py-2 text-gray-600 hover:text-teal-600">How does it work</button>
                    <button type="button" onClick={() => scrollToSectionOnPage('/product', 'benefits')} className="block w-full text-left px-4 py-2 text-gray-600 hover:text-teal-600">Benefits at a Glance</button>
                  </div>
                )}
              </div>

              {/* Mobile Why Section */}
              <div className="space-y-2">
                <button
                  onClick={() => handleDropdownToggle('mobile-why')}
                  className="flex items-center justify-between w-full px-4 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 rounded-xl transition-colors"
                >
                  <span>Why</span>
                  <svg className={`w-4 h-4 transition-transform ${activeDropdown === 'mobile-why' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {activeDropdown === 'mobile-why' && (
                  <div className="pl-6 space-y-2">
                    <button type="button" onClick={() => scrollToSectionOnPage('/why', 'why-understand')} className="block w-full text-left px-4 py-2 text-gray-600 hover:text-teal-600">Why should we Understand Salah?</button>
                    <button type="button" onClick={() => scrollToSectionOnPage('/why', 'youth-focus')} className="block w-full text-left px-4 py-2 text-gray-600 hover:text-teal-600">Why kids and Youth must be addressed?</button>
                    <button type="button" onClick={() => scrollToSectionOnPage('/why', 'common-mistakes')} className="block w-full text-left px-4 py-2 text-gray-600 hover:text-teal-600">Common Mistakes in Salah</button>
                  </div>
                )}
              </div>

              {/* Mobile Qlingo Section */}
              <div className="space-y-2">
                <button
                  onClick={() => handleDropdownToggle('mobile-qlingo')}
                  className="flex items-center justify-between w-full px-4 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 rounded-xl transition-colors"
                >
                  <span>Qlingo</span>
                  <svg className={`w-4 h-4 transition-transform ${activeDropdown === 'mobile-qlingo' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {activeDropdown === 'mobile-qlingo' && (
                  <div className="pl-6 space-y-2">
                    <button type="button" onClick={() => scrollToSectionOnPage('/qlingo', 'qlingo-features')} className="block w-full text-left px-4 py-2 text-gray-600 hover:text-teal-600">Features and Benefits</button>
                    <button type="button" onClick={() => scrollToSectionOnPage('/qlingo', 'qlingo-download')} className="block w-full text-left px-4 py-2 text-gray-600 hover:text-teal-600">Download</button>
                  </div>
                )}
              </div>

              {/* Mobile Templates Section */}
              <div className="space-y-2">
                <button
                  onClick={() => handleDropdownToggle('mobile-templates')}
                  className="flex items-center justify-between w-full px-4 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 rounded-xl transition-colors"
                >
                  <span>Templates</span>
                  <svg className={`w-4 h-4 transition-transform ${activeDropdown === 'mobile-templates' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {activeDropdown === 'mobile-templates' && (
                  <div className="pl-6 space-y-2">
                    <button type="button" onClick={() => scrollToSectionOnPage('/templates', 'template-elegant')} className="block w-full text-left px-4 py-2 text-gray-600 hover:text-teal-600">Elegant</button>
                    <button type="button" onClick={() => scrollToSectionOnPage('/templates', 'template-heritage')} className="block w-full text-left px-4 py-2 text-gray-600 hover:text-teal-600">Heritage</button>
                    <button type="button" onClick={() => scrollToSectionOnPage('/templates', 'template-classic1')} className="block w-full text-left px-4 py-2 text-gray-600 hover:text-teal-600">Classic1</button>
                    <button type="button" onClick={() => scrollToSectionOnPage('/templates', 'template-classic2')} className="block w-full text-left px-4 py-2 text-gray-600 hover:text-teal-600">Classic2</button>
                    <button type="button" onClick={() => scrollToSectionOnPage('/templates', 'template-classic3')} className="block w-full text-left px-4 py-2 text-gray-600 hover:text-teal-600">Classic3</button>
                  </div>
                )}
              </div>

              <NavLink to="/testimonials" className="block w-full text-left px-4 py-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 rounded-xl transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Testimonials</NavLink>

              <div className="space-y-2">
                <button type="button" onClick={() => scrollToSectionOnPage('/contact', 'contact')} className="block w-full text-left px-4 py-2 text-gray-600 hover:text-teal-600">Contact Us</button>
                <button type="button" onClick={() => scrollToSectionOnPage('/contact', 'about-us')} className="block w-full text-left px-4 py-2 text-gray-600 hover:text-teal-600">About Us</button>
                <button type="button" onClick={() => scrollToSectionOnPage('/contact', 'terms')} className="block w-full text-left px-4 py-2 text-gray-600 hover:text-teal-600">Terms & Conditions</button>
                <button type="button" onClick={() => scrollToSectionOnPage('/contact', 'privacy')} className="block w-full text-left px-4 py-2 text-gray-600 hover:text-teal-600">Privacy Policy</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

// Main App component
function App() {
  return (
    <Router>
      <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #fafafa 0%, #f0fdfa 50%, #ecfdf5 100%)' }}>
        <ScrollProgressIndicator />
        <Navigation />
        <PageTransition>
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/product" element={<ProductPage />} />
              <Route path="/why" element={<WhyPage />} />
              <Route path="/qlingo" element={<QlingoPage />} />
              <Route path="/templates" element={<TemplatesPage />} />
              <Route path="/testimonials" element={<TestimonialsPage />} />
              <Route path="/partner" element={<PartnerPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </Suspense>
        </PageTransition>
        {/* Footer */}
        <footer className="py-16" style={{ background: 'linear-gradient(135deg, #0a7c6a 0%, #064e3b 100%)' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">US</span>
                  </div>
                  <span className="font-bold text-2xl text-white">UnderstandSalah</span>
                </div>
                <p className="text-white/80 mb-6 max-w-md text-lg leading-relaxed">
                  Empowering Masajid and Islamic institutions to make Salah spiritually engaging
                  through AI-powered verse translations and learning experiences.
                </p>
                <div className="text-white/70 space-y-2">
                  <p>📧 salah@understandquran.com</p>
                  <p>🌐 www.understandsalah.com</p>
                  <p>📞 +91 88975 94440 | +91 88971 65151</p>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-xl mb-6 text-white">Features</h3>
                <ul className="space-y-2 text-teal-200">
                  <li>Smart Azaan Display</li>
                  <li>Live Salah Meanings</li>
                  <li>Azkaar-e-Namaz</li>
                  <li>Daily Hadith</li>
                  <li>Masjid Announcements</li>
                  <li>Donations Module</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-xl mb-6 text-white">Locations</h3>
                <ul className="space-y-2 text-teal-200">
                  <li>Masajid</li>
                  <li>Islamic Schools</li>
                  <li>Colleges & Universities</li>
                  <li>Homes</li>
                  <li>Hostels</li>
                  <li>Madaaris</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-white/20 mt-12 pt-8 text-center text-white/70">
              <p>&copy; 2024 UnderstandSalah. All rights reserved. Developed with ❤️ for the Ummah.</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );

}

export default App;
