import React from 'react';
import { motion } from 'framer-motion';

const WhyKidsYouth: React.FC = () => {
    const points = [
        {
            icon: "👥",
            text: "When the Prophet ﷺ started his mission, the average age of the Sahaba was just 17. They were nurtured, taught, and inspired through the Quran and Sunnah— and they changed the world."
        },
        {
            icon: "📱",
            text: "Today's youth are full of potential, yet surrounded by distractions. Netflix, gaming, and endless scrolling dominate their attention. It's time to give them something both engaging and meaningful — on the very screens they already use."
        },
        {
            icon: "🎯",
            text: "UnderstandSalah offers a powerful solution that attracts, engages, and educates youth through the tools they already love and interact with daily."
        }
    ];

    return (
        <section className="py-20 px-6 lg:px-8 relative overflow-hidden  ">
            {/* Background decorative elements */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-20 left-10 w-32 h-32 bg-cyan-400 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-40 h-40 bg-emerald-400 rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                        Why{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-emerald-600 to-teal-600">
                            Kids & Youth
                        </span>{' '}
                        Must Be Addressed
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-emerald-500 mx-auto rounded-full"></div>
                </motion.div>

                <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
                    <div className="bg-gradient-to-br from-cyan-50 via-emerald-50 to-teal-50 p-8 md:p-12">
                        <div className="space-y-8 mb-10">
                            {points.map((point, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.6, delay: index * 0.2 }}
                                    viewport={{ once: true }}
                                    className="flex gap-4 items-start group"
                                >
                                    <div className="flex-shrink-0 w-12 h-12 bg-white rounded-full flex items-center justify-center text-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                                        {point.icon}
                                    </div>
                                    <div className="text-lg text-gray-700 leading-relaxed pt-2">
                                        {point.text.includes("17") ? (
                                            <>
                                                When the Prophet ﷺ started his mission, the average age of the Sahaba was just{' '}
                                                <span className="font-bold text-emerald-600">17</span>. They were nurtured, taught, and inspired through the Quran and Sunnah— and they changed the world.
                                            </>
                                        ) : point.text.includes("UnderstandSalah") ? (
                                            <>
                                                <span className="font-semibold text-cyan-700">UnderstandSalah</span> offers a powerful solution that attracts, engages, and educates youth through the tools they already love and interact with daily.
                                            </>
                                        ) : (
                                            point.text
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-2xl p-8 shadow-lg border border-cyan-100"
                        >
                            <div className="text-center">
                                <div className="text-xl md:text-2xl text-gray-800 font-semibold mb-4 leading-relaxed">
                                    Transform digital distractions into{' '}
                                    <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-emerald-600">
                                        spiritual connections
                                    </span>
                                    <br className="hidden sm:block" />
                                    <span className="hidden sm:inline"> — </span>
                                    engaging young hearts through the screens they already love.
                                </div>

                                <div className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-emerald-600 text-white px-6 py-3 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                                    <span>🚀</span>
                                    <span>Meet them where they are — on their devices</span>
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

export default WhyKidsYouth;