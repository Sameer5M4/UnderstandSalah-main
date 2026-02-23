import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { theme } from '../utils/theme';
import { Download, Star, Users, Globe, Smartphone, Play, Apple, ArrowRight, CheckCircle } from 'lucide-react';

const QlingoFeatures = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  const features = [
    {
      title: "Study Salah Meanings at Home",
      description: "Learn and understand the meanings of every verse you recite in your daily prayers with detailed explanations and contextual understanding.",
      benefit: "Transform your prayer from routine to meaningful dialogue with Allah",
      screenshot: "/images/screenshots/Qlingo App 01.png",
      icon: "🕌",
      category: "Prayer Learning",
      highlights: ["Verse-by-verse translations", "Audio pronunciations", "Contextual meanings"]
    },
    {
      title: "Listen to Your Local Masjid's Azaan",
      description: "Stay connected with your community mosque's call to prayer wherever you are with authentic local connections and real-time notifications.",
      benefit: "Never miss prayer time with authentic local mosque connection",
      screenshot: "/images/screenshots/Qlingo App 02.png",
      icon: "🔔",
      category: "Community Connection",
      highlights: ["Local mosque integration", "Real-time notifications", "Community events"]
    },
    {
      title: "Learn Faster with Flash Cards",
      description: "Interactive flashcards make memorizing Arabic verses and their meanings effortless and engaging with spaced repetition technology.",
      benefit: "Accelerate your learning with proven memory techniques",
      screenshot: "/images/screenshots/Qlingo App 03.png",
      icon: "🎯",
      category: "Interactive Learning",
      highlights: ["Spaced repetition system", "Progress tracking", "Adaptive difficulty"]
    },
    {
      title: "Access Daily Content",
      description: "Fresh Islamic content, reminders, and lessons delivered to you every day for consistent spiritual growth and knowledge building.",
      benefit: "Build consistent spiritual growth with bite-sized daily learning",
      screenshot: "/images/screenshots/Qlingo App 04.png",
      icon: "📅",
      category: "Daily Inspiration",
      highlights: ["Daily verses", "Hadith reminders", "Spiritual reflections"]
    },
    {
      title: "Easy Qur'an Courses",
      description: "Structured courses designed for all levels, from beginners to advanced learners with expert guidance and progressive difficulty.",
      benefit: "Progress at your own pace with expert-designed curriculum",
      screenshot: "/images/screenshots/Qlingo App 05.png",
      icon: "📖",
      category: "Structured Learning",
      highlights: ["Beginner to advanced", "Expert curriculum", "Self-paced learning"]
    },
    {
      title: "Stay Motivated with Gamification",
      description: "Earn points, unlock achievements, and track your spiritual learning journey with engaging rewards and milestone celebrations.",
      benefit: "Make learning engaging and rewarding for long-term consistency",
      screenshot: "/images/screenshots/Qlingo App 06.png",
      icon: "🏆",
      category: "Gamification",
      highlights: ["Achievement system", "Point rewards", "Progress milestones"]
    },
    {
      title: "Challenge Friends & Family",
      description: "Compete with loved ones in Islamic knowledge and prayer consistency to build stronger bonds through shared spiritual growth.",
      benefit: "Build stronger family bonds through shared spiritual growth",
      screenshot: "/images/screenshots/Qlingo App 07.png",
      icon: "👥",
      category: "Social Learning",
      highlights: ["Family challenges", "Knowledge competitions", "Social bonding"]
    },
    {
      title: "Climb the Leaderboards",
      description: "See how you rank among the global community of learners and stay motivated through recognition and healthy competition.",
      benefit: "Stay motivated through healthy competition and recognition",
      screenshot: "/images/screenshots/Qlingo App 08.png",
      icon: "📊",
      category: "Competition",
      highlights: ["Global rankings", "Community recognition", "Healthy competition"]
    },
    {
      title: "Multilingual Support",
      description: "Learn in your preferred language with comprehensive translation support for global accessibility and cultural inclusivity.",
      benefit: "No language barriers in your journey to understand Islam",
      screenshot: "/images/screenshots/Qlingo App 09.png",
      icon: "🌍",
      category: "Accessibility",
      highlights: ["15+ languages", "Cultural adaptation", "Global accessibility"]
    },
    {
      title: "Interactive Questions",
      description: "Test your knowledge with various question formats and instant feedback for better retention and comprehensive understanding.",
      benefit: "Reinforce learning through active engagement and self-assessment",
      screenshot: "/images/screenshots/Qlingo App 10.png",
      icon: "❓",
      category: "Assessment",
      highlights: ["Multiple formats", "Instant feedback", "Knowledge reinforcement"]
    }
  ];

  const stats = [
    { icon: Users, value: "50K+", label: "Active Learners", color: theme.primary },
    { icon: Globe, value: "15", label: "Languages", color: theme.accent },
    { icon: Star, value: "95%", label: "Success Rate", color: theme.primaryLight },
    { icon: Smartphone, value: "4.9", label: "App Rating", color: theme.primary }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: [0.25, 0.25, 0.25, 0.75]
      }
    }
  };

  return (
    <section
      className="relative py-32 px-6 lg:px-8 overflow-hidden mt-10" id="qlingo-features">
      {/* Dynamic Background */}


      <div className="max-w-7xl mx-auto relative z-10" ref={containerRef} >

        {/* Ultra Modern Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-32 relative"
        >
          {/* Background Text */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-[25vw] lg:text-[15rem] font-black leading-none opacity-5 select-none" style={{ color: theme.primary }}>
              QLINGO
            </span>
          </div>

          {/* Main Content */}
          <div className="relative z-10">
            {/* App Icon + Branding */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center justify-center gap-6 mb-12"
            >

              <div >
                <h1
                  className="text-8xl lg:text-9xl font-black leading-none tracking-tighter"
                  style={{
                    background: theme.gradients.primary,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  QLINGO
                </h1>
                <p className="text-base font-bold text-neutral-500 uppercase tracking-[0.5em] mt-2">Mobile App</p>
              </div>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-5xl lg:text-7xl font-bold text-neutral-800 mb-10 leading-[0.9] max-w-6xl mx-auto"
            >
              Take Your Masjid Learning
              <br />
              <span
                className="relative inline-block mt-4"
                style={{
                  background: theme.gradients.primary,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Everywhere You Go
                <motion.div
                  className="absolute -bottom-4 left-0 h-2 rounded-full"
                  style={{ background: theme.gradients.accent }}
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  transition={{ duration: 1.2, delay: 1 }}
                />
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-2xl text-neutral-600 max-w-5xl mx-auto leading-relaxed mb-12"
            >
              Your spiritual journey continues beyond the Masjid walls. Experience personalized
              Quranic learning that adapts to your pace, schedule, and spiritual goals.
            </motion.p>

            {/* Key Benefits */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto"
            >
              {['Prayer Understanding', 'Daily Learning', 'Community Connection', 'Gamified Progress'].map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/60 backdrop-blur-md border border-white/40 shadow-lg"
                >
                  <CheckCircle className="w-5 h-5" style={{ color: theme.primary }} />
                  <span className="font-medium text-neutral-700">{benefit}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Features Showcase */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-24 mb-32 max-w-7xl "
        >
          {features.map((feature, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className={`grid lg:grid-cols-12 gap-12 lg:gap-16 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''
                  }`}>

                  {/* Screenshot */}
                  <motion.div
                    className={`lg:col-span-5 ${!isEven ? 'lg:col-start-8' : ''}`}
                    whileHover={{ y: -10, scale: 1.02 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="relative max-w-sm mx-auto">
                      {/* Background Glow */}
                      <motion.div
                        className="absolute -inset-8 rounded-[3rem] blur-2xl opacity-30"

                        animate={{
                          scale: hoveredIndex === index ? [1, 1.1, 1] : 1,
                          opacity: hoveredIndex === index ? [0.3, 0.5, 0.3] : 0.3
                        }}
                        transition={{ duration: 2, repeat: hoveredIndex === index ? Infinity : 0 }}
                      />

                      {/* Main Image */}
                      <div className="relative rounded-3xl overflow-hidden shadow-2xl group-hover:shadow-3xl transition-all duration-500">
                        <motion.img
                          src={feature.screenshot}
                          alt={feature.title}
                          className="w-full h-auto transform transition-transform duration-500 group-hover:scale-105"
                          onError={(e) => {
                            e.target.outerHTML = `
                              <div class="w-full aspect-[9/16] bg-gradient-to-br from-neutral-100 to-neutral-200 flex flex-col items-center justify-center rounded-3xl">
                                <div class="text-6xl mb-4">${feature.icon}</div>
                                <div class="text-xl font-bold text-neutral-700 px-6 text-center">${feature.title}</div>
                              </div>
                            `;
                          }}
                        />

                        {/* Overlay on Hover */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </div>

                      {/* Feature Number */}
                      {/* <motion.div
                        className="absolute -top-4 -right-4 w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl text-white font-black text-lg"
                        style={{ background: theme.gradients.accent }}
                        animate={{
                          rotate: hoveredIndex === index ? [0, 10, -10, 0] : 0,
                          scale: hoveredIndex === index ? [1, 1.1, 1] : 1
                        }}
                        transition={{ duration: 1, repeat: hoveredIndex === index ? Infinity : 0 }}
                      >
                        {index + 1}
                      </motion.div> */}
                    </div>
                  </motion.div>

                  {/* Content */}
                  <div className={`lg:col-span-7 space-y-8 ${!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}>

                    {/* Category & Icon */}
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="flex items-center gap-4"
                    >
                      {/* <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-lg"
                        style={{ background: theme.gradients.primary }}
                      >
                        {feature.icon}
                      </div> */}
                      <div>
                        <p
                          className="text-sm font-bold uppercase tracking-widest mb-1"
                          style={{ color: theme.primary }}
                        >
                          {feature.category}
                        </p>
                        <div
                          className="w-12 h-0.5 rounded-full"
                          style={{ background: theme.accent }}
                        />
                      </div>
                    </motion.div>

                    {/* Title */}
                    <motion.h3
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="text-4xl lg:text-5xl font-bold text-neutral-800 leading-tight"
                    >
                      {feature.title}
                    </motion.h3>

                    {/* Description */}
                    <motion.p
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      className="text-xl text-neutral-600 leading-relaxed"
                    >
                      {feature.description}
                    </motion.p>

                    {/* Highlights */}
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.5 }}
                      className="flex flex-wrap gap-3"
                    >
                      {feature.highlights.map((highlight, idx) => (
                        <div
                          key={idx}
                          className="px-4 py-2 rounded-xl bg-white/60 backdrop-blur-sm border border-white/40 text-sm font-medium text-neutral-700 shadow-sm"
                        >
                          {highlight}
                        </div>
                      ))}
                    </motion.div>

                    {/* Benefit */}
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.6 }}
                      className="relative p-8 rounded-3xl backdrop-blur-md border overflow-hidden"
                      style={{
                        background: `linear-gradient(135deg, ${theme.primary}08 0%, ${theme.accent}05 100%)`,
                        borderColor: `${theme.primary}20`
                      }}
                    >
                      <div
                        className="absolute left-0 top-0 bottom-0 w-1 rounded-full"
                        style={{ background: theme.gradients.primary }}
                      />
                      <div className="flex items-start gap-4 pl-6">
                        <div
                          className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-1"
                          style={{ background: theme.gradients.accent }}
                        >
                          ✨
                        </div>
                        <p className="font-semibold text-lg leading-relaxed text-neutral-700">
                          {feature.benefit}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Download Section */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[4rem] overflow-hidden"
        >
          {/* Background */}
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: `${theme.primary}`,
            }}
          />

          {/* Pattern Overlay */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.8) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>

          {/* Content */}
          <div className="relative z-10 py-32 px-12 text-center text-white">

            <motion.h3
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl md:text-7xl font-black mb-8 leading-tight"
            >
              Download Qlingo Today
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl mb-16 max-w-4xl mx-auto leading-relaxed opacity-95"
            >
              Join thousands of Muslims worldwide in transforming their Quranic understanding
              with our innovative, scholar-approved learning platform.
            </motion.p>

            {/* Stats Grid */}
            {/* <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20 max-w-5xl mx-auto"
            >
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <motion.div
                    key={index}
                    className="text-center p-8 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl"
                    whileHover={{ scale: 1.05, y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-white/15 flex items-center justify-center">
                      <IconComponent className="w-10 h-10 text-white" />
                    </div>
                    <div className="text-5xl font-black mb-3">{stat.value}</div>
                    <div className="text-white/90 font-semibold text-lg">{stat.label}</div>
                  </motion.div>
                );
              })}
            </motion.div> */}

            {/* Download Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-8 justify-center mb-16 max-w-3xl mx-auto"
            >
              {/* <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 bg-white text-neutral-800 px-10 py-6 rounded-3xl font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center gap-4"
              >
                <Apple className="w-8 h-8" />
                <div className="text-left">
                  <div className="text-sm opacity-70">Download on the</div>
                  <div className="text-xl font-black">App Store</div>
                </div>
              </motion.button> */}

              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.98 }}
                className={`flex-1 bg-white text-green-800 px-10 py-6 rounded-3xl font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center gap-4`}
                onClick={() => window.open('https://play.google.com/store/apps/details?id=uqa.backtoquran', '_blank')}
              >
                <Play className="w-8 h-8" />
                <div className="text-left">
                  <div className="text-sm opacity-70">Get it on</div>
                  <div className="text-xl font-black">Google Play</div>
                </div>
              </motion.button>
            </motion.div>

            {/* QR Code */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="inline-block bg-white/15 backdrop-blur-md rounded-4xl border border-white/20"
            >
              <img
                src="/images/screenshots/Qlingo App 11.png"
                alt="QR Code"
                className="w-50 h-50 mx-auto rounded-2xl bg-white  shadow-lg"
                onError={(e) => {
                  e.target.outerHTML = `
                    <div class="w-32 h-32 bg-white rounded-2xl flex items-center justify-center text-4xl mx-auto shadow-lg">
                      📱
                    </div>
                  `;
                }}
              />

            </motion.div>
            <p className="text-white/90 mt-6 font-semibold text-lg">Scan to Download Instantly</p>
            {/* Decorative Elements */}
            <div className="absolute top-20 left-20 w-32 h-32 rounded-full bg-white/5 blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-20 w-24 h-24 rounded-full bg-white/10 blur-2xl animate-pulse delay-1000" />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default QlingoFeatures;


const QlingoFeaturesPreview = ({ onNavigate }) => {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.1 });  // console.log(isInView);

  const previewFeatures = [
    {
      title: "Study Salah Meanings at Home",
      description: "Learn and understand the meanings of every verse you recite in your daily prayers.",
      // icon: "🕌",
      screenshot: "/images/screenshots/Qlingo App 01.png"
    },
    {
      title: "Listen to Your Local Masjid's Azaan",
      description: "Stay connected with your community mosque's call to prayer wherever you are.",
      // icon: "🔔",
      screenshot: "/images/screenshots/Qlingo App 02.png"
    },
    {
      title: "Learn Faster with Flash Cards",
      description: "Interactive flashcards make memorizing Arabic verses and their meanings effortless.",
      // icon: "🎯",
      screenshot: "/images/screenshots/Qlingo App 03.png"
    }
  ];

  const stats = [
    { icon: Users, value: "50K+", label: "Active Learners" },
    { icon: Globe, value: "15", label: "Languages" },
    { icon: Star, value: "4.9", label: "App Rating" }
  ];

  return (
    <section
      className="relative py-24 px-6 lg:px-8 overflow-hidden ">


      <div className="max-w-7xl mx-auto relative z-10 cursor-pointer " ref={containerRef}
        onClick={() => onNavigate && onNavigate()}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >

        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-20"
        >
          {/* App Branding */}
          <div className="inline-flex items-center justify-center mb-8">
            <div className="text-center">
              <h2
                className="text-5xl lg:text-6xl font-black leading-none tracking-tighter mb-2"
                style={{
                  background: theme.gradients.hero,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                QLINGO
              </h2>
              <p className="text-sm font-bold text-neutral-200 uppercase tracking-[0.3em]">Mobile App</p>
            </div>
          </div>

          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl lg:text-5xl font-bold  mb-6 leading-tight"
            style={{ color: theme.accent }}
          >
            Take Your Masjid Learning
            <br />
            <span
              style={{
                background: theme.gradients.hero,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Where You Go
            </span>
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl text-white max-w-4xl mx-auto leading-relaxed mb-8"
          >
            Your spiritual journey continues beyond the Masjid walls. Experience personalized
            Quranic learning that adapts to your pace, schedule, and spiritual goals.
          </motion.p>

          {/* Key Benefits Pills */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4 mb-8"
          >
            {['Prayer Understanding', 'Daily Learning', 'Community Connection'].map((benefit, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-5 py-2 rounded-full bg-white/90 backdrop-blur-md border border-white/40 shadow-lg"
              >
                <CheckCircle className="w-4 h-4" style={{ color: theme.primary }} />
                <span className="font-medium text-neutral-700 text-sm">{benefit}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Features Preview Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {previewFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              {/* Phone Mockup */}
              <div className="relative mb-6 max-w-xs mx-auto">
                <motion.div
                  className="absolute -inset-4 rounded-3xl blur-xl opacity-20"
                  style={{ background: theme.gradients.primary }}
                  animate={{
                    scale: isHovered ? [1, 1.05, 1] : 1,
                    opacity: isHovered ? [0.2, 0.3, 0.2] : 0.2
                  }}
                  transition={{ duration: 2, repeat: isHovered ? Infinity : 0 }}
                />

                <div className="relative rounded-3xl overflow-hidden shadow-2xl group-hover:shadow-3xl transition-all duration-500">
                  <img
                    src={feature.screenshot}
                    alt={feature.title}
                    className="w-full h-auto transform transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.target.outerHTML = `
                        <div class="w-full aspect-[9/16] bg-gradient-to-br from-neutral-100 to-neutral-200 flex flex-col items-center justify-center">
                          <div class="text-4xl mb-3">${feature.icon}</div>
                          <div class="text-lg font-bold text-neutral-700 px-4 text-center">${feature.title}</div>
                        </div>
                      `;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>

              {/* Feature Info */}
              <div className="text-center space-y-3">
                <div className="text-3xl">{feature.icon}</div>
                <h4 className="text-xl font-bold text-white leading-tight"
                style={{ color: theme.accent }}
                >
                  {feature.title}
                </h4>
                <p className="text-neutral-100 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-center flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          {/* View All Features Button */}
          <motion.div
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl text-white font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300"
            style={{ background: theme.gradients.primary }}
          >
            <span>Explore All 10+ Features</span>
            <motion.div
              animate={{ x: isHovered ? 5 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ArrowRight className="w-6 h-6" />
            </motion.div>
          </motion.div>

          {/* Download Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex cursor-pointer items-center gap-3 px-6 py-3 rounded-xl bg-black text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            onClick={(e) => {
              e.stopPropagation();
              window.open('https://play.google.com/store/apps/details?id=uqa.backtoquran', '_blank');
            }}
          >
            <Play className="w-5 h-5" />
            <span>Download Now</span>
          </motion.button>
        </motion.div>




      </div>
    </section>
  );
};

export { QlingoFeaturesPreview }