import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { theme } from '@/utils/theme';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';

const benefits = [
    {
        id: 1,
        title: 'Makes Salah Spiritually Engaging',
        icon: '/images/benefits/1.svg',
        image: '/images/benefits/1.jpg'
    },
    {
        id: 2,
        title: 'Revives the Legacy of Masjid as Centers of Learning',
        icon: '/images/benefits/2.svg',
        image: '/images/benefits/2.jpg'
    },
    {
        id: 3,
        title: 'Transforms Masjid & School Displays',
        icon: '/images/benefits/3.svg',
        image: '/images/benefits/3.jpg'
    },
    {
        id: 4,
        title: 'Engages Youth with Faith-Driven Technology',
        icon: '/images/benefits/4.svg',
        image: '/images/benefits/4.jpg'
    },
    {
        id: 5,
        title: 'Encourages Deeper Focus & Rewards in Salah',
        icon: '/images/benefits/5.svg',
        image: '/images/benefits/5.jpg'
    },
    {
        id: 6,
        title: 'Customizable as per your need',
        icon: '/images/benefits/6.svg',
        image: '/images/benefits/6.jpg'
    }
];

// Enhanced Benefits Preview Component for Home Page
export const BenefitsPreview = ({ onNavigate }) => {
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [isInView, setIsInView] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => setIsInView(entry.isIntersecting),
            { threshold: 0.1 }
        );

        const element = document.getElementById('benefits-preview');
        if (element) observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <motion.section
            id="benefits-preview"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="py-20 relative overflow-hidden cursor-pointer"
            onClick={onNavigate}
        >
            <div className="max-w-8xl mx-auto ">
                {/* Enhanced Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >

                    <h2
                        className="text-4xl lg:text-5xl font-bold mb-6"
                        style={{
                            background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.primaryLight} 50%, ${theme.accent} 100%)`,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text'
                        }}
                    >
                        Benefits at a Glance
                    </h2>
                    <p
                        className="text-xl leading-relaxed max-w-3xl mx-auto"
                        style={{ color: theme.colors.neutral[600] }}
                    >
                        See how UnderstandSalah brings real value to your masjid, school, and community—making every experience more meaningful and connected.
                    </p>
                </motion.div>

                {/* Enhanced Benefits Grid */}
                <motion.div
                    className="relative rounded-3xl overflow-hidden group"
                    style={{
                        background: theme.glass.light.background,
                        backdropFilter: theme.glass.light.backdropFilter,

                    }}
                    whileHover={{
                        scale: 1.01,
                        y: -5,
                        boxShadow: theme.shadows['2xl']
                    }}
                    transition={{ duration: 0.4 }}
                >
                    {/* Animated background */}
                    <motion.div
                        className="absolute inset-0 opacity-0 group-hover:opacity-5"
                        style={{
                            background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.primaryLight} 50%, ${theme.accent} 100%)`
                        }}
                        transition={{ duration: 0.5 }}
                    />

                    <div className=" lg:p-12 relative z-10">
                        {/* Benefits Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {benefits.slice(0, 3).map((benefit, index) => (
                                <motion.div
                                    key={benefit.id}
                                    className="relative group/item"
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                                    viewport={{ once: true }}
                                    onHoverStart={() => setHoveredIndex(index)}
                                    onHoverEnd={() => setHoveredIndex(null)}
                                    whileHover={{ y: -8 }}
                                >
                                    <div
                                        className="relative h-full  rounded-2xl  transition-all duration-300"
                                    // style={{
                                    //     background: hoveredIndex === index ? theme.colors.neutral[0] : theme.colors.neutral[50],
                                    //     borderColor: hoveredIndex === index ? theme.primary : theme.colors.neutral[200],
                                    //     boxShadow: hoveredIndex === index ? theme.shadows.lg : theme.shadows.sm
                                    // }}
                                    >
                                        {/* Benefit Number Badge */}


                                        {/* Icon Container */}
                                        <motion.div
                                            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto"
                                            style={{ backgroundColor: theme.primary }}
                                            whileHover={{ scale: 1.1, rotate: 5 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <motion.img
                                                src={benefit.icon}
                                                alt="icon"
                                                className="w-8 h-8 object-contain filter brightness-0 invert"
                                                animate={{
                                                    rotate: hoveredIndex === index ? [0, 5, -5, 0] : 0
                                                }}
                                                transition={{ duration: 0.5 }}
                                            />
                                        </motion.div>

                                        {/* Title with enhanced typography */}
                                        <h3
                                            className="text-lg font-bold text-center mb-4 leading-tight group-hover/item:tracking-wide transition-all duration-300"
                                            style={{ color: theme.colors.neutral[900] }}
                                        >
                                            {benefit.title.split(' ').map((word, i) => (
                                                <motion.span
                                                    key={i}
                                                    className="inline-block mr-1"
                                                    animate={{
                                                        color: hoveredIndex === index ? theme.primary : theme.colors.neutral[900]
                                                    }}
                                                    transition={{ duration: 0.3, delay: i * 0.05 }}
                                                >
                                                    {word}
                                                </motion.span>
                                            ))}
                                        </h3>

                                        {/* Enhanced Image Container */}
                                        <div className="relative overflow-hidden rounded-xl group-hover/item:rounded-lg transition-all duration-500">
                                            <motion.div
                                                className="aspect-[3/2] bg-gradient-to-br"
                                                style={{
                                                    backgroundImage: `linear-gradient(135deg, ${theme.colors.neutral[100]}, ${theme.colors.neutral[50]})`
                                                }}
                                            >
                                                <motion.img
                                                    src={benefit.image}
                                                    alt="benefit"
                                                    className="w-full h-full object-cover transition-transform duration-500"
                                                    animate={{
                                                        scale: hoveredIndex === index ? 1.1 : 1
                                                    }}
                                                    onError={(e) => {
                                                        e.currentTarget.style.display = 'none';
                                                        e.currentTarget.parentElement.querySelector('.fallback-placeholder').style.display = 'flex';
                                                    }}
                                                />
                                            </motion.div>

                                            {/* Fallback placeholder */}
                                            <div
                                                className="fallback-placeholder absolute inset-0 hidden items-center justify-center"
                                                style={{ background: `linear-gradient(135deg, ${theme.primary}20, ${theme.primaryLight}10)` }}
                                            >
                                                <div className="text-center">
                                                    <motion.div
                                                        className="w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-2"
                                                        style={{ background: theme.gradients.primary }}
                                                        animate={{ rotate: [0, 360] }}
                                                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                                    >
                                                        <img src={benefit.icon} alt="icon" className="w-6 h-6 object-contain filter brightness-0 invert" />
                                                    </motion.div>
                                                    <p
                                                        className="text-sm font-semibold"
                                                        style={{ color: theme.colors.neutral[700] }}
                                                    >
                                                        Benefit #{benefit.id}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Hover overlay effect */}
                                            <motion.div
                                                className="absolute inset-0 pointer-events-none"
                                                style={{
                                                    background: `linear-gradient(45deg, transparent 48%, ${theme.primary}15 49%, ${theme.primary}15 51%, transparent 52%)`
                                                }}
                                                animate={{
                                                    opacity: hoveredIndex === index ? 1 : 0,
                                                    backgroundPosition: hoveredIndex === index ? ['0% 0%', '100% 100%'] : '0% 0%'
                                                }}
                                                transition={{ duration: 0.8, ease: "easeInOut" }}
                                            />
                                        </div>

                                        {/* Progress indicator */}
                                        <motion.div
                                            className="absolute bottom-0 left-0 h-1 rounded-b-2xl"
                                            style={{ backgroundColor: theme.primary }}
                                            initial={{ width: '0%' }}
                                            animate={{ width: hoveredIndex === index ? '100%' : '0%' }}
                                            transition={{ duration: 0.5 }}
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Enhanced Bottom Section */}
                        <motion.div
                            className="mt-12 pt-8 border-t flex flex-col lg:flex-row justify-between items-center gap-6"
                            style={{ borderColor: `${theme.primary}20` }}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.8 }}
                            viewport={{ once: true }}
                        >
                            {/* Stats */}
                            <div className="flex items-center gap-6">
                                <motion.div
                                    className="text-center"
                                    whileHover={{ scale: 1.05 }}
                                >
                                    <motion.div
                                        className="text-4xl lg:text-5xl font-bold mb-1"
                                        style={{ color: theme.primary }}
                                        animate={{
                                            scale: isInView ? [1, 1.1, 1] : 1
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: isInView ? Infinity : 0,
                                            ease: "easeInOut"
                                        }}
                                    >
                                        +{benefits.length - 3}
                                    </motion.div>
                                    <div>
                                        <div
                                            className="text-lg font-semibold"
                                            style={{ color: theme.colors.neutral[900] }}
                                        >
                                            More Benefits
                                        </div>
                                        <div
                                            className="text-sm"
                                            style={{ color: theme.colors.neutral[500] }}
                                        >
                                            Awaiting Discovery
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Separator */}
                                <div
                                    className="w-px h-16"
                                    style={{ backgroundColor: theme.colors.neutral[200] }}
                                />

                                <motion.div
                                    className="text-center"
                                    whileHover={{ scale: 1.05 }}
                                >
                                    <motion.div
                                        className="text-4xl lg:text-5xl font-bold mb-1"
                                        style={{ color: theme.accent }}
                                        animate={{
                                            scale: isInView ? [1, 1.1, 1] : 1
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: isInView ? Infinity : 0,
                                            ease: "easeInOut",
                                            delay: 0.5
                                        }}
                                    >
                                        100%
                                    </motion.div>
                                    <div>
                                        <div
                                            className="text-lg font-semibold"
                                            style={{ color: theme.colors.neutral[900] }}
                                        >
                                            Community Impact
                                        </div>
                                        <div
                                            className="text-sm"
                                            style={{ color: theme.colors.neutral[500] }}
                                        >
                                            Proven Results
                                        </div>
                                    </div>
                                </motion.div>
                            </div>

                            {/* CTA */}
                            <motion.div
                                className="flex items-center gap-4"
                                whileHover={{ x: 5 }}
                                transition={{ duration: 0.2 }}
                            >
                                <span
                                    className="text-lg font-semibold"
                                    style={{ color: theme.colors.neutral[700] }}
                                >
                                    Explore All Benefits
                                </span>
                                <motion.div
                                    className="w-12 h-12 rounded-full flex items-center justify-center"
                                    style={{ background: theme.gradients.primary }}
                                    whileHover={{ scale: 1.1, rotate: 15 }}
                                    whileTap={{ scale: 0.9 }}
                                    animate={{
                                        boxShadow: [
                                            theme.shadows.md,
                                            theme.shadows.lg,
                                            theme.shadows.md
                                        ]
                                    }}
                                    transition={{
                                        boxShadow: {
                                            duration: 2,
                                            repeat: Infinity,
                                            ease: "easeInOut"
                                        }
                                    }}
                                >
                                    <motion.div
                                        animate={{ x: [0, 3, 0] }}
                                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                                    >
                                        <FiArrowRight className="w-8 h-8 text-white" />
                                    </motion.div>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Enhanced Background Decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(4)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute rounded-full blur-3xl opacity-5"
                        style={{
                            background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
                            width: `${120 + i * 60}px`,
                            height: `${120 + i * 60}px`,
                            left: `${10 + i * 25}%`,
                            top: `${15 + i * 20}%`
                        }}
                        animate={{
                            y: [0, -30, 0],
                            x: [0, 20, 0],
                            scale: [1, 1.1, 1]
                        }}
                        transition={{
                            duration: 6 + i * 1.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i * 0.5
                        }}
                    />
                ))}
            </div>
        </motion.section>
    );
};

const BenefitsExactDesign = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isIntersecting, setIsIntersecting] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => setIsIntersecting(entry.isIntersecting),
            { threshold: 0.3 }
        );

        const element = document.getElementById('benefits-section');
        if (element) observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <section id="benefits-section" className="min-h-screen py-20 px-4 lg:px-8 relative overflow-hidden ">
            <div className="max-w-8xl mx-auto">
                {/* Architectural Header */}
                <div className="mb-32">
                    <div className="relative">
                        {/* Large Background Text */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <span className="text-[20vw] font-black leading-none opacity-[0.15] select-none" style={{ color: theme.primary }}>
                                BENEFITS
                            </span>
                        </div>

                        {/* Main Header */}
                        <div className="relative z-10 text-center">
                            <div className="inline-block">
                                <h2 className="text-5xl lg:text-8xl font-black leading-[0.9] tracking-[-0.03em] mb-8" style={{ color: theme.colors.neutral[900] }}>
                                    COMPLETE
                                    <span className="block" style={{ color: theme.primary }}>OVERVIEW</span>
                                </h2>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Revolutionary Layout System */}
                <div className="relative">
                    {/* Desktop: Modular Grid System */}
                    <div className="hidden lg:block">
                        <div className="grid grid-cols-16 grid-rows-12 gap-4 h-[1200px]">
                            {benefits.map((benefit, index) => {
                                const layouts = [
                                    { col: 'col-span-6', row: 'row-span-6', size: 'large' },
                                    { col: 'col-span-5', row: 'row-span-4', size: 'medium' },
                                    { col: 'col-span-5', row: 'row-span-4', size: 'medium' },
                                    { col: 'col-span-6', row: 'row-span-6', size: 'large' },
                                    { col: 'col-span-5', row: 'row-span-4', size: 'medium' },
                                    { col: 'col-span-5', row: 'row-span-4', size: 'medium' }
                                ];

                                const positions = [
                                    'col-start-1 row-start-1',
                                    'col-start-7 row-start-1',
                                    'col-start-12 row-start-1',
                                    'col-start-11 row-start-5',
                                    'col-start-1 row-start-7',
                                    'col-start-6 row-start-9'
                                ];

                                return (
                                    <div
                                        key={benefit.id}
                                        className={`${layouts[index].col} ${layouts[index].row} ${positions[index]} group relative`}
                                        onMouseEnter={() => setActiveIndex(index)}
                                        style={{
                                            transform: isIntersecting ? 'translateY(0) rotate(0deg)' : `translateY(${50 + index * 20}px) rotate(${index % 2 ? '2deg' : '-2deg'})`,
                                            transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1)`,
                                            transitionDelay: `${index * 100}ms`
                                        }}
                                    >
                                        <div className="relative h-full  rounded-[2rem] border border-gray-100 overflow-hidden group-hover:shadow-2xl transition-all duration-700 group-hover:scale-[1.02]">
                                            {/* Content Container */}
                                            <div className="relative h-full p-8 flex flex-col">
                                                {/* Header Area */}
                                               

                                                {/* Title */}
                                                <h3
                                                    className={`${layouts[index].size === 'large' ? 'text-3xl' : 'text-xl'} font-bold leading-tight mb-auto group-hover:tracking-wide transition-all duration-500`}
                                                    style={{ color: theme.colors.neutral[900] }}
                                                >
                                                    {benefit.title}
                                                </h3>

                                                {/* Image */}
                                                <div className="mt-6">
                                                    <div className="relative overflow-hidden rounded-2xl group-hover:rounded-xl transition-all duration-700">
                                                        <div className="aspect-[2/1]">
                                                            <img
                                                                src={benefit.image}
                                                                alt="benefit"
                                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                                            />
                                                        </div>

                                                        {/* Scan Line Effect */}
                                                        <div
                                                            className="absolute top-0 left-0 w-full h-0.5 opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-500"
                                                            style={{ backgroundColor: theme.primary }}
                                                        ></div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Hover Border */}
                                            <div
                                                className={`absolute inset-0 rounded-[2rem] border-2 border-transparent transition-all duration-500 ${activeIndex === index ? 'border-opacity-100' : 'border-opacity-0'
                                                    }`}
                                                style={{ borderColor: theme.primary }}
                                            ></div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Mobile: Stack Layout */}
                    <div className="block lg:hidden space-y-8">
                        {benefits.map((benefit, index) => (
                            <div
                                key={benefit.id}
                                className="group relative"
                                style={{
                                    transform: isIntersecting ? 'translateX(0)' : `translateX(${index % 2 ? '100px' : '-100px'})`,
                                    opacity: isIntersecting ? 1 : 0,
                                    transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                                    transitionDelay: `${index * 100}ms`
                                }}
                            >
                                <div className=" rounded-3xl border border-gray-100 overflow-hidden p-6 group-hover:shadow-xl transition-all duration-500">
                                    <div className="flex gap-6">
                                        {/* Left: Icon & Number */}
                                        {/* <div className="flex-shrink-0">
                                            <div className="relative">
                                                <div
                                                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                                                    style={{ backgroundColor: theme.colors.neutral[50] }}
                                                >
                                                    <img src={benefit.icon} alt="icon" className="w-7 h-7 object-contain" />
                                                </div>
                                                <div
                                                    className="text-3xl font-black opacity-30"
                                                    style={{ color: theme.primary }}
                                                >
                                                    {benefit.id.toString().padStart(2, '0')}
                                                </div>
                                            </div>
                                        </div> */}

                                        {/* Right: Content */}
                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-xl font-bold leading-tight mb-4" style={{ color: theme.colors.neutral[900] }}>
                                                {benefit.title}
                                            </h3>

                                            <div className="relative overflow-hidden rounded-2xl">
                                                <div className="aspect-[2/1]">
                                                    <img src={benefit.image} alt="benefit" className="w-full h-full object-cover" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BenefitsExactDesign;