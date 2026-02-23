import React, { useState, useEffect, useRef } from 'react';
import { theme } from '@/utils/theme';
import { whatIsUnderstandSalah } from '@/data/pages/product';
import { motion } from 'framer-motion';

const UsageLocation = () => {
    const { useCases } = whatIsUnderstandSalah;
    const [activeIndex, setActiveIndex] = useState(0);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [scrollY, setScrollY] = useState(0);
    const containerRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        const handleMouseMove = (e) => {
            if (containerRef.current) {
                const rect = containerRef.current.getBoundingClientRect();
                setMousePos({
                    x: ((e.clientX - rect.left) / rect.width) * 100,
                    y: ((e.clientY - rect.top) / rect.height) * 100
                });
            }
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % useCases.items.length);
        }, 6000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div
            ref={containerRef}
            className="min-h-screen relative overflow-hidden"

        >
            {/* Floating orbs that follow mouse */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(5)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-32 h-32 rounded-full opacity-20 animate-pulse"
                        style={{
                            background: `radial-gradient(circle, ${i % 2 === 0 ? theme.primary : theme.accent}40 0%, transparent 70%)`,
                            left: `${(mousePos.x + i * 15) % 100}%`,
                            top: `${(mousePos.y + i * 20) % 100}%`,
                            transform: `translate(-50%, -50%) scale(${1 + i * 0.1})`,
                            transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
                            animationDelay: `${i * 0.5}s`
                        }}
                    />
                ))}
            </div>

            {/* Main content */}
            <div className="relative z-10 px-4 sm:px-6 lg:px-16 pt-16 sm:pt-24 md:pt-32 pb-12 sm:pb-16 md:pb-20">
                <div className="max-w-7xl mx-auto">

                    {/* Futuristic header */}
                    <div className="text-center">


                        <h1 className="mb-6 sm:mb-8 leading-[0.85]"
                            style={{
                                fontSize: 'clamp(2.5rem, 12vw, 10rem)',
                                fontWeight: theme.typography.weight.extrabold,
                                background: `linear-gradient(135deg, ${theme.colors.neutral[900]} 0%, ${theme.primary} 50%, ${theme.accent} 100%)`,
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundSize: '200% 200%',
                                animation: 'gradient-shift 4s ease infinite'
                            }}>
                            {useCases.title.prefix}
                            <br />
                            <span className="italic">{useCases.title.highlight}</span>
                            <br />
                            <span style={{ fontSize: 'clamp(2rem, 8vw, 6rem)', opacity: 0.7 }}>
                                {useCases.title.suffix}
                            </span>
                        </h1>
                    </div>

                    {/* Revolutionary floating grid */}
                    <div className="relative">
                        {/* Background mesh */}
                        <div className="absolute inset-0 opacity-10">
                            <svg width="100%" height="100%" className="absolute inset-0">
                                <defs>
                                    <pattern id="mesh" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                                        <path d="M 100 0 L 0 0 0 100" fill="none" stroke={theme.primary} strokeWidth="1" />
                                    </pattern>
                                </defs>
                                <rect width="100%" height="100%" fill="url(#mesh)" />
                            </svg>
                        </div>

                        {/* Floating cards with magnetic hover */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-7xl mx-auto">
                            {useCases.items.map((item, index) => {
                                const isActive = activeIndex === index;
                                const delay = index * 0.15;

                                return (
                                    <div
                                        key={index}
                                        className="group relative cursor-pointer"
                                        style={{
                                            transform: `translateY(${Math.sin((scrollY + index * 100) * 0.01) * 10}px) rotateX(${isActive ? 5 : 0}deg)`,
                                            transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                                            transformStyle: 'preserve-3d'
                                        }}
                                        onClick={() => setActiveIndex(index)}
                                    >
                                        {/* Magnetic field effect */}
                                        <div
                                            className="absolute inset-0 rounded-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"
                                            style={{
                                                background: `radial-gradient(circle at center, ${theme.primary}20 0%, transparent 70%)`,
                                                transform: 'scale(1.2)',
                                                filter: 'blur(20px)'
                                            }}
                                        />

                                        <div
                                            className="relative overflow-hidden group-hover:scale-105 transition-all duration-700"
                                            style={{
                                                height: '400px',
                                                background: isActive
                                                    ? `linear-gradient(135deg, ${theme.colors.glass.medium}, ${theme.colors.glass.light})`
                                                    : `${theme.colors.glass.light}`,
                                                backdropFilter: 'blur(25px)',
                                                border: isActive
                                                    ? `2px solid ${theme.primary}80`
                                                    : `1px solid ${theme.colors.neutral[200]}`,
                                                borderRadius: theme.radius['3xl'],
                                                boxShadow: isActive
                                                    ? `0 25px 50px -12px ${theme.primary}30, 0 0 0 1px ${theme.primary}20`
                                                    : `0 10px 40px -10px ${theme.colors.neutral[900]}10`
                                            }}
                                        >
                                            {/* Image with parallax effect */}
                                            <div className="absolute  group-hover:scale-110 transition-transform duration-500">
                                                {item.image ? (
                                                    <div className="relative">
                                                        <img
                                                            src={item.image}
                                                            alt={item.name}
                                                            className="aspect[1/1] object-cover rounded-2xl shadow-xl"
                                                            style={{
                                                                filter: 'brightness(1.1) contrast(1.05)',
                                                                transform: isActive ? 'rotateY(10deg) rotateX(5deg)' : 'none',
                                                                transition: 'all 0.5s ease'
                                                            }}
                                                        />
                                                        {/* Holographic overlay */}
                                                        <div
                                                            className="absolute inset-0 rounded-2xl opacity-30"
                                                            style={{
                                                                background: `linear-gradient(45deg, ${theme.primary}40, ${theme.accent}40)`,
                                                                mixBlendMode: 'overlay'
                                                            }}
                                                        />
                                                    </div>
                                                ) : (
                                                    <div
                                                        className="w-24 h-24 rounded-2xl relative overflow-hidden"
                                                        style={{
                                                            background: `linear-gradient(135deg, ${theme.primary}, ${theme.primaryLight})`,
                                                            transform: isActive ? 'rotateY(15deg) rotateX(10deg)' : 'rotateY(5deg)',
                                                            transition: 'all 0.5s ease'
                                                        }}
                                                    >
                                                        <div className="absolute inset-0 bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center">
                                                            <div className="w-8 h-8 bg-white rounded-lg opacity-90" />
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Floating particles */}
                                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                                {[...Array(6)].map((_, i) => (
                                                    <div
                                                        key={i}
                                                        className="absolute w-1 h-1 rounded-full opacity-40 animate-pulse"
                                                        style={{
                                                            backgroundColor: i % 2 === 0 ? theme.primary : theme.accent,
                                                            left: `${20 + i * 12}%`,
                                                            top: `${15 + i * 8}%`,
                                                            animationDelay: `${i * 0.3}s`,
                                                            animationDuration: '3s'
                                                        }}
                                                    />
                                                ))}
                                            </div>

                                            {/* Content with advanced typography */}
                                            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8">
                                                <div className="space-y-3 sm:space-y-4 md:space-y-6">


                                                    <h3
                                                        className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[${theme.primary}]`}

                                                    >
                                                        {item.name}
                                                    </h3>


                                                </div>
                                            </div>

                                            {/* Holographic border effect */}
                                            <div
                                                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                                                style={{
                                                    background: `linear-gradient(135deg, ${theme.primary}10, transparent, ${theme.accent}10)`,
                                                    border: `1px solid ${theme.primary}20`
                                                }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>


                </div>
            </div>

         
        </div>
    );
};

// Futuristic preview
const UsageLocationPreview = ({ onNavigate }: { onNavigate: () => void }) => {
    const { useCases } = whatIsUnderstandSalah;
    const [activeFeature, setActiveFeature] = useState(0);
    const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
    const featuredItems = useCases.items.slice(0, 3);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveFeature((prev) => (prev + 1) % featuredItems.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative overflow-hidden py-8 sm:py-12">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-center mb-8 sm:mb-12 md:mb-16"
            >

                <h2
                    className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-4"
                    style={{
                        background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.primaryLight} 50%, ${theme.accent} 100%)`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    }}
                >
                    Where Can It Be Used ?
                </h2>
                <p
                    className="text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto px-4"
                    style={{ color: theme.colors.neutral[600] }}
                >
                    Discover the various applications of UnderstandSalah in your community.
                </p>
            </motion.div>



            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 cursor-pointer" onClick={onNavigate}>


                <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16 items-center">
                    <div className="space-y-4 sm:space-y-6 lg:space-y-8">
                        {featuredItems.map((item, index) => (
                            <div
                                key={index}
                                className="group transition-all duration-700 hover:scale-105"
                                style={{
                                    transform: activeFeature === index ? 'scale(1.05)' : 'scale(1)',
                                }}
                                onClick={() => setActiveFeature(index)}
                            >
                                <div
                                    className="p-4 sm:p-6 lg:p-10 rounded-3xl bg-white/50 backdrop-blur-xl"
                                    style={{

                                        backdropFilter: 'blur(25px)',
                                        border: activeFeature === index
                                            ? `2px solid ${theme.primary}`
                                            : `1px solid ${theme.colors.neutral[200]}`,
                                        boxShadow: activeFeature === index
                                            ? `0 25px 50px -12px ${theme.primary}30`
                                            : `0 10px 30px -10px ${theme.colors.neutral[900]}10`
                                    }}
                                >
                                    <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 lg:gap-8">
                                        <div
                                            className="w-24 h-24 lg:w-32 lg:h-32 flex-shrink-0 rounded-3xl flex items-center justify-center transition-all duration-500"
                                            style={{
                                                background: activeFeature === index
                                                    ? `linear-gradient(135deg, ${theme.primary}, ${theme.primaryLight})`
                                                    : theme.colors.neutral[200],
                                                transform: activeFeature === index ? 'rotateY(15deg) scale(1.1)' : 'rotateY(0) scale(1)'
                                            }}
                                        >
                                            {item.image ? (
                                                <img src={item.image} alt={item.name} className="object-cover rounded-2xl shadow-xl" />
                                            ) : (
                                                <div className="w-16 h-16 bg-white rounded-xl opacity-90 shadow-2xl" />
                                            )}
                                        </div>
                                        <div className="flex-1 text-center sm:text-left">
                                            <h3
                                                className="text-lg sm:text-xl lg:text-2xl mb-2 lg:mb-3"
                                                style={{
                                                    fontWeight: theme.typography.weight.bold,
                                                    color: activeFeature === index ? theme.primary : theme.colors.neutral[800]
                                                }}
                                            >
                                                {item.name}
                                            </h3>
                                            <p
                                                className="text-sm sm:text-base lg:text-lg"
                                                style={{
                                                    color: theme.colors.neutral[600],
                                                    lineHeight: '1.6'
                                                }}
                                            >
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="relative mt-6 sm:mt-8 lg:mt-0">
                        <div
                            className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] rounded-3xl overflow-hidden"
                        >
                            <div className="absolute inset-0 flex items-center justify-center p-4 lg:p-8">
                                {featuredItems[activeFeature].image ? (
                                    <div className="relative w-full max-w-lg lg:max-w-2xl mx-auto">
                                        <div className="aspect-[1/1] w-full rounded-3xl overflow-hidden shadow-2xl">
                                            <img
                                                src={featuredItems[activeFeature].image}
                                                alt={featuredItems[activeFeature].name}
                                                className="w-full h-full object-cover rounded-3xl transition-all duration-1000"
                                                style={{
                                                    transform: `rotateY(${activeFeature * 15}deg) rotateX(10deg) scale(${1 + activeFeature * 0.05})`,
                                                    transformStyle: 'preserve-3d',
                                                    filter: 'brightness(1.1) contrast(1.05) saturate(1.1)'
                                                }}
                                            />
                                            {/* Holographic overlay */}
                                            <div
                                                className="absolute inset-0 rounded-3xl opacity-30 transition-all duration-1000 pointer-events-none"
                                                style={{
                                                    background: `linear-gradient(45deg, ${theme.primary}40, ${theme.accent}30, transparent)`,
                                                    mixBlendMode: 'overlay'
                                                }}
                                            />
                                            {/* Floating glow */}
                                            <div
                                                className="absolute inset-0 rounded-3xl opacity-40 blur-2xl transition-all duration-1000 pointer-events-none"
                                                style={{
                                                    background: `linear-gradient(45deg, ${theme.primary}50, ${theme.accent}30)`,
                                                    transform: 'scale(1.2)',
                                                    zIndex: -1
                                                }}
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <div
                                        className="w-80 h-80 rounded-3xl shadow-2xl transition-all duration-1000 flex items-center justify-center relative overflow-hidden"
                                        style={{
                                            background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
                                            transform: `rotateY(${activeFeature * 15}deg) rotateX(10deg) scale(${1 + activeFeature * 0.1})`,
                                            transformStyle: 'preserve-3d'
                                        }}
                                    >
                                        <div className="absolute inset-0 bg-white bg-opacity-10 backdrop-blur-sm" />
                                        <div className="relative z-10 w-32 h-32 bg-white rounded-2xl opacity-90 shadow-2xl flex items-center justify-center">
                                            <div className="w-16 h-16 bg-gradient-to-br from-gray-400 to-gray-600 rounded-xl" />
                                        </div>
                                        {/* Animated mesh pattern */}
                                        <div className="absolute inset-0 opacity-20">
                                            <svg width="100%" height="100%">
                                                <defs>
                                                    <pattern id={`preview-mesh-${activeFeature}`} x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                                                        <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
                                                    </pattern>
                                                </defs>
                                                <rect width="100%" height="100%" fill={`url(#preview-mesh-${activeFeature})`} />
                                            </svg>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export { UsageLocation as default, UsageLocationPreview };