import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as THREE from "three";
import { theme } from "@/utils/theme";
import ContactForm from "./ContactForm";


// Simplified TV Popup Component (No 3D Effects)
function InteractiveTVPopup({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  // Sample images - replace with your actual images
  const images = [
    "/images/template/heritage.png",
    "/images/template/elegant.png",
    "/images/template/classic1.png",
    "/images/template/classic2.png",
    "/images/template/classic3.png",
    "/images/template/classic4.png",
    "/images/template/classic5.png",
    "/images/template/classic6.png",
    "/images/template/classic7.png",
    "/images/template/classic8.png",
    "/images/template/classic9.png",
    "/images/template/classic10.png",
    "/images/template/classic11.png",
    "/images/template/classic12.png",
    "/images/template/classic13.png",
  ];

  // Auto-scroll functionality
  useEffect(() => {
    if (!isPlaying || isPaused || !isOpen) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isPlaying, isPaused, isOpen, images.length]);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToImage = (index: number) => {
    setCurrentImageIndex(index);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center px-2 sm:px-4"
        style={{ backdropFilter: "blur(20px)" }}
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/70"
          onClick={onClose}
        />

        {/* Floating Particles Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{ backgroundColor: `${theme.primaryLight}50` }}
              animate={{
                x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
                y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight],
                scale: [0, 1, 0],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear",
                delay: Math.random() * 5
              }}
            />
          ))}
        </div>

        {/* TV Container - Simplified without 3D */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 25
          }}
          className="relative max-w-5xl w-full mx-2 sm:mx-4"
        >
          {/* TV Frame */}
          <motion.div
            className="relative p-2 sm:p-3 md:p-4 shadow-2xl"
            style={{
              background: `linear-gradient(145deg, ${theme.colors.neutral[800]}, ${theme.colors.neutral[700]})`,
              boxShadow: theme.shadows['2xl']
            }}
          >
            {/* TV Brand */}
            <motion.div
              className="absolute top-3 left-1/2 transform -translate-x-1/2 text-white text-sm font-bold opacity-70"
              animate={{
                opacity: [0.7, 1, 0.7]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              style={{
                textShadow: `0 0 10px ${theme.primaryLight}`
              }}
            >
              UnderstandSalah TV
            </motion.div>

            {/* Screen Container */}
            <motion.div
              className="relative w-full aspect-[3/1.7] bg-black rounded-2xl overflow-hidden"
              style={{
                boxShadow: `inset 0 8px 32px rgba(0,0,0,0.8)`
              }}
            >
              {/* Screen Glow */}
              <motion.div
                className="absolute inset-0 opacity-30 blur-xl"
                style={{
                  background: `radial-gradient(circle, ${theme.primary}40 0%, transparent 70%)`
                }}
                animate={{
                  opacity: [0.2, 0.4, 0.2],
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Image Display */}
              <div className="relative w-full h-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    src={images[currentImageIndex]}
                    alt={`Demo ${currentImageIndex + 1}`}
                    className="absolute inset-0 w-full h-full object-cover"
                    initial={{ opacity: 0, x: 300 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -300 }}
                    transition={{
                      duration: 0.6,
                      ease: "easeInOut"
                    }}
                    onError={(e) => {
                      e.currentTarget.src = `https://via.placeholder.com/800x400/${theme.primary.slice(1)}/white?text=Demo+${currentImageIndex + 1}`;
                    }}
                  />
                </AnimatePresence>

                {/* Screen Reflections */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* TV Controls */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: (isPaused) ? 1 : 0 }}
                className="absolute inset-0 bg-black/30 flex items-center justify-center gap-6 transition-opacity duration-300"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                <motion.button
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                  onClick={prevImage}
                  className="p-4 rounded-full text-white transition-colors"
                  style={{
                    background: theme.glass.light.background,
                    backdropFilter: theme.glass.light.backdropFilter,
                    boxShadow: theme.shadows.lg
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6z" />
                  </svg>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-5 rounded-full text-white transition-colors"
                  style={{
                    background: theme.glass.light.background,
                    backdropFilter: theme.glass.light.backdropFilter,
                    boxShadow: theme.shadows.xl
                  }}
                >
                  {isPlaying ? (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                    </svg>
                  ) : (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                  onClick={nextImage}
                  className="p-4 rounded-full text-white transition-colors"
                  style={{
                    background: theme.glass.light.background,
                    backdropFilter: theme.glass.light.backdropFilter,
                    boxShadow: theme.shadows.lg
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z" />
                  </svg>
                </motion.button>
              </motion.div>
            </motion.div>

            {/* TV Bottom Section */}
            <div className="mt-6 flex items-center justify-between">
              {/* Indicator Dots */}
              <div className="flex gap-3">
                {images.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => goToImage(index)}
                    className="rounded-full transition-all duration-300"
                    whileHover={{ scale: 1.3 }}
                    whileTap={{ scale: 0.8 }}
                  >
                    <motion.div
                      className={`w-3 h-3 rounded-full`}
                      style={{
                        backgroundColor: index === currentImageIndex ? theme.primaryLight : theme.colors.neutral[600]
                      }}
                      animate={{
                        scale: index === currentImageIndex ? [1, 1.2, 1] : 1,
                        boxShadow: index === currentImageIndex
                          ? [`0 0 5px ${theme.primaryLight}50`, `0 0 15px ${theme.primaryLight}80`, `0 0 5px ${theme.primaryLight}50`]
                          : "none"
                      }}
                      transition={{
                        duration: 2,
                        repeat: index === currentImageIndex ? Infinity : 0,
                        ease: "easeInOut"
                      }}
                    />
                  </motion.button>
                ))}
              </div>

              {/* Power Indicator */}
              <motion.div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: theme.accent }}
                animate={{
                  opacity: [0.5, 1, 0.5],
                  boxShadow: [
                    `0 0 5px ${theme.accent}50`,
                    `0 0 20px ${theme.accent}80`,
                    `0 0 5px ${theme.accent}50`
                  ]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>

            {/* TV Stand */}
            <div
              className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-20 h-6 rounded-b-xl"
              style={{
                background: `linear-gradient(180deg, ${theme.colors.neutral[600]} 0%, ${theme.colors.neutral[800]} 100%)`,
                boxShadow: theme.shadows.lg
              }}
            />
            <div
              className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-32 h-3 rounded-full"
              style={{
                backgroundColor: theme.colors.neutral[800],
                boxShadow: theme.shadows.md
              }}
            />
          </motion.div>

          {/* Image Counter */}
          <motion.div
            className="absolute -top-6 -right-6 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg"
            style={{ background: theme.primary }}
            animate={{
              scale: [1, 1.05, 1],
              boxShadow: [
                theme.shadows.lg,
                theme.shadows.xl,
                theme.shadows.lg
              ]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {currentImageIndex + 1}/{images.length}
          </motion.div>

          {/* Close Button */}
          <motion.button
            onClick={onClose}
            className="absolute -top-4 -left-4 w-12 h-12 text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg"
            style={{ background: theme.accent }}
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.8 }}
          >
            ×
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function YouTubeVideoPopup({ isOpen, onClose, videoId }: { isOpen: boolean; onClose: () => void; videoId: string }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center px-2"
        style={{ backdropFilter: "blur(20px)" }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <motion.button
            onClick={onClose}
            className="absolute top-2 right-2 w-10 h-10 text-white bg-black/50 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg z-10"
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.8 }}
          >
            ×
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// Enhanced floating 3D elements with morphing animations



// Enhanced text rotator
function AnimatedTextRotator() {
  const texts = [
    "A Centre of Learning",
    "A Youth-Friendly Space",
    "A Smart & Empowered Hub"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isWriting, setIsWriting] = useState(true);

  useEffect(() => {
    const currentText = texts[currentIndex];
    let charIndex = 0;
    setDisplayText("");
    setIsWriting(true);

    const writeInterval = setInterval(() => {
      if (charIndex <= currentText.length) {
        setDisplayText(currentText.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(writeInterval);
        setIsWriting(false);
        setTimeout(() => {
          setCurrentIndex((prev) => (prev + 1) % texts.length);
        }, 2500);
      }
    }, 70);

    return () => clearInterval(writeInterval);
  }, [currentIndex]);

  return (
    <div className="h-16 sm:h-20 lg:h-24 flex items-center">
      <div className="flex items-center gap-2 sm:gap-4">
        <div className="relative">
          <motion.span
            className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-bold leading-tight inline-block"
            style={{
              background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.primaryDark} 50%, ${theme.accent} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
            animate={{
              backgroundPosition: isWriting ? ['0% 50%', '100% 50%'] : '50% 50%'
            }}
            transition={{
              duration: 2,
              repeat: isWriting ? Infinity : 0,
              ease: "linear"
            }}
          >
            {displayText}
          </motion.span>

        </div>
      </div>
    </div >
  );
}

// Sticky Contact Button

// Main Hero component with TV popup
export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isTVOpen, setIsTVOpen] = useState(false);
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);
  const [isYouTubeVideoOpen, setIsYouTubeVideoOpen] = useState(false);

  return (
    <>
      <section className="relative min-h-screen overflow-hidden mt-20 md:mt-24 sm:mt-24 md:mt-0">

        {/* Content */}
        <div className="relative z-10 min-h-screen flex items-center pb-8 sm:pb-12 md:pb-16">
          <div className="w-full max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-6 gap-6 sm:gap-8 lg:gap-16 items-center min-h-[70vh] sm:min-h-[75vh] md:min-h-[80vh]">

              {/* Left Side - Content */}
              <div className="lg:col-span-3 space-y-4 sm:space-y-6 md:space-y-8">
                <div className="space-y-3 sm:space-y-4">
                  <motion.h1
                    initial={{ opacity: 0, y: 50, rotateX: -15 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{
                      delay: 0.3,
                      duration: 1.2,
                      type: "spring",
                      stiffness: 100
                    }}
                    className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
                    style={{
                      color: theme.colors.neutral[900],
                      textShadow: `0 4px 20px ${theme.primary}10`
                    }}
                  >
                    Transform your Masjid into <span><AnimatedTextRotator /></span>
                  </motion.h1>
                </div>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.8,
                    duration: 0.8,
                    type: "spring",
                    stiffness: 120
                  }}
                  className="text-base sm:text-lg lg:text-xl leading-relaxed"
                  style={{ color: theme.colors.neutral[600] }}
                >
                  UnderstandSalah App was built with one mission: to make every Masjid and Islamic institution a living, breathing hub of Qur'anic understanding.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 1.0,
                    duration: 0.8,
                    type: "spring",
                    stiffness: 120
                  }}
                  className="flex flex-col sm:flex-row gap-3 sm:gap-4"
                >
                  <motion.button
                    onClick={() => setIsContactFormOpen(true)}
                    className="px-6 sm:px-8 py-3 sm:py-4 rounded-2xl text-white font-semibold text-base sm:text-lg shadow-lg transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3 relative overflow-hidden w-full sm:w-auto"
                    style={{
                      background: theme.gradients.primary,
                      boxShadow: theme.shadows.lg
                    }}
                    whileHover={{
                      scale: 1.05,
                      y: -4,
                      boxShadow: theme.shadows.xl
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Get Free demo
                  </motion.button>

                  <motion.button
                    onClick={() => setIsYouTubeVideoOpen(true)}
                    className="px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-semibold text-base sm:text-lg border-2 backdrop-blur-md transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3 relative overflow-hidden group w-full sm:w-auto"
                    style={{
                      borderColor: theme.primary,
                      color: theme.primary,
                      background: theme.glass.light.background,
                      backdropFilter: theme.glass.light.backdropFilter
                    }}
                    whileHover={{
                      scale: 1.05,
                      y: -4,
                      borderColor: theme.accent,
                      color: theme.accent
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Watch Live in Action

                    {/* Hover sparkle effect */}
                    <motion.div
                      className="absolute inset-0 pointer-events-none"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    >
                      {[...Array(6)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-1 h-1 rounded-full"
                          style={{
                            backgroundColor: theme.accent,
                            top: `${20 + (i * 10)}%`,
                            left: `${10 + (i * 15)}%`
                          }}
                          animate={{
                            scale: [0, 1, 0],
                            opacity: [0, 1, 0]
                          }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            delay: i * 0.2,
                            ease: "easeInOut"
                          }}
                        />
                      ))}
                    </motion.div>
                  </motion.button>
                  <motion.button
                    onClick={() => setIsTVOpen(true)}
                    className="px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-semibold text-base sm:text-lg border-2 backdrop-blur-md transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3 relative overflow-hidden group w-full sm:w-auto"
                    style={{
                      borderColor: theme.primary,
                      color: theme.primary,
                      background: theme.glass.light.background,
                      backdropFilter: theme.glass.light.backdropFilter
                    }}
                    whileHover={{
                      scale: 1.05,
                      y: -4,
                      borderColor: theme.accent,
                      color: theme.accent
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Templates

                    {/* Hover sparkle effect */}
                    <motion.div
                      className="absolute inset-0 pointer-events-none"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    >
                      {[...Array(6)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-1 h-1 rounded-full"
                          style={{
                            backgroundColor: theme.accent,
                            top: `${20 + (i * 10)}%`,
                            left: `${10 + (i * 15)}%`
                          }}
                          animate={{
                            scale: [0, 1, 0],
                            opacity: [0, 1, 0]
                          }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            delay: i * 0.2,
                            ease: "easeInOut"
                          }}
                        />
                      ))}
                    </motion.div>
                  </motion.button>
                </motion.div>
              </div>

              {/* Right Side - Animated Image */}
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: 1.0,
                  duration: 1.2,
                  type: "spring",
                  stiffness: 80
                }}
                className="lg:col-span-3 relative h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px] mt-6 lg:mt-0"
              >
                <div className="absolute inset-0 rounded-3xl overflow-hidden">
                  <motion.div
                    className="absolute inset-0"
                    animate={{
                      scale: [1, 1.02, 1]
                    }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <motion.img
                      initial={{ scale: 1.2, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 1.4, duration: 1.5 }}
                      src="/images/banner.png"
                      alt="Banner"
                      className="absolute inset-0 w-full h-full object-cover rounded-3xl "
                      style={{
                        pointerEvents: 'auto',
                        filter: 'brightness(1.1) contrast(1.05)'
                      }}
                      onClick={() => setIsTVOpen(true)}
                      whileHover={{ scale: 1.02 }}
                    />
                  </motion.div>

                  <motion.div
                    className="absolute inset-0 opacity-30 rounded-3xl"
                    style={{
                      background: `linear-gradient(135deg, ${theme.primary}20 0%, transparent 50%, ${theme.accent}20 100%)`
                    }}
                    animate={{
                      opacity: [0.2, 0.4, 0.2]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />

                  {/* Click to watch overlay */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-3xl opacity-0 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                    onClick={() => setIsTVOpen(true)}
                  >
                    <motion.div
                      className="rounded-full p-4"
                      style={{
                        background: theme.glass.light.background,
                        backdropFilter: theme.glass.light.backdropFilter,
                        color: theme.colors.neutral[0]
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      animate={{
                        boxShadow: [
                          `0 0 20px ${theme.colors.neutral[0]}50`,
                          `0 0 40px ${theme.colors.neutral[0]}80`,
                          `0 0 20px ${theme.colors.neutral[0]}50`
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
                      ▶️ Watch Templates
                    </motion.div>
                  </motion.div>
                </div>

                {/* Floating TV preview indicator */}
                <div
                  className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 text-white text-xs sm:text-sm font-bold px-2 py-1 sm:px-3 sm:py-2 rounded-full shadow-lg cursor-pointer"
                  style={{ background: theme.primary }}
                  onClick={() => setIsTVOpen(true)}

                >
                  Live Templates
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Contact Button */}


      {/* TV Popup Component */}
      <InteractiveTVPopup
        isOpen={isTVOpen}
        onClose={() => setIsTVOpen(false)}
      />

      <ContactForm 
        isOpen={isContactFormOpen} 
        onClose={() => setIsContactFormOpen(false)} 
      />

      <YouTubeVideoPopup
        isOpen={isYouTubeVideoOpen}
        onClose={() => setIsYouTubeVideoOpen(false)}
        videoId="9D0ZsDuPYFQ"
      />

    </>
  );
}