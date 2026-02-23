import React from 'react';
import { motion } from 'framer-motion';
import { theme } from '@/utils/theme';

const CommonMistakesSalah: React.FC = () => {
    const mistakes = [
        {
            icon: "📖",
            text: "Reciting without understanding"
        },
        {
            icon: "🤖",
            text: "Performing Salah mechanically, without emotion"
        },
        {
            icon: "💭",
            text: "Getting distracted and losing focus"
        },
        {
            icon: "👶",
            text: "Kids and Youth seeing Salah as duty, not dialogue"
        }
    ];

    // Responsive background attachment: fixed on desktop, scroll on mobile/tablet
    const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;

    return (
        <section 
            className="py-20 px-6 lg:px-8 relative overflow-hidden"
            style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.92), rgba(255,255,255,0.97)), url('/images/why/mistake.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                backgroundAttachment: isDesktop ? 'fixed' : 'scroll'
            }}
        >
            {/* Background decorative elements with theme colors */}
            <div className="absolute inset-0 opacity-10">
                <div 
                    className="absolute top-20 left-10 w-32 h-32 rounded-full blur-3xl"
                    style={{ backgroundColor: theme.accent }}
                ></div>
                <div 
                    className="absolute bottom-20 right-10 w-40 h-40 rounded-full blur-3xl"
                    style={{ backgroundColor: theme.primary }}
                ></div>
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 
                        className="text-4xl lg:text-5xl font-bold mb-4 leading-tight"
                        style={{ color: theme.colors.neutral[900] }}
                    >
                        Common Mistakes in{' '}
                        <span 
                            className="text-transparent bg-clip-text"
                            style={{ backgroundImage: `linear-gradient(to right, ${theme.accent}, ${theme.primary}, ${theme.primaryLight})` }}
                        >
                            Salah
                        </span>
                    </h2>
                    <div 
                        className="w-24 h-1 mx-auto rounded-full"
                        style={{ background: `linear-gradient(to right, ${theme.accent}, ${theme.primary})` }}
                    ></div>
                </motion.div>

                <div 
                    className="rounded-3xl overflow-hidden"
                    style={{ 
                        backgroundColor: theme.colors.neutral[0],
                        boxShadow: theme.shadows['2xl'],
                        border: `1px solid ${theme.colors.neutral[100]}`
                    }}
                >
                    <div 
                        className="p-8 md:p-12"
                        style={{ background: theme.gradients.light.accent }}
                    >
                        <div className="space-y-8 mb-10">
                            {mistakes.map((mistake, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.6, delay: index * 0.2 }}
                                    viewport={{ once: true }}
                                    className="flex gap-4 items-start group"
                                >
                                    <div 
                                        className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-300"
                                        style={{ 
                                            backgroundColor: theme.colors.neutral[0],
                                            boxShadow: theme.shadows.lg
                                        }}
                                    >
                                        {mistake.icon}
                                    </div>
                                    <div 
                                        className="text-lg leading-relaxed pt-2"
                                        style={{ color: theme.colors.neutral[700] }}
                                    >
                                        {mistake.text}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            viewport={{ once: true }}
                            className="p-8"
                            style={{ 
                                backgroundColor: theme.colors.neutral[0],
                                borderRadius: theme.radius['2xl'],
                                boxShadow: theme.shadows.lg,
                                border: `1px solid ${theme.accent}33`
                            }}
                        >
                            <div className="text-center">
                                <div 
                                    className="text-xl md:text-2xl font-semibold mb-4 leading-relaxed"
                                    style={{ color: theme.colors.neutral[800] }}
                                >
                                    <span 
                                        className="font-bold text-transparent bg-clip-text"
                                        style={{ backgroundImage: `linear-gradient(to right, ${theme.accent}, ${theme.primary})` }}
                                    >
                                        UnderstandSalah
                                    </span>{' '}
                                    helps in avoiding these mistakes
                                    <br className="hidden sm:block" />
                                    <span className="hidden sm:inline"> — </span>
                                    by displaying meanings, reminders, notifications and making Salah engaging.
                                </div>

                                <div 
                                    className="inline-flex items-center gap-3 px-6 py-3 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105"
                                    style={{ 
                                        background: `linear-gradient(to right, ${theme.accent}, ${theme.primary})`,
                                        color: theme.colors.neutral[0],
                                        boxShadow: theme.shadows.lg
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.boxShadow = theme.shadows.xl;
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.boxShadow = theme.shadows.lg;
                                    }}
                                >
                                    <span>✅</span>
                                    <span>Transform your prayer experience</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Call to action hint */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mt-8"
                >

                </motion.div>
            </div>
        </section>
    );
};

export default CommonMistakesSalah;