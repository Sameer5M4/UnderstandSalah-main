import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from '../components/HeroModern';
import { ProductPreview } from '@/components/ProductOverview';
import { useNavigate } from 'react-router-dom';
import FeaturesPreview from "@/components/3d/FeatureCard3D2";
import { BenefitsPreview } from '@/components/BenefitsAtAGlance';
import { UsageLocationPreview } from '@/components/UsageLocation';
import { theme } from '@/utils/theme';
import { QlingoFeaturesPreview } from '@/components/QlingoFeatures';
import { WhyPreviewSection } from '@/pages/WhyPage';
import { TemplatePreview } from '../components/TemplateShowcase';
import Testimonials from '../components/Testimonials';


// Enhanced Section Transition Header
// function SectionTransitionHeader() {
//     const sections = [
//         {
//             title: "Product Overview",
//             subtitle: "Explore the complete UnderstandSalah experience",

//             color: theme.primary
//         },
//         {
//             title: "Powerful Features",
//             subtitle: "Discover innovative tools for Islamic communities",

//             color: theme.primaryLight
//         },
//         {
//             title: "Benefits at a Glance",
//             subtitle: "See the advantages of using UnderstandSalah",

//             color: theme.primary
//         },
//         {
//             title: "Where Can It Be Used?",
//             subtitle: "Find out the various applications of our product",

//             color: theme.primaryLight
//         }
//     ];

//     const [currentIndex, setCurrentIndex] = useState(0);

//     useEffect(() => {
//         const interval = setInterval(() => {
//             setCurrentIndex((prev) => (prev + 1) % sections.length);
//         }, 4000);
//         return () => clearInterval(interval);
//     }, []);

//     return (
//         <div className="relative py-16 lg:py-24 overflow-hidden">
//             {/* Flowing background with organic shapes */}
//             <motion.div
//                 className="absolute inset-0 opacity-5 blur-3xl"
//                 style={{
//                     background: `radial-gradient(ellipse at 25% 25%, ${theme.primary}40 0%, transparent 50%), 
//                                 radial-gradient(ellipse at 75% 75%, ${theme.primary}30 0%, transparent 50%),
//                                 radial-gradient(ellipse at 50% 10%, ${theme.primary}35 0%, transparent 50%)`,
//                     borderRadius: '60% 40% 70% 30% / 40% 60% 30% 70%'
//                 }}
//                 animate={{
//                     borderRadius: [
//                         '60% 40% 70% 30% / 40% 60% 30% 70%',
//                         '40% 60% 30% 70% / 60% 40% 70% 30%',
//                         '60% 40% 70% 30% / 40% 60% 30% 70%'
//                     ]
//                 }}
//                 transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
//             />

//             <div className="relative z-10 text-center max-w-5xl mx-auto px-4 lg:px-6">
//                 <AnimatePresence mode="wait">
//                     <motion.div
//                         key={currentIndex}
//                         initial={{ opacity: 0, y: 60, scale: 0.9 }}
//                         animate={{ opacity: 1, y: 0, scale: 1 }}
//                         exit={{ opacity: 0, y: -60, scale: 0.9 }}
//                         transition={{ duration: 0.8, ease: "easeOut" }}
//                         className="space-y-8"
//                     >


//                         {/* Title with Gradient Animation */}
//                         <motion.h2
//                             className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
//                             style={{
//                                 background: `linear-gradient(135deg, ${sections[currentIndex].color} 0%, ${theme.primary} 50%, ${theme.primary} 100%)`,
//                                 WebkitBackgroundClip: 'text',
//                                 WebkitTextFillColor: 'transparent',
//                                 backgroundClip: 'text'
//                             }}
//                             animate={{
//                                 backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
//                             }}
//                             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//                         >
//                             {sections[currentIndex].title}
//                         </motion.h2>

//                         {/* Subtitle with Typing Effect */}
//                         <motion.p
//                             className="text-xl lg:text-2xl font-medium leading-relaxed max-w-4xl mx-auto"
//                             style={{ color: theme.colors.neutral[600] }}
//                             initial={{ opacity: 0 }}
//                             animate={{ opacity: 1 }}
//                             transition={{ delay: 0.3, duration: 0.8 }}
//                         >
//                             {sections[currentIndex].subtitle}
//                         </motion.p>


//                     </motion.div>
//                 </AnimatePresence>


//             </div>
//         </div>
//     );
// }

export default function HomePage() {
    const navigate = useNavigate();
    const [pendingNav, setPendingNav] = useState<{ path: string; sectionId?: string } | null>(null);

    const scrollToSectionOnPage = useCallback((path, sectionId) => {

        // Use useEffect for navigation
        if (path) {
            navigate(path);
        }

        if (sectionId) {
            setTimeout(() => {
                const el = document.getElementById(sectionId);
                if (el) {
                    el.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }, 600);
        }
    }, [navigate]);

    useEffect(() => {
        if (!pendingNav) return;

        // navigate inside effect
        navigate(pendingNav.path);

        if (pendingNav.sectionId) {
            setTimeout(() => {
                const el = document.getElementById(pendingNav.sectionId!);
                if (el) {
                    el.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                    });
                }
            }, 600);
        }

        setPendingNav(null); // cleanup
    }, [pendingNav, navigate]);

    return (
        <main className="min-h-screen relative overflow-hidden">
            {/* Enhanced Hero Section */}
            <Hero />

            <div className="relative">
                {/* Enhanced Preview Sections with Organic Spacing */}
                <div className="relative z-10 space-y-8 sm:space-y-12 md:space-y-16 lg:space-y-24 xl:space-y-32">

                    {/* Features Section */}
                    <div style={{ backgroundColor: theme.primary }}>
                        <FeaturesPreview onNavigate={() => {
                            scrollToSectionOnPage('/product', 'features');
                        }} />
                    </div>

                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <ProductPreview onNavigate={() => {
                            scrollToSectionOnPage('/product', 'product-overview');
                        }} />
                    </div>

                    <div className="mx-auto px-4 sm:px-6 lg:px-8" style={{ background: theme.gradients.light.accent }}>
                        <BenefitsPreview onNavigate={() => {
                            scrollToSectionOnPage('/product', 'benefits-at-a-glance');
                        }} />
                    </div>

                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12 md:pb-16 lg:pb-24 xl:pb-32">
                        <UsageLocationPreview onNavigate={() => {
                            scrollToSectionOnPage('/product', 'where-can-it-be-used');
                        }} />
                    </div>

                </div>
            </div>

            <div className="px-0">
                <WhyPreviewSection
                    onNavigate={(id: string) => {
                        scrollToSectionOnPage('/why', id);
                    }}
                />
            </div>

            <motion.div
                className="relative w-full h-24 sm:h-32 md:h-36 lg:h-40 -mb-6 sm:-mb-8 z-20"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: 'easeOut' }}
            >
                <motion.svg
                    className="absolute inset-0 w-full h-full"
                    viewBox="0 0 1440 180"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                    animate={{ y: [0, -10, 0, 10, 0] }}
                    transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
                >
                    <defs>
                        <linearGradient id="qlingo-divider-gradient" x1="0" y1="0" x2="1440" y2="180" gradientUnits="userSpaceOnUse">
                            <stop stopColor={theme.primary} stopOpacity="0.85" />
                            <stop offset="0.5" stopColor={theme.primaryLight} stopOpacity="0.7" />
                            <stop offset="1" stopColor={theme.accent} stopOpacity="0.8" />
                        </linearGradient>
                        <filter id="qlingo-glass-blur" x="-20%" y="-20%" width="140%" height="140%">
                            <feGaussianBlur stdDeviation="18" result="blur" />
                            <feComponentTransfer>
                                <feFuncA type="linear" slope="0.7" />
                            </feComponentTransfer>
                            <feMerge>
                                <feMergeNode />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>
                    <motion.path
                        d="M0,80 Q360,180 720,80 T1440,80 V180 H0Z"
                        fill="url(#qlingo-divider-gradient)"
                        filter="url(#qlingo-glass-blur)"
                        initial={false}
                        animate={{
                            d: [
                                'M0,80 Q360,180 720,80 T1440,80 V180 H0Z',
                                'M0,90 Q360,160 720,100 T1440,90 V180 H0Z',
                                'M0,80 Q360,180 720,80 T1440,80 V180 H0Z',
                                'M0,70 Q360,200 720,60 T1440,70 V180 H0Z',
                                'M0,80 Q360,180 720,80 T1440,80 V180 H0Z'
                            ],
                            pathLength: [0.95, 1, 0.95]
                        }}
                        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
                        style={{ opacity: 0.85 }}
                    />
                    <motion.path
                        d="M0,120 Q360,40 720,120 T1440,120 V180 H0Z"
                        fill="url(#qlingo-divider-gradient)"
                        filter="url(#qlingo-glass-blur)"
                        initial={false}
                        animate={{
                            d: [
                                'M0,120 Q360,40 720,120 T1440,120 V180 H0Z',
                                'M0,130 Q360,60 720,110 T1440,130 V180 H0Z',
                                'M0,120 Q360,40 720,120 T1440,120 V180 H0Z',
                                'M0,110 Q360,20 720,130 T1440,110 V180 H0Z',
                                'M0,120 Q360,40 720,120 T1440,120 V180 H0Z'
                            ],
                            opacity: [0.5, 0.7, 0.5]
                        }}
                        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
                        style={{ mixBlendMode: 'lighten' }}
                    />
                </motion.svg>
            </motion.div>

            <div className='mt-4 sm:mt-6 md:mt-8' style={{ background: theme.gradients.primary }}>
                <QlingoFeaturesPreview
                    onNavigate={() => scrollToSectionOnPage('/qlingo', 'qlingo-features')}
                />
            </div>

            <div>
                <TemplatePreview
                    onNavigate={() => scrollToSectionOnPage('/templates', 'templates')}
                />
            </div>

            <div>
                <Testimonials />
            </div>
        </main>
    );
}