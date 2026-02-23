import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { theme } from '@/utils/theme';

// Enhanced step data with better organization
const steps = [
  {
    id: 1,
    title: "Imam Sends Recording",
    description: "Imam or volunteer easily sends a recording of the Salah recitation to the system using our intuitive interface.",
    details: [
      "Simple one-tap recording with crystal clear audio quality",
      "No technical expertise required - designed for everyone",
      "Works seamlessly with any smartphone or device",
      "Secure cloud upload with end-to-end encryption"
    ],
    color: theme.primary,
    image: "/images/howwork/1.png",
    // icon: "🎤"
  },
  {
    id: 2,
    title: "AI Detects & Translates",
    description: "Our advanced AI technology detects the recited verses and displays accurate translations in multiple languages after Salah.",
    details: [
      "Advanced neural network AI recognition system",
      "99.9% accuracy rate with continuous learning",
      "Support for 50+ languages and dialects",
      "Real-time processing and instant results"
    ],
    color: theme.primaryLight,
    image: "/images/howwork/2.png",
    // icon: "🤖"
  },
  {
    id: 3,
    title: "Interactive Learning",
    description: "Users scan QR codes to access engaging quizzes on recited verses, earn points and deepen their spiritual understanding.",
    details: [
      "Smart QR code integration for instant access",
      "Gamified learning with progressive difficulty",
      "Points, badges, and spiritual achievement system",
      "Community leaderboards and social learning"
    ],
    color: theme.accent,
    image: "/images/howwork/3.png",
    // icon: "📱"
  }
];

// Individual Step Component
function StepCard({ step, index }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.3 });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
      className="relative"
    >
      <div className={`flex flex-col lg:flex-row ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-20`}>

        {/* Image Section */}
        <motion.div
          className="flex-shrink-0 w-full lg:w-96"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <div className="relative group">
            {/* Step Number Badge */}
            {/* <div
              className="absolute -top-6 -left-6 w-16 h-16 rounded-full flex items-center justify-center text-white font-extrabold text-xl z-20"
              style={{
                background: theme.gradients.primary,
                boxShadow: theme.shadows.lg
              }}
            >
              {step.id}
            </div> */}

            {/* Image Container with 1:2 aspect ratio */}
            <div className="relative w-full aspect-[1/1.5] rounded-3xl overflow-hidden transition-all duration-500 group-hover:shadow-xl">
              {/* Actual Image */}
              <img
                src={step.image}
                alt={step.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Subtle overlay on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(135deg, ${step.color}60, ${step.color}30)`
                }}
              />

            
            </div>

            {/* Simple Connecting Line */}
            {index < steps.length - 1 && (
              <div className="hidden lg:block absolute -bottom-32 left-1/2 transform -translate-x-1/2">
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={isInView ? { scaleY: 1 } : {}}
                  transition={{ duration: 0.8, delay: (index * 0.2) + 0.5 }}
                  className="w-1 h-24 rounded-full origin-top"
                  style={{
                    background: `linear-gradient(to bottom, ${step.color}, ${steps[index + 1]?.color || theme.primary})`
                  }}
                />

                {/* Simple arrow */}
                <div
                  className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{
                    backgroundColor: steps[index + 1]?.color || theme.primary,
                    marginTop: '8px'
                  }}
                >
                  ↓
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Content Section */}
        <div className="flex-1 w-full">
          <motion.div
            className="relative rounded-3xl p-8 overflow-hidden"
            style={{
              background: theme.glass.light.background,
              backdropFilter: theme.glass.light.backdropFilter,
              border: theme.glass.light.border,
              boxShadow: theme.shadows.lg
            }}
            whileHover={{
              y: -5,
              boxShadow: theme.shadows.xl
            }}
            transition={{ duration: 0.3 }}
          >
            <div className="relative z-10">
              <div className="mb-8">
                <h3
                  className="text-3xl font-bold mb-4"
                  style={{ color: theme.colors.neutral[800] }}
                >
                  {step.title}
                </h3>

                <p
                  className="text-lg leading-relaxed"
                  style={{ color: theme.colors.neutral[600] }}
                >
                  {step.description}
                </p>
              </div>

              <motion.button
                onClick={() => setIsExpanded(!isExpanded)}
                className="inline-flex items-center px-8 py-4 rounded-2xl font-semibold transition-all duration-300 text-white"
                style={{
                  background: theme.gradients.primary,
                  boxShadow: theme.shadows.md
                }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: theme.shadows.lg
                }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="mr-3">
                  {isExpanded ? 'Show Less Details' : 'Explore Features'}
                </span>

                <motion.div
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </motion.div>
              </motion.button>

              <motion.div
                initial={false}
                animate={{
                  height: isExpanded ? 'auto' : 0,
                  opacity: isExpanded ? 1 : 0
                }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 pt-8" style={{ borderTop: `1px solid ${theme.colors.neutral[200]}` }}>
                  {step.details.map((detail, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={isExpanded ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: idx * 0.1, duration: 0.3 }}
                      className="relative p-4 rounded-2xl"
                      style={{ backgroundColor: theme.gradients.hero }}
                    >
                      <div className="flex items-start space-x-4">
                        {/* <div
                          className="w-3 h-3 rounded-full mt-2 flex-shrink-0"
                          style={{ backgroundColor: step.color }}
                        /> */}
                        <span
                          className="font-medium leading-relaxed"
                          style={{ color: theme.colors.neutral[700] }}
                        >
                          {detail}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

// Enhanced HowItWorks Preview Component for Home Page
export function HowItWorksPreview({ onNavigate }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      className="py-20 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Enhanced Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mb-12"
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
            How It Works
          </h2>
          <p 
            className="text-xl leading-relaxed max-w-3xl mx-auto"
            style={{ color: theme.colors.neutral[600] }}
          >
            Three intuitive steps that transform your traditional prayer experience into an interactive learning journey
          </p>
        </motion.div>

        {/* Enhanced Preview Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          whileHover={{ 
            scale: 1.02, 
            y: -8,
            boxShadow: theme.shadows['2xl']
          }}
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          className="relative rounded-3xl overflow-hidden cursor-pointer group"
          style={{
          
            backdropFilter: theme.glass.light.backdropFilter,
          
          }}
          onClick={onNavigate}
        >
          {/* Animated background gradient */}
          <motion.div
            className="absolute inset-0 opacity-5"
            style={{
              // background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.primaryLight} 50%, ${theme.accent} 100%)`
            }}
            animate={{
              backgroundPosition: isHovered ? ['0% 0%', '100% 100%'] : '0% 0%'
            }}
            transition={{ duration: 3, ease: "easeInOut" }}
          />

          <div className="p-8 lg:p-12 relative z-10">
            {/* Step Navigation Tabs */}
            <motion.div 
              className="flex justify-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div 
                className="flex space-x-2 p-2 rounded-2xl"
                style={{
                  background: theme.glass.light.background,
                  backdropFilter: theme.glass.light.backdropFilter,
                  border: theme.glass.light.border
                }}
              >
                {steps.map((step, index) => (
                  <motion.button
                    key={step.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentStep(index);
                    }}
                    className="relative px-6 py-3 rounded-xl font-semibold transition-all duration-300"
                    style={{
                      color: currentStep === index ? theme.colors.neutral[0] : theme.colors.neutral[600],
                      background: currentStep === index ? theme.gradients.primary : 'transparent'
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                   
                    {currentStep === index && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 rounded-xl"
                        style={{ background: theme.gradients.primary }}
                        initial={false}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10 mr-2 text-lg">{step.icon}</span>
                    <span className="relative z-10">Step {step.id}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Step Content Display */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left: Content */}
              <motion.div 
                className="space-y-6"
                key={`content-${currentStep}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center space-x-4 mb-6">
                  {/* <motion.div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-2xl"
                    style={{ background: theme.gradients.primary }}
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {steps[currentStep].id}
                  </motion.div> */}
                  <motion.div
                    className="text-4xl"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    {steps[currentStep].icon}
                  </motion.div>
                </div>

                <h3 
                  className="text-3xl font-bold mb-4"
                  style={{ color: theme.colors.neutral[900] }}
                >
                  {steps[currentStep].title}
                </h3>

                <p 
                  className="text-lg leading-relaxed mb-6"
                  style={{ color: theme.colors.neutral[600] }}
                >
                  {steps[currentStep].description}
                </p>

                {/* Feature highlights */}
                <div className="space-y-3">
                  {steps[currentStep].details.slice(0, 2).map((detail, idx) => (
                    <motion.div
                      key={idx}
                      className="flex items-start space-x-3"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.1 }}
                    >
                      <div 
                        className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                        style={{ backgroundColor: steps[currentStep].color }}
                      />
                      <span 
                        className="text-base"
                        style={{ color: theme.colors.neutral[700] }}
                      >
                        {detail}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Right: Image */}
              <motion.div 
                className="relative"
                key={`image-${currentStep}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div 
                  className="relative rounded-2xl overflow-hidden aspect-[1/1.3] shadow-2xl"
                  style={{
                    background: `linear-gradient(135deg, ${theme.colors.neutral[100]} 0%, ${theme.colors.neutral[50]} 100%)`
                  }}
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentStep}
                      src={steps[currentStep].image}
                      alt={steps[currentStep].title}
                      className="w-full h-full object-cover"
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.5 }}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.parentElement.querySelector('.fallback-placeholder').style.display = 'flex';
                      }}
                    />
                  </AnimatePresence>

                  {/* Fallback placeholder */}
                  <div 
                    className="fallback-placeholder absolute inset-0 flex items-center justify-center hidden"
                    style={{ background: `linear-gradient(135deg, ${steps[currentStep].color}30, ${steps[currentStep].color}10)` }}
                  >
                    <div className="text-center">
                      <div 
                        className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center text-white text-3xl mb-4"
                        style={{ background: theme.gradients.primary }}
                      >
                        {steps[currentStep].icon}
                      </div>
                      <h3 
                        className="text-xl font-bold"
                        style={{ color: theme.colors.neutral[800] }}
                      >
                        {steps[currentStep].title}
                      </h3>
                    </div>
                  </div>

                  {/* Decorative elements */}
                  <motion.div
                    className="absolute -top-4 -right-4 w-12 h-12 rounded-full blur-lg opacity-60"
                    style={{ background: steps[currentStep].color }}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.6, 0.8, 0.6]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </div>

                {/* Progress indicators */}
                <div className="flex justify-center mt-6 space-x-2">
                  {steps.map((_, index) => (
                    <motion.button
                      key={index}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentStep(index);
                      }}
                      className="w-3 h-3 rounded-full transition-all duration-300"
                      style={{
                        backgroundColor: index === currentStep ? theme.primary : theme.colors.neutral[300]
                      }}
                      whileHover={{ scale: 1.3 }}
                      animate={{
                        scale: index === currentStep ? [1, 1.2, 1] : 1
                      }}
                      transition={{
                        duration: 1,
                        repeat: index === currentStep ? Infinity : 0
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Enhanced Call to Action */}
          <motion.div 
            className="border-t p-6 text-center relative overflow-hidden"
            style={{ borderColor: `${theme.primary}20` }}
            whileHover={{ backgroundColor: `${theme.primary}05` }}
            transition={{ duration: 0.3 }}
          >
            <motion.div 
              className="flex items-center justify-center space-x-3 relative z-10"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              <span 
                className="text-lg font-semibold"
                style={{ color: theme.colors.neutral[700] }}
              >
                Discover the Complete Process
              </span>
              <motion.svg 
                className="w-6 h-6" 
                style={{ color: theme.primary }} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </motion.svg>
            </motion.div>

            {/* Animated background on hover */}
            <motion.div
              className="absolute inset-0 opacity-0"
              style={{
                background: `linear-gradient(90deg, transparent 0%, ${theme.primary}10 50%, transparent 100%)`
              }}
              animate={{
                x: isHovered ? ['0%', '100%'] : '0%',
                opacity: isHovered ? [0, 0.5, 0] : 0
              }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </motion.div>

          {/* Hover effect border */}
          <motion.div 
            className="absolute inset-0 rounded-3xl border-2 opacity-0 pointer-events-none"
            style={{ borderColor: theme.primary }}
            animate={{ opacity: isHovered ? 0.3 : 0 }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full blur-3xl opacity-5"
            style={{
              background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
              width: `${150 + i * 75}px`,
              height: `${150 + i * 75}px`,
              left: `${15 + i * 25}%`,
              top: `${15 + i * 20}%`
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 25, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 6 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.8
            }}
          />
        ))}
      </div>
    </motion.section>
  );
}

export default function HowItWorks() {
  const titleRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true });

  return (
    <section
      className="py-32 px-6 lg:px-8 relative overflow-hidden"
      
    >
      {/* Clean Background Effects */}
      

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <h2
            className="text-5xl md:text-7xl font-extrabold mb-8"
            style={{ color: theme.colors.neutral[800] }}
          >
            How It Works in{' '}
            <span style={{ color: theme.primary }}>3 Simple Steps</span>
          </h2>

          <p
            className="text-2xl leading-relaxed max-w-5xl mx-auto mb-8"
            style={{ color: theme.colors.neutral[600] }}
          >
            Our revolutionary AI-powered system seamlessly integrates with your existing
            prayer routine to enhance spiritual understanding and community engagement.
          </p>

          <motion.div
            initial={{ width: 0 }}
            animate={isTitleInView ? { width: "200px" } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1 rounded-full mx-auto"
            style={{ background: theme.gradients.primary }}
          />
        </motion.div>

        {/* Steps Display */}
        <div className="space-y-32">
          {steps.map((step, index) => (
            <StepCard key={step.id} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}