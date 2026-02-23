import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { theme } from '../utils/theme';
import {
  FiHeart,
  FiUsers,
  FiBookOpen,
  FiArrowRight,
  FiPlay,
  FiStar,
  FiZap,
  FiTarget,
  FiEye,
  FiTrendingUp
} from 'react-icons/fi';
import {
  HiOutlineLightBulb,
  HiOutlineSparkles,
  HiOutlineGlobeAlt,
  HiOutlineAcademicCap
} from 'react-icons/hi';

// Floating Card Component
const FloatingCard = ({ children, delay = 0, direction = 'up', className = '' }) => {
  const directions = {
    up: { y: 50, x: 0 },
    left: { y: 0, x: -50 },
    right: { y: 0, x: 50 },
    diagonal: { y: 30, x: -30 }
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.25, 0, 1] }}
      viewport={{ once: true }}
      className={`backdrop-blur-xl ${className}`}
      style={{
        background: 'rgba(255, 255, 255, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.1)'
      }}
    >
      {children}
    </motion.div>
  );
};

// Organic Blob Background
const OrganicBlob = ({ color, size, position, opacity = 0.1 }) => (
  <div
    className={`absolute ${position} blur-3xl animate-pulse`}
    style={{
      width: size,
      height: size,
      background: `radial-gradient(circle, ${color}${Math.round(opacity * 255).toString(16)} 0%, transparent 70%)`,
      borderRadius: '40% 60% 70% 30%',
      animation: 'float 20s ease-in-out infinite'
    }}
  />
);

// WhyUnderstandSalah Component - Asymmetrical Layout
const WhyUnderstandSalah = () => {
  const benefits = [
    {
      icon: "💭",
      text: "Every day, millions of Muslims whisper \"Aameen\" — yet walk away without understanding the very verses they prayed."
    },
    {
      icon: "💬",
      text: "Salah is more than ritual — it's a divine conversation. Since it's repeated 5 times daily, it's a wonderful platform to learn the Quran — the words of Allah."
    },
    {
      icon: "📿",
      text: "Prophet Muhammad ﷺ said: \"A person finishes their prayer, and only a tenth, a ninth, an eighth… or a half of it is written for them — depending on how much they focused and understood.\""
    }
  ];

  return (
    <section
      className="py-32 px-6 lg:px-8 relative overflow-hidden min-h-screen flex items-center"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(236,253,245,0.95) 0%, rgba(209,250,229,0.85) 50%, rgba(167,243,208,0.95) 100%), url('/images/why/why_understand_salah.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        minHeight: '100vh',
        width: '100%',
      }}
    >
      {/* Enhanced Background Overlay */}
      <div className="absolute inset-0">
        <OrganicBlob color={theme.primary} size="600px" position="top-10 -left-32" opacity={0.08} />
        <OrganicBlob color={theme.accent} size="400px" position="bottom-20 -right-20" opacity={0.06} />
        <OrganicBlob color={theme.primaryLight} size="300px" position="top-1/2 right-1/4" opacity={0.05} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-20 items-center">
        {/* Left Side - Title */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.25, 0, 1] }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="space-y-6">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              viewport={{ once: true }}
              className="h-2 w-32 rounded-full origin-left"
              style={{ background: `linear-gradient(90deg, ${theme.primary}, ${theme.accent})` }}
            />

            <h2 className="text-6xl lg:text-7xl font-black leading-tight">
              <span className="text-gray-900">Why should we </span>
              <span
                className="text-transparent bg-clip-text block mt-2"
                style={{
                  backgroundColor: `${theme.primary}`,
                  textShadow: '0 0 40px rgba(10, 124, 106, 0.3)'
                }}
              >
                Understand Salah
              </span>
              <span className="text-gray-900">?</span>
            </h2>
          </div>

          {/* Floating CTA */}
          <FloatingCard delay={0.8} className="p-8 rounded-3xl max-w-md">
            <div className="flex items-center gap-4">

              <div>
                <p className="font-bold text-gray-900 text-lg">UnderstandSalah</p>
                <p className="text-gray-600">Every rak'ah filled with meaning</p>
              </div>
            </div>
          </FloatingCard>
        </motion.div>

        {/* Right Side - Benefits in Floating Cards */}
        <div className="space-y-8">
          {benefits.map((benefit, index) => (
            <FloatingCard
              key={index}
              delay={index * 0.2}
              direction={index % 2 === 0 ? 'right' : 'left'}
              className={`p-8 rounded-3xl transform ${index % 2 === 0 ? 'ml-8' : 'mr-8'}`}
            >
              <div className="flex gap-6 items-start">
                <div
                  className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center text-2xl"
                  style={{
                    background: `linear-gradient(135deg, ${theme.primary}22, ${theme.accent}22)`,
                    border: `2px solid ${theme.primary}44`
                  }}
                >
                  {benefit.icon}
                </div>
                <div className="space-y-2">
                  <p className="text-lg leading-relaxed text-gray-800 font-medium">
                    {benefit.text}
                  </p>
                  {index === 2 && (
                    <p className="text-sm text-gray-500 italic">
                      — Ahmad, Abu Dawood (Sahih by Albani)
                    </p>
                  )}
                </div>
              </div>
            </FloatingCard>
          ))}

          {/* Highlight Card */}
          <FloatingCard
            delay={0.8}
            direction="up"
            className="p-10 rounded-3xl border-2"
            style={{
              borderColor: theme.primary,
              background: `linear-gradient(135deg, ${theme.primary}11, ${theme.accent}08)`
            }}
          >
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900 mb-4">
                Move closer to that{' '}
                <span
                  className="text-transparent bg-clip-text"
                  style={{
                    backgroundColor: `${theme.primary}`
                  }}
                >
                  100% reward
                </span>
              </p>
              <p className="text-gray-600 leading-relaxed">
                Understanding every verse, feeling every moment, living every lesson.
              </p>
            </div>
          </FloatingCard>
        </div>
      </div>
    </section>
  );
};

// WhyKidsYouth Component - Diagonal Layout
const WhyKidsYouth = () => {
  const points = [
    {
      icon: "👥",
      highlight: "17",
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
    <section
      className="py-32 px-6 lg:px-8 relative overflow-hidden min-h-screen"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(236,253,245,0.95) 0%, rgba(209,250,229,0.85) 50%, rgba(167,243,208,0.95) 100%), url('/images/why/why_kids_youth.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        minHeight: '100vh',
        width: '100%',
      }}
    >
      {/* Enhanced Background Overlay */}
      <div className="absolute inset-0">
        <OrganicBlob color={theme.accent} size="500px" position="-top-20 -right-32" opacity={0.08} />
        <OrganicBlob color={theme.primary} size="400px" position="bottom-10 -left-20" opacity={0.06} />
        <div
          className="absolute top-1/3 left-1/2 w-96 h-96 opacity-3"
          style={{
            background: `conic-gradient(from 0deg, ${theme.primary}, ${theme.accent}, ${theme.primary})`,
            borderRadius: '30% 70% 20% 80%',
            filter: 'blur(40px)',
            transform: 'translate(-50%, -50%)'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Centered Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-6xl lg:text-7xl font-black mb-8">
            <span className="text-gray-900">Why </span>
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundColor: `${theme.primary}`
              }}
            >
              Kids & Youth
            </span>
            <br />
            <span className="text-gray-900 text-5xl lg:text-6xl">Must Be Addressed</span>
          </h2>
        </motion.div>

        {/* Diagonal Grid Layout */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {points.map((point, index) => (
            <FloatingCard
              key={index}
              delay={index * 0.3}
              direction={index % 2 === 0 ? 'up' : 'diagonal'}
              className={`p-8 rounded-3xl transform ${index === 0 ? 'lg:-rotate-2 lg:scale-105' :
                index === 1 ? 'lg:rotate-1 lg:-translate-y-8' :
                  'lg:-rotate-1 lg:translate-y-4'
                }`}
            >
              <div className="space-y-6">
                {/* <div
                                    className="w-20 h-20 rounded-3xl flex items-center justify-center text-3xl mx-auto"
                                    style={{
                                        background: index === 0 ?
                                            `linear-gradient(135deg, ${theme.accent}, ${theme.accentLight})` :
                                            index === 1 ?
                                                `linear-gradient(135deg, ${theme.primary}, ${theme.primaryLight})` :
                                                `linear-gradient(135deg, ${theme.accent}, ${theme.primary})`,
                                        boxShadow: index === 0 ? theme.shadows.glowAccent : theme.shadows.glow
                                    }}
                                >
                                    {point.icon}
                                </div> */}

                <div className="text-center space-y-4">
                  <p className="text-lg leading-relaxed text-gray-800">
                    {point.text.includes("17") ? (
                      <>
                        When the Prophet ﷺ started his mission, the average age of the Sahaba was just{' '}
                        <span
                          className="text-4xl font-black text-transparent bg-clip-text"
                          style={{
                            backgroundImage: `linear-gradient(135deg, ${theme.accent}, ${theme.accentDark})`
                          }}
                        >
                          17
                        </span>. They were nurtured, taught, and inspired through the Quran and Sunnah— and they changed the world.
                      </>
                    ) : point.text.includes("UnderstandSalah") ? (
                      <>
                        <span
                          className="font-bold text-transparent bg-clip-text"
                          style={{
                            backgroundImage: `linear-gradient(135deg, ${theme.primary}, ${theme.primaryLight})`
                          }}
                        >
                          UnderstandSalah
                        </span> offers a powerful solution that attracts, engages, and educates youth through the tools they already love and interact with daily.
                      </>
                    ) : (
                      point.text
                    )}
                  </p>
                </div>
              </div>
            </FloatingCard>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <FloatingCard className="p-12 rounded-3xl max-w-4xl mx-auto">
            <div className="space-y-8">
              <h3 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Transform digital distractions into{' '}
                <span
                  className="text-transparent bg-clip-text"
                  style={{
                    backgroundColor: `${theme.primary}`
                  }}
                >
                  spiritual connections
                </span>
              </h3>


            </div>
          </FloatingCard>
        </motion.div>
      </div>
    </section>
  );
};

// CommonMistakesSalah Component - Masonry Layout
const CommonMistakesSalah = () => {
  const mistakes = [
    { icon: "📖", text: "Reciting without understanding", size: "large" },
    { icon: "🤖", text: "Performing Salah mechanically, without emotion", size: "medium" },
    { icon: "💭", text: "Getting distracted and losing focus", size: "medium" },
    { icon: "👶", text: "Kids and Youth seeing Salah as duty, not dialogue", size: "large" }
  ];

  return (
    <section
      className="py-32 px-6 lg:px-8 relative overflow-hidden min-h-screen"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(236,253,245,0.95) 0%, rgba(209,250,229,0.85) 50%, rgba(167,243,208,0.95) 100%), url('/images/why/mistake.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        minHeight: '100vh',
        width: '100%',
      }}
    >
      {/* Enhanced Background Overlay */}
      <div className="absolute inset-0">
        <OrganicBlob color={theme.primary} size="600px" position="top-20 right-10" opacity={0.06} />
        <OrganicBlob color={theme.accent} size="400px" position="bottom-32 left-10" opacity={0.05} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div
            className="w-96 h-96 opacity-3"
            style={{
              background: `linear-gradient(45deg, transparent 30%, ${theme.primary}22 50%, transparent 70%)`,
              borderRadius: '50%',
              filter: 'blur(60px)'
            }}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-6xl lg:text-7xl font-black mb-8">
            <span className="text-gray-900">Common Mistakes in </span>
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundColor: `${theme.primary}`
              }}
            >
              Salah
            </span>
          </h2>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid lg:grid-cols-4 gap-6 lg:gap-8 mb-16">
          {mistakes.map((mistake, index) => (
            <FloatingCard
              key={index}
              delay={index * 0.2}
              direction={index % 3 === 0 ? 'up' : index % 3 === 1 ? 'left' : 'right'}
              className={`p-8 rounded-3xl ${mistake.size === 'large' ? 'lg:col-span-2 lg:row-span-2' : 'lg:col-span-1'
                } ${index === 0 ? 'lg:rotate-1' : index === 1 ? 'lg:-rotate-2' : index === 2 ? 'lg:rotate-1' : 'lg:-rotate-1'}`}
            >
              <div className="space-y-6 h-full flex flex-col justify-center">
                {/* <div
                                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mx-auto"
                                    style={{
                                        background: `linear-gradient(135deg, ${theme.primary}22, ${theme.accent}22)`,
                                        border: `2px solid ${index % 2 === 0 ? theme.primary : theme.accent}44`
                                    }}
                                >
                                    {mistake.icon}
                                </div> */}
                <p className={`text-center leading-relaxed text-gray-800 font-medium ${mistake.size === 'large' ? 'text-3xl' : 'text-2xl'
                  }`}>
                  {mistake.text}
                </p>
              </div>
            </FloatingCard>
          ))}
        </div>

        {/* Solution Section */}
        <FloatingCard
          delay={0.8}
          className="p-16 rounded-3xl text-center"
          style={{
            background: `linear-gradient(135deg, ${theme.primary}11, ${theme.accent}08)`
          }}
        >
          <div className="space-y-8">


            <h3 className="text-3xl lg:text-5xl font-bold">
              <span
                className="text-transparent bg-clip-text"
                style={{
                  backgroundColor: `${theme.primary}`
                }}
              >
                UnderstandSalah
              </span>
              <span className="text-gray-900"> helps avoid these mistakes</span>
            </h3>

            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              By displaying meanings, sending reminders, providing notifications, and making Salah truly engaging and meaningful.
            </p>
          </div>
        </FloatingCard>
      </div>
    </section>
  );
};

// Main WhyPage Component
export default function WhyPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Global Background */}
      <div
        className="fixed inset-0 -z-10"
        style={{
          background: theme.gradients.light.primary
        }}
      />
      <div id="why-understand">

        <WhyUnderstandSalah />
      </div>



      <div id='youth-focus'>
        <WhyKidsYouth />

      </div>

      <div id="common-mistakes">
        <CommonMistakesSalah />

      </div>
    </div>
  );
}


// Modern Card Component
const ModernCard = ({ children, index, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: index * 0.1 }}
    viewport={{ once: true }}
    whileHover={{ y: -8, transition: { duration: 0.3 } }}
    className={`group relative ${className}`}
  >
    {children}
  </motion.div>
);

export const WhyPreviewSection = ({ onNavigate }) => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: HiOutlineLightBulb,
      title: "Understanding Salah",
      subtitle: "A Real Connection",
      description:
        "Prayer isn’t meant to be just a routine. It’s a chance to pause, reflect, and speak directly to Allah with meaning and heart.",
      metric: "5x Daily Connection",

      id:'why-understand'
    },
    {
      icon: FiUsers,
      title: "Youth Focus",
      subtitle: "Empowering the Next Generation",
      description:
        "The companions of the Prophet were young when they changed the world. Today’s youth deserve that same chance for real, engaging spiritual growth.",
      metric: "Gen Z Friendly",

      
      id:'youth-focus'
    },
    {
      icon: FiTarget,
      title: "Avoiding Mistakes",
      subtitle: "Praying with Focus",
      description:
        "It’s easy to get distracted or pray mechanically. With focus and presence, every Salah can feel meaningful and complete.",
      metric: "Stay 100% Present",

      
      id:'common-mistakes'
    },
  ];






  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"

      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header Section */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/70 backdrop-blur-sm border"
              style={{ borderColor: `${theme.primary}22` }}
            >
              <HiOutlineSparkles
                className="text-xl animate-pulse"
                style={{ color: theme.primary }}
              />
              <span
                className="font-semibold"
                style={{ color: theme.primary }}
              >
                Why It Matters
              </span>
            </motion.div>

            {/* Main Title */}
            <div className="space-y-4">
              <motion.h1
                className="text-4xl lg:text-7xl font-black leading-tight"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <span style={{ color: theme.colors.neutral[800] }}>Why </span>
                <span
                  className="text-transparent bg-clip-text"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${theme.primary})`
                  }}
                >
                  UnderstandSalah
                </span>
                <span style={{ color: theme.colors.neutral[800] }}>?</span>
              </motion.h1>

              <motion.p
                className="text-xl max-w-2xl mx-auto"
                style={{ color: theme.colors.neutral[600] }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
              >
                Discover the transformation from routine prayers to meaningful spiritual connection
              </motion.p>
            </div>
          </motion.div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <ModernCard key={index} index={index}>
              <div
                className="relative p-8 rounded-3xl h-full backdrop-blur-xl border overflow-hidden group cursor-pointer"
                style={{
                  background: `${theme.colors.glass.medium}`,
                  borderColor: `${theme.primary}22`
                }}
                onClick={() => onNavigate(feature.id)}
              >
                {/* Background Pattern */}
                <div
                  className="absolute inset-0 opacity-5"
                  style={{
                    backgroundImage: `radial-gradient(circle at 30% 30%, ${theme.primary} 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}
                />

                {/* Content */}
                <div className="relative z-10 space-y-6 h-full flex flex-col">
                  {/* Icon & Metric */}
                  <div className="flex items-center justify-between">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300"
                      style={{ background: theme.primary }}
                    >
                      <feature.icon className="text-2xl" />
                    </div>
                    <span
                      className="text-sm px-3 py-1 rounded-full font-semibold text-white"
                      style={{ background: theme.accentDark }}
                    >
                      {feature.metric}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div className="space-y-2">
                    <h3
                      className="text-2xl font-bold"
                      style={{ color: theme.colors.neutral[800] }}
                    >
                      {feature.title}
                    </h3>
                    <p
                      className="text-lg font-semibold"
                      style={{ color: theme.primary }}
                    >
                      {feature.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p
                    className="flex-grow leading-relaxed"
                    style={{ color: theme.colors.neutral[600] }}
                  >
                    {feature.description}
                  </p>

                  {/* Arrow */}
                  <div className="flex justify-end">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white group-hover:translate-x-1 transition-transform duration-300"
                      style={{ background: theme.gradients.primary }}
                    >
                      <FiArrowRight className="text-lg" />
                    </div>
                  </div>
                </div>

                {/* Hover Effect */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"
                  style={{
                    background: `linear-gradient(135deg, ${theme.primary}08, ${theme.accent}06)`
                  }}
                />
              </div>
            </ModernCard>
          ))}
        </div>
      </div>
    </section>
  );
};

