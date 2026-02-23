import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { whatIsUnderstandSalah } from '@/data/pages/product';
import { theme } from '@/utils/theme';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';

const ProductOverview = () => {
  const { hero, features, statistics, useCases, devicePreview, images } = whatIsUnderstandSalah;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Auto-cycle through images
  useEffect(() => {
    if (images && images.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [images]);

  // Keyboard navigation for fullscreen
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (isFullscreen) {
        if (e.key === 'Escape') closeFullscreen();
        if (e.key === 'ArrowLeft') prevImage();
        if (e.key === 'ArrowRight') nextImage();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isFullscreen, images]);

  const openFullscreen = () => {
    setIsFullscreen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeFullscreen = () => {
    setIsFullscreen(false);
    document.body.style.overflow = 'unset';
  };

  const nextImage = () => {
    if (images && images.length > 0) {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }
  };

  const prevImage = () => {
    if (images && images.length > 0) {
      setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  return (

    <section className="py-20 px-6 lg:px-8  relative overflow-hidden " >


      <div className="max-w-7xl mx-auto relative z-10 mt-16 ">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-7xl font-bold text-gray-900 mb-6">
            {hero.title.prefix} <span 
            style={{ color: theme.primary }}
            >{hero.title.highlight}</span>{" "}{hero.title.suffix}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {hero.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="grid gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="grid grid-cols-[auto_1fr] gap-5 items-start"
                >
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg mt-1 flex-shrink-0"
                    style={{ background: theme.gradients.primary }}
                  >
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {feature.id === 'real-time-translations' && (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      )}
                      {feature.id === 'interactive-learning' && (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h8m-10 5a7 7 0 1114 0H3z" />
                      )}
                      {feature.id === 'community-bonds' && (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                      )}
                      {feature.id === 'knowledge-hub' && (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                      )}
                    </svg>
                  </div>
                  <div className="min-h-[100px] flex flex-col justify-start py-1">
                    <h3 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-3 leading-snug">{feature.heading}</h3>
                    <p className="text-gray-600 leading-relaxed text-base lg:text-lg">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Visual - Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-gray-900 to-gray-800">
              <div className="aspect-[7/4] p-3">
                {images && images.length > 0 ? (
                  <div className="relative h-full rounded-2xl overflow-hidden group cursor-pointer" onClick={openFullscreen}>
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={currentImageIndex}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.5 }}
                        src={images[currentImageIndex]}
                        alt={`${devicePreview.title} - Image ${currentImageIndex + 1}`}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.parentElement.querySelector('.fallback-placeholder').style.display = 'flex';
                        }}
                      />
                    </AnimatePresence>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {/* Fullscreen icon */}
                      <div className="absolute top-4 right-4">
                        <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/20">
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </div>
                      </div>

                      {/* Click to view text */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="text-white">
                          <h3 className="text-lg font-semibold">{devicePreview.title}</h3>
                          <p className="text-white/90 text-sm">{devicePreview.subtitle}</p>
                          <p className="text-white/70 text-xs mt-1">Click to view fullscreen</p>
                        </div>
                      </div>
                    </div>

                    {/* Navigation arrows */}
                    {images.length > 1 && (
                      <>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            prevImage();
                          }}
                          className="absolute left-3 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/30 border border-white/20"
                        >
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                          </svg>
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            nextImage();
                          }}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/30 border border-white/20"
                        >
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </>
                    )}

                    {/* Image indicators */}
                    {images.length > 1 && (
                      <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2">
                        <div className="flex space-x-2 bg-black/40 backdrop-blur-sm rounded-full px-3 py-2 border border-white/20">
                          {images.map((_, index) => (
                            <button
                              key={index}
                              onClick={(e) => {
                                e.stopPropagation();
                                setCurrentImageIndex(index);
                              }}
                              className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentImageIndex
                                ? 'bg-white scale-125'
                                : 'bg-white/50 hover:bg-white/75'
                                }`}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Fallback placeholder */}
                    <div className="fallback-placeholder h-full rounded-2xl flex items-center justify-center hidden" style={{ background: `linear-gradient(to bottom right, ${theme.primary}33, ${theme.primaryDark}33)` }}>
                      <div className="text-center text-white space-y-4">
                        <div className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center shadow-lg" style={{ background: theme.gradients.primary }}>
                          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <h3 className="text-xl font-semibold">{devicePreview.title}</h3>
                        <p className="text-white/70">{devicePreview.subtitle}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-full rounded-2xl flex items-center justify-center" style={{ background: `linear-gradient(to bottom right, ${theme.primary}33, ${theme.primaryDark}33)` }}>
                    <div className="text-center text-white space-y-4">
                      <div className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center shadow-lg" style={{ background: theme.gradients.primary }}>
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-semibold">{devicePreview.title}</h3>
                      <p className="text-white/70">{devicePreview.subtitle}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full blur-2xl opacity-20" style={{ background: `linear-gradient(to bottom right, ${theme.primaryLight}, ${theme.primary})` }}></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full blur-2xl opacity-20" style={{ background: `linear-gradient(to bottom right, ${theme.primary}, ${theme.primaryLight})` }}></div>
            </div>
          </motion.div>
        </div>

        {/* Key Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {statistics.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-8 rounded-3xl bg-white/50 backdrop-blur-sm shadow-lg"
              >
                <div className="text-3xl font-bold mb-2" style={{ color: theme.primary }}>{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>


      {/* Fullscreen Modal */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center"
            onClick={closeFullscreen}
          >
            <div className="relative w-full h-full max-w-6xl max-h-full p-6 flex items-center justify-center">
              <motion.img
                key={`fullscreen-${currentImageIndex}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                src={images[currentImageIndex]}
                alt={`${devicePreview.title} - Image ${currentImageIndex + 1}`}
                className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              />

              {/* Close button */}
              <button
                onClick={closeFullscreen}
                className="absolute top-6 right-6 w-12 h-12 rounded-xl bg-black/60 backdrop-blur-sm flex items-center justify-center hover:bg-black/80 transition-colors border border-white/20"
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Navigation arrows for fullscreen */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      prevImage();
                    }}
                    className="absolute left-6 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-xl bg-black/60 backdrop-blur-sm flex items-center justify-center hover:bg-black/80 transition-colors border border-white/20"
                  >
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      nextImage();
                    }}
                    className="absolute right-6 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-xl bg-black/60 backdrop-blur-sm flex items-center justify-center hover:bg-black/80 transition-colors border border-white/20"
                  >
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}

              {/* Image counter and info */}
              <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2">
                <div className="bg-black/60 backdrop-blur-sm rounded-2xl px-6 py-3 text-white text-center border border-white/20">
                  <div className="text-sm font-medium">{devicePreview.title}</div>
                  <div className="text-xs text-white/80 mt-1">
                    Image {currentImageIndex + 1} of {images.length}
                  </div>
                </div>
              </div>

              {/* Thumbnail strip at bottom */}
              {images.length > 1 && (
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex justify-center space-x-2 bg-black/40 backdrop-blur-sm rounded-2xl p-3 border border-white/20">
                    {images.map((image, index) => (
                      <button
                        key={index}
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentImageIndex(index);
                        }}
                        className={`w-16 h-12 rounded-lg overflow-hidden transition-all duration-300 ${index === currentImageIndex
                          ? 'ring-2 ring-white scale-110'
                          : 'opacity-70 hover:opacity-100 hover:scale-105'
                          }`}
                      >
                        <img
                          src={image}
                          alt={`Thumbnail ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

// ProductPreview Component for Home Page with Enhanced Design
export const ProductPreview = ({ onNavigate }) => {
  const { hero, features, statistics, devicePreview, images } = whatIsUnderstandSalah;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-cycle through images with enhanced timing
  useEffect(() => {
    if (images && images.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
      }, 3000); // Enhanced timing
      return () => clearInterval(interval);
    }
  }, [images]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      className="py-12 sm:py-16 md:py-20 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Enhanced Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >


          <h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-2"
            style={{
              background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.primary} 50%, ${theme.accent} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            {hero.title.prefix} <span className="inline-block">{hero.title.highlight}</span>
          </h2>
          <p
            className="text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto px-2"
            style={{ color: theme.colors.neutral[600] }}
          >
            {hero.description}
          </p>
        </motion.div>

        {/* Enhanced Preview Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}

          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          className="relative rounded-3xl overflow-hidden cursor-pointer group"
          style={{
            background: theme.glass.light.background,
            backdropFilter: theme.glass.light.backdropFilter,
            border: theme.glass.light.border,
            boxShadow: theme.shadows.xl
          }}
          onClick={onNavigate}
        >
          {/* Animated background gradient */}
          <motion.div
            className="absolute inset-0 opacity-5"

          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 p-4 sm:p-6 md:p-8 lg:p-12 relative z-10">
            {/* Enhanced Left Content */}
            <div className="space-y-6 sm:space-y-8">
              <div className="space-y-6">
                {features.slice(0, 3).map((feature, index) => (
                  <motion.div
                    key={feature.id}
                    className="flex items-start space-x-4 group/item"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <motion.div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center  flex-shrink-0"
                      style={{ background: theme.gradients.primary }}
                    // whileHover={{ scale: 1.1, rotate: 5 }}
                    // transition={{ duration: 0.2 }}
                    >
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {feature.id === 'real-time-translations' && (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        )}
                        {feature.id === 'interactive-learning' && (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h8m-10 5a7 7 0 1114 0H3z" />
                        )}
                        {feature.id === 'community-bonds' && (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                        )}
                      </svg>
                    </motion.div>
                    <div className="flex-1 min-w-0">
                      <h3
                        className="font-bold text-lg mb-2 "
                        style={{ color: theme.colors.neutral[900] }}
                      >
                        {feature.heading}
                      </h3>
                      <p
                        className="text-base leading-relaxed"
                        style={{ color: theme.colors.neutral[600] }}
                      >
                        {feature.description.substring(0, 80)}...
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Enhanced Statistics */}
              <motion.div
                className="flex justify-between pt-6 border-t"
                style={{ borderColor: `${theme.primary}20` }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                viewport={{ once: true }}
              >
                {statistics.map((stat, index) => (
                  <motion.div
                    key={index}
                    className="text-center"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <motion.div
                      className="text-2xl lg:text-3xl font-bold mb-1"
                      style={{ color: theme.primary }}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.8 + index * 0.1, type: "spring" }}
                      viewport={{ once: true }}
                    >
                      {stat.value}
                    </motion.div>
                    <div
                      className="text-sm font-medium"
                      style={{ color: theme.colors.neutral[600] }}
                    >
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Enhanced Right Visual */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <div
                className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[3/1.8]"
                style={{
                  background: `linear-gradient(135deg, ${theme.colors.neutral[800]} 0%, ${theme.colors.neutral[700]} 100%)`
                }}
              >
                {/* Enhanced image container */}
                <div className="relative h-full p-2">
                  {images && images.length > 0 ? (
                    <div className="relative h-full rounded-xl overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={currentImageIndex}
                          initial={{ opacity: 0, scale: 1.1, rotateY: 10 }}
                          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                          exit={{ opacity: 0, scale: 0.9, rotateY: -10 }}
                          transition={{ duration: 0.6, ease: "easeInOut" }}
                          src={images[currentImageIndex]}
                          alt={`${devicePreview.title} - Image ${currentImageIndex + 1}`}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.parentElement.querySelector('.fallback-placeholder').style.display = 'flex';
                          }}
                        />
                      </AnimatePresence>

                      {/* Enhanced image indicators */}
                      {images.length > 1 && (
                        <motion.div
                          className="absolute bottom-4 left-1/2 transform -translate-x-1/2"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1 }}
                        >
                          <div
                            className="flex space-x-2 px-4 py-2 rounded-full border"
                            style={{
                              background: theme.glass.dark.background,
                              backdropFilter: theme.glass.dark.backdropFilter,
                              border: theme.glass.dark.border
                            }}
                          >
                            {images.map((_, index) => (
                              <motion.div
                                key={index}
                                className="w-2 h-2 rounded-full transition-all duration-300"
                                style={{
                                  backgroundColor: index === currentImageIndex ? theme.colors.neutral[0] : `${theme.colors.neutral[0]}50`
                                }}
                                animate={{
                                  scale: index === currentImageIndex ? [1, 1.3, 1] : 1
                                }}
                                transition={{
                                  duration: 1,
                                  repeat: index === currentImageIndex ? Infinity : 0,
                                  ease: "easeInOut"
                                }}
                              />
                            ))}
                          </div>
                        </motion.div>
                      )}

                      {/* Progress bar */}
                      <motion.div
                        className="absolute top-4 left-4 right-4 h-1 rounded-full overflow-hidden"
                        style={{ backgroundColor: `${theme.colors.neutral[0]}20` }}
                      >
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: theme.colors.neutral[0] }}
                          initial={{ width: '0%' }}
                          animate={{ width: '100%' }}
                          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                          key={currentImageIndex}
                        />
                      </motion.div>

                      {/* Fallback placeholder */}
                      <div
                        className="fallback-placeholder h-full rounded-xl flex items-center justify-center hidden"
                        style={{ background: `linear-gradient(135deg, ${theme.primary}30, ${theme.primaryDark}30)` }}
                      >
                        <div className="text-center text-white space-y-4">
                          <motion.div
                            className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center shadow-lg"
                            style={{ background: theme.gradients.primary }}
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          >
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          </motion.div>
                          <h3 className="font-bold text-lg">{devicePreview.title}</h3>
                          <p className="text-white/80">{devicePreview.subtitle}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center rounded-xl"
                      style={{ background: `linear-gradient(135deg, ${theme.primary}30, ${theme.primaryDark}30)` }}
                    >
                      <div className="text-center text-white space-y-4">
                        <motion.div
                          className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center shadow-lg"
                          style={{ background: theme.gradients.primary }}
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        >
                          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </motion.div>
                        <h3 className="font-bold text-lg">{devicePreview.title}</h3>
                        <p className="text-white/80">{devicePreview.subtitle}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Decorative floating elements */}
                <motion.div
                  className="absolute -top-4 -right-4 w-16 h-16 rounded-full blur-xl opacity-40"
                  style={{ background: theme.accent }}
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.4, 0.6, 0.4]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <motion.div
                  className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full blur-xl opacity-30"
                  style={{ background: theme.primaryLight }}
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.3, 0.5, 0.3]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                />
              </div>
            </motion.div>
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
                Explore Complete Product Details
              </span>
              <motion.svg
                className="w-12 h-12"
                style={{ color: theme.primary }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <FiArrowRight />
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
              width: `${200 + i * 100}px`,
              height: `${200 + i * 100}px`,
              left: `${20 + i * 30}%`,
              top: `${10 + i * 20}%`
            }}
            animate={{
              y: [0, -50, 0],
              x: [0, 30, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1
            }}
          />
        ))}
      </div>
    </motion.section>
  );
};

export default ProductOverview;