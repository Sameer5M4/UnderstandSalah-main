import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

// Modern 2025 Design System
export const theme = {
  // Primary brand colors - modern, sophisticated palette
  primary: '#0a7c6a', // Deep teal
  primaryLight: '#0d9488', // Teal-600
  primaryDark: '#064e3b', // Teal-900

  // Modern accent colors
  accent: '#f59e0b', // Warm amber
  accentLight: '#fbbf24', // Amber-400
  accentDark: '#d97706', // Amber-600

  // 2025 Color Palette
  colors: {
    neutral: {
      0: '#ffffff',
      50: '#fafafa',
      100: '#f5f5f5',
      200: '#e5e5e5',
      300: '#d4d4d4',
      400: '#a3a3a3',
      500: '#737373',
      600: '#525252',
      700: '#404040',
      800: '#262626',
      900: '#171717',
      950: '#0a0a0a'
    },
    glass: {
      light: 'rgba(255, 255, 255, 0.1)',
      medium: 'rgba(255, 255, 255, 0.2)',
      dark: 'rgba(0, 0, 0, 0.1)'
    }
  },

  // Modern Shadow System
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    glow: '0 0 20px rgba(13, 148, 136, 0.3)',
    glowLarge: '0 0 40px rgba(13, 148, 136, 0.2)'
  },

  // Glass Morphism Effects
  glass: {
    light: {
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(16px)',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    },
    dark: {
      background: 'rgba(0, 0, 0, 0.1)',
      backdropFilter: 'blur(16px)',
      border: '1px solid rgba(255, 255, 255, 0.1)'
    }
  },

  // Modern Gradients
  gradients: {
    primary: 'linear-gradient(135deg, #0a7c6a 0%, #064e3b 100%)',
    accent: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    glass: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
    hero: 'linear-gradient(135deg, #fafafa 0%, #f0fdfa 50%, #ecfdf5 100%)'
  }
};

// Features data
export const features = [
  {
    id: 1,
    title: "Smart Azaan Timings Display",
    description: "Much more than a digital clock — displays spiritual and educational content throughout the day.",
    icon: "🕌",
    color: "#1e3a8a",
    benefits: ["Accurate prayer times", "Educational content", "Spiritual reminders"],
    image: "/images/features/timing.jpg"
  },
  {
    id: 2,
    title: "Salah Meaning",
    description: "After each Salah, the meaning of verses recited by the Imam is shown in local language.",
    icon: "📖",
    color: "#0d9488",
    benefits: ["Real-time translations", "AI verse detection", "Local language support"],
    image: "/images/features/salah.jpg"
  },
  {
    id: 3,
    title: "Azkaar & Duas Screen",
    description: "Displays Tasbeeh, Istighfar, and Sunnah Duas automatically after prayer completion.",
    icon: "🤲",
    color: "#16a34a",
    benefits: ["Automated display", "Authentic duas", "Post-prayer guidance"],
    image: "/images/features/azkar.jpg"
  },
  {
    id: 4,
    title: "Quran Centric AI Powered LMS",
    description: "Engages kids and youth with gamified Quran learning supported by AI-powered LMS.",
    icon: "🧠",
    color: "#3b82f6",
    benefits: ["Gamified learning", "AI-assisted progress", "Youth engagement"],
    image: "/images/features/lms.jpg"
  },
  {
    id: 5,
    title: "Hadith & Verse of the Day",
    description: "Daily reminder that nurtures reflection and action with authentic Islamic content.",
    icon: "✨",
    color: "#f59e0b",
    benefits: ["Daily inspiration", "Authentic sources", "Spiritual growth"],
    image: "/images/features/hadith.jpg"
  },
  {
    id: 6,
    title: "Announcements & Events",
    description: "Juma schedules, programs, Nikah info — all visible without mic interruption.",
    icon: "📢",
    color: "#dc2626",
    benefits: ["Silent announcements", "Event management", "Community updates"],
    image: "/images/features/announcements.jpg"
  },
  {
    id: 7,
    title: "Donation Transparency",
    description: "Live fund updates and balance reports with full transparency for community trust.",
    icon: "💰",
    color: "#7c3aed",
    benefits: ["Transparent reporting", "Live updates", "Builds community trust"],
    image: "/images/features/donation.jpg"
  },
  {
    id: 8,
    title: "Gamification & Qlingo App Integration",
    description: "Seamlessly connects with Qlingo app to gamify learning and boost engagement.",
    icon: "🎮",
    color: "#f97316",
    benefits: ["Fun learning", "Cross-platform sync", "Youth engagement"],
    image: "/images/features/qlingo.jpg"
  },
  {
    id: 9,
    title: "Multilingual Support",
    description: "Supports multiple languages for wider community access and inclusivity.",
    icon: "🌍",
    color: "#10b981",
    benefits: ["Inclusive access", "Local translations", "Global reach"],
    image: "/images/features/multilingual.jpg"
  }
];

// Enhanced Feature Card Component with Creative Design
function FeatureCard({ feature, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.2 });

  // Dynamic accent color based on index
  const getAccentColor = (index) => {
    const colors = [theme.primary, theme.primaryLight, theme.accent, theme.accentLight];
    return colors[index % colors.length];
  };

  const accentColor = getAccentColor(index);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60, rotateX: -15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        type: "spring",
        stiffness: 100
      }}
      className="group h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="relative rounded-3xl overflow-hidden shadow-lg transition-all duration-500 h-full flex flex-col"
        style={{
          background: theme.gradients.hero,
          boxShadow: isHovered ? theme.shadows['2xl'] : theme.shadows.lg
        }}
        whileHover={{
          y: -8,
          scale: 1.02
        }}
      >
        {/* Animated Background Gradient */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `linear-gradient(135deg, ${accentColor}05 0%, ${theme.primary}05 100%)`
          }}
        />

        {/* Feature Image with 4:3 Ratio */}
        <div className="relative overflow-hidden aspect-[3/2]">
          <motion.div
            animate={isHovered ? { scale: 1.1 } : { scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full h-full"
          >
            <img
              src={feature.image}
              alt={feature.title}
              className="w-full h-full object-cover"
              onLoad={() => setImageLoaded(true)}
              onError={(e) => {
                e.currentTarget.src = `https://via.placeholder.com/400x300/${theme.primary.slice(1)}/white?text=${encodeURIComponent(feature.title)}`;
              }}
            />
          </motion.div>

        </div>

        {/* Content Section */}
        <div className="p-6 flex-1 flex flex-col">
          {/* Title */}
          <motion.h3
            className="text-xl font-bold mb-3 leading-tight"
            style={{ color: theme.colors.neutral[900] }}
            animate={{
              color: isHovered ? theme.primary : theme.colors.neutral[900]
            }}
            transition={{ duration: 0.3 }}
          >
            {feature.title}
          </motion.h3>

          {/* Description */}
          <motion.p
            className="mb-6 leading-relaxed flex-1"
            style={{ color: theme.colors.neutral[600] }}
            animate={{
              color: isHovered ? theme.colors.neutral[700] : theme.colors.neutral[600]
            }}
          >
            {feature.description}
          </motion.p>

          {/* Benefits */}
          <div className="space-y-3 mb-6">
            {feature.benefits.map((benefit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: (index * 0.1) + (idx * 0.1) + 0.5 }}
                className="flex items-center"
              >
                <motion.div
                  className="w-6 h-6 rounded-full flex items-center justify-center mr-3   font-bold"
                  // style={{ background: accentColor }}
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.3 }}
                >
                  -
                </motion.div>
                <span
                  className="text-sm font-medium"
                  style={{ color: theme.colors.neutral[700] }}
                >
                  {benefit}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Interactive CTA */}
          <motion.div
            className="mt-auto pt-4 border-t opacity-0 group-hover:opacity-100 transition-all duration-300"
            style={{ borderColor: theme.colors.neutral[100] }}
          >
            <motion.div
              className="flex items-center justify-between p-3 rounded-xl cursor-pointer"
              style={{
                background: isHovered ? `${theme.primary}08` : 'transparent'
              }}
              whileHover={{ x: 5 }}
            >
              <div className="flex items-center">
                <span
                  className="font-semibold"
                  style={{ color: theme.primary }}
                >
                  Explore Feature
                </span>
                <motion.svg
                  className="w-5 h-5 ml-2"
                  style={{ color: theme.primary }}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  animate={{ x: isHovered ? 5 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </motion.svg>
              </div>
            </motion.div>
          </motion.div>
        </div>


        
      </motion.div>
    </motion.div>
  );
}

// Floating Background Elements
function FloatingElements() {
  return (
    <>
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full opacity-5"
          style={{
            width: `${20 + (i * 10)}px`,
            height: `${20 + (i * 10)}px`,
            background: i % 2 === 0 ? theme.primary : theme.accent,
            left: `${10 + (i * 15)}%`,
            top: `${20 + (i * 12)}%`
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 5 + (i * 2),
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5
          }}
        />
      ))}
    </>
  );
}


// Features Preview Component for Home Page
export function FeaturesPreview({ onNavigate }) {
  const titleRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true });

  return (
    <section
      className="py-20 px-6 lg:px-8 relative overflow-hidden cursor-pointer"
      onClick={onNavigate}
      style={{ background: theme.gradients.hero }}
    >
      <FloatingElements />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Enhanced Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-4xl lg:text-5xl font-bold mb-6"
            style={{ color: theme.colors.neutral[900] }}
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
            }}
            transition={{ duration: 8, repeat: Infinity }}
          >
            Powerful Features for{" "}
            <span
              className="relative"
              style={{
                background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.accent} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Modern Masajid
              <motion.div
                className="absolute -bottom-2 left-0 h-1 rounded-full"
                style={{ background: theme.gradients.accent }}
                initial={{ width: 0 }}
                animate={isTitleInView ? { width: '100%' } : {}}
                transition={{ duration: 1, delay: 0.8 }}
              />
            </span>
          </motion.h2>
          <motion.p
            className="text-xl leading-relaxed max-w-3xl mx-auto"
            style={{ color: theme.colors.neutral[600] }}
            initial={{ opacity: 0 }}
            animate={isTitleInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
          >
            Transform your prayer space with AI-powered features designed for spiritual growth and community engagement
          </motion.p>
        </motion.div>

        {/* Preview Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
          initial={{ opacity: 0 }}
          animate={isTitleInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          {features.slice(0, 3).map((feature, index) => (
            <motion.div
              key={feature.id}
              className="text-center group cursor-pointer"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="w-20 h-20 rounded-3xl flex items-center justify-center text-3xl mx-auto mb-6 relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${theme.primary}15 0%, ${theme.accent}15 100%)`,
                  border: `2px solid ${theme.primary}20`
                }}
                whileHover={{
                  scale: 1.1,
                  boxShadow: `0 0 30px ${theme.primary}30`
                }}
              >
                {/* Animated Background */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100"
                  style={{ background: theme.gradients.primary }}
                  transition={{ duration: 0.3 }}
                />

                <motion.span
                  className="relative z-10"
                  animate={{
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.3
                  }}
                >
                  {feature.icon}
                </motion.span>
              </motion.div>

              <motion.h3
                className="font-bold mb-3 text-lg"
                style={{ color: theme.colors.neutral[900] }}
              >
                {feature.title}
              </motion.h3>
              <motion.p
                className="text-sm leading-relaxed"
                style={{ color: theme.colors.neutral[600] }}
              >
                {feature.description.substring(0, 100)}...
              </motion.p>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced CTA Section */}
        <motion.div
          className="text-center relative"
          initial={{ opacity: 0, y: 30 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.0 }}
        >
          <motion.div
            className="inline-flex items-center justify-center space-x-4 px-8 py-4 rounded-2xl shadow-lg relative overflow-hidden group"
            style={{
              background: theme.glass.light.background,
              backdropFilter: theme.glass.light.backdropFilter,
              border: `2px solid ${theme.primary}30`
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: theme.shadows.xl,
              borderColor: theme.primary
            }}
          >
            {/* Animated background */}
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100"
              style={{ background: `${theme.primary}05` }}
              transition={{ duration: 0.3 }}
            />

            <span className="font-bold text-lg" style={{ color: theme.primary }}>
              Discover All {features.length} Features
            </span>
            <motion.svg
              className="w-6 h-6"
              style={{ color: theme.accent }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              animate={{ x: [0, 5, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </motion.svg>

            {/* Sparkle effects */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  background: theme.accent,
                  top: `${20 + (i * 15)}%`,
                  left: `${15 + (i * 20)}%`
                }}
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                  rotate: [0, 180, 360]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "easeInOut"
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// Main Features Component
export default function Features() {
  const titleRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true });

  return (
    <section
      className="py-24 px-6 lg:px-8 relative overflow-hidden"
     
    >
      <FloatingElements />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Enhanced Header */}
        <motion.div ref={titleRef}
          initial={{ opacity: 0, y: 50 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-20">
          <h2 className="text-5xl lg:text-8xl font-bold text-gray-900 mb-6">
            Powerful Features for <span  style={{ color: theme.primary }} >Modern Masajid</span>
          </h2>

          <motion.p
            className="text-xl lg:text-2xl leading-relaxed max-w-4xl mx-auto mb-8"
            style={{ color: theme.colors.neutral[600] }}
            initial={{ opacity: 0, y: 20 }}
            animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
          >
            Transform your prayer space into a hub of learning and spiritual connection
            with our comprehensive suite of AI-powered features
          </motion.p>

          {/* Decorative line */}
          <motion.div
            className="w-24 h-1 mx-auto rounded-full"
            style={{ background: theme.gradients.accent }}
            initial={{ width: 0 }}
            animate={isTitleInView ? { width: 96 } : {}}
            transition={{ duration: 1, delay: 0.8 }}
          />
        </motion.div>



        {/* Enhanced Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={feature.id} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}