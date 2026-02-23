import React from 'react';

// Exact layout and style based on provided image
const benefits = [
    {
        title: 'Makes Salah Spiritually Engaging',
        icon: '/images/azkar.png',
    },
    {
        title: 'Revives the Legacy of Masaajid as Centers of Learning',
        icon: '/images/Picture1.png',
    },
    {
        title: 'Transforms Masjid & School Displays',
        icon: '/images/namaz.png',
    },
    {
        title: 'Engages Youth with Faith-Driven Technology',
        icon: '/images/namaz2.png',
    },
    {
        title: 'Encourages Deeper Focus & Rewards in Salah',
        icon: '/images/banner.png',
    },
    {
        title: 'Customizable as per your need',
        icon: '/images/logo.png',
    },
];

const circleColors = [
    'bg-emerald-500',
    'bg-teal-500',
    'bg-cyan-500',
    'bg-emerald-500',
    'bg-teal-500',
    'bg-cyan-500',
];

const BenefitsAtAGlanceExact: React.FC = () => {
    return (
        <section className="w-full flex flex-col items-center py-12 px-2 md:px-0">
            <div className="relative w-full max-w-3xl flex flex-col items-center">
                {/* Central Circle */}
                <div className="relative flex items-center justify-center mb-8">
                    <div className="rounded-full bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-400 shadow-lg w-56 h-56 flex items-center justify-center border-8 border-white">
                        <span className="text-white text-2xl font-bold text-center px-6">Benefits at a glance</span>
                    </div>
                    {/* Dotted Circle */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <svg width="260" height="260" viewBox="0 0 260 260" className="absolute">
                            <circle cx="130" cy="130" r="120" stroke="#10B981" strokeDasharray="6 10" strokeWidth="2" fill="none" />
                        </svg>
                    </div>
                    {/* Numbered Circles */}
                    {benefits.map((b, i) => {
                        // Position circles around the central circle
                        const angle = (i * 60 - 90) * (Math.PI / 180);
                        const radius = 130;
                        const x = Math.cos(angle) * radius;
                        const y = Math.sin(angle) * radius;
                        return (
                            <div
                                key={i}
                                className={`absolute flex flex-col items-center`}
                                style={{
                                    left: `calc(50% + ${x}px - 24px)`,
                                    top: `calc(50% + ${y}px - 24px)`,
                                    width: 48,
                                    height: 48,
                                }}
                            >
                                <div className={`rounded-full ${circleColors[i]} w-12 h-12 flex items-center justify-center text-white font-bold shadow-lg border-4 border-white`}>{i + 1}</div>
                                <div className="w-10 h-10 mt-2 flex items-center justify-center">
                                    <img src={b.icon} alt={b.title} className="w-8 h-8 object-contain" />
                                </div>
                            </div>
                        );
                    })}
                </div>
                {/* Benefits List */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mt-4">
                    {/* Left Side */}
                    <div className="flex flex-col gap-8">
                        {benefits.slice(0, 3).map((benefit, idx) => (
                            <div key={benefit.title} className="flex items-center gap-4 bg-white rounded-xl shadow-md p-4 border-l-4 border-emerald-400">
                                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center">
                                    <img src={benefit.icon} alt={benefit.title} className="w-8 h-8 object-contain" />
                                </div>
                                <span className="text-emerald-700 font-semibold text-lg">{benefit.title}</span>
                            </div>
                        ))}
                    </div>
                    {/* Right Side */}
                    <div className="flex flex-col gap-8">
                        {benefits.slice(3).map((benefit, idx) => (
                            <div key={benefit.title} className="flex items-center gap-4 bg-white rounded-xl shadow-md p-4 border-r-4 border-cyan-400 justify-end">
                                <span className="text-cyan-700 font-semibold text-lg text-right">{benefit.title}</span>
                                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center">
                                    <img src={benefit.icon} alt={benefit.title} className="w-8 h-8 object-contain" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BenefitsAtAGlanceExact;
