import React from 'react';
import { motion } from 'framer-motion';
import { Shield, FileText, Users, AlertTriangle, Lock, Globe, Mail, Gavel, RefreshCw, MessageCircle, ArrowRight, CheckCircle, Sparkles } from 'lucide-react';
import { theme } from '../utils/theme';

const TermsConditions = () => {
  const sections = [
    {
      id: 'overview',
      title: 'Overview & Agreement',
      icon: FileText,
      image: '/images/termspolicy/overview.jpg',
      content: {
        text: 'This website is operated by Edusuite Solutions Private Limited. By visiting our site and/or purchasing something from us, you engage in our "Service" and agree to be bound by the following terms and conditions.',
        highlights: [
          'Terms are effective immediately upon access',
          'Continued use constitutes acceptance of changes',
          'Disagreement means discontinuation of service use'
        ]
      }
    },
    {
      id: 'store-terms',
      title: 'Online Store Terms',
      icon: Users,
      image: '/images/termspolicy/store.jpg',
      content: {
        text: 'You must be of legal age in your jurisdiction. Our products cannot be used for illegal or unauthorized purposes, and violations result in immediate service termination.',
        highlights: [
          'Legal age requirement in your region',
          'No illegal or unauthorized usage',
          'Copyright law compliance mandatory'
        ]
      }
    },
    {
      id: 'general-conditions',
      title: 'General Conditions',
      icon: Shield,
      image: '/images/termspolicy/conditions.jpg',
      content: {
        text: 'We reserve the right to refuse service to anyone. Your content may be transmitted over networks, with credit card information always encrypted for security.',
        highlights: [
          'Service refusal rights reserved',
          'Network transmission protocols',
          'Credit card encryption guaranteed'
        ]
      }
    },
    {
      id: 'accuracy-information',
      title: 'Information Accuracy',
      icon: AlertTriangle,
      image: '/images/termspolicy/information.jpg',
      content: {
        text: 'Information on our site may not always be current or complete. Material is for general reference and should not be the sole basis for important decisions.',
        highlights: [
          'Information currency not guaranteed',
          'Consult primary sources for decisions',
          'Content modification rights reserved'
        ]
      }
    },
    {
      id: 'service-modifications',
      title: 'Service Changes',
      icon: RefreshCw,
      image: '/images/termspolicy/modifications.jpg',
      content: {
        text: 'Prices and services can change without notice. We may modify or discontinue any service at any time without liability.',
        highlights: [
          'Price changes without notice',
          'Service modification rights',
          'No liability for discontinuation'
        ]
      }
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 100, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-transparent" id='terms'>
      {/* Dynamic Background - Aligned with Privacy Policy */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0"  />
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/4 -left-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-teal-200/30 to-teal-300/20 blur-3xl animate-pulse" />
          <div className="absolute bottom-1/3 -right-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-amber-200/30 to-amber-300/20 blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-2/3 left-1/2 w-64 h-64 rounded-full bg-gradient-to-r from-teal-200/40 to-amber-200/20 blur-3xl animate-pulse delay-2000" />
        </div>
      </div>

      {/* Hero Section - Curved & Dynamic */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative pt-32 pb-24 px-6"
      >
        <div className="max-w-7xl mx-auto text-center relative">

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-5xl lg:text-8xl font-bold mb-8 leading-tight"
          >
            <span className=" text-neutral-800 mb-2">Terms &</span>
            <span
              className=" text-transparent bg-clip-text"
              style={{ backgroundImage: theme.gradients.primary }}
            >
              {" "}  Conditions
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-2xl text-neutral-600 max-w-4xl mx-auto leading-relaxed mb-12"
          >
            Clear, transparent terms that protect both you and us while ensuring the best possible experience with UnderstandSalah
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white/70 backdrop-blur-lg border border-white/30 shadow-xl"
          >
            <Sparkles className="w-5 h-5" style={{ color: theme.primary }} />
            <span className="text-neutral-700 font-medium">Effective January 2025 • Updated for clarity</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Flowing Sections */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-200px" }}
        className="relative"
      >
        {sections.map((section, index) => {
          const IconComponent = section.icon;
          const isEven = index % 2 === 0;

          return (
            <motion.div
              key={section.id}
              variants={sectionVariants}
              className="relative py-24 px-6"
              style={{
                background: isEven
                  ? 'linear-gradient(135deg, rgba(236,253,245,0.4) 0%, rgba(255,255,255,0.6) 100%)'
                  : 'linear-gradient(135deg, rgba(255,251,235,0.4) 0%, rgba(255,255,255,0.3) 100%)'
              }}
            >
              {/* Curved Divider */}
              {index > 0 && (
                <div className="absolute top-0 left-0 w-full h-24">
                  <svg
                    viewBox="0 0 1440 120"
                    className="absolute bottom-0 w-full h-24"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id={`divider-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={isEven ? 'rgba(236,253,245,0.4)' : 'rgba(255,251,235,0.4)'} />
                        <stop offset="100%" stopColor={isEven ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.3)'} />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,120 C480,0 960,0 1440,120 L1440,0 L0,0 Z"
                      fill={`url(#divider-${index})`}
                    />
                  </svg>
                </div>
              )}

              <div className="max-w-7xl mx-auto">
                <div className={`grid lg:grid-cols-2 gap-16 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>

                  {/* Content */}
                  <div className={`space-y-8 ${!isEven ? 'lg:col-start-2' : ''}`}>
                    <div className="flex items-center gap-4 mb-6">
                      <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
                        style={{ background: theme.gradients.primary }}
                      >
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: theme.accent }}>
                        <span className="text-white font-bold text-sm">{index + 1}</span>
                      </div>
                    </div>

                    <h2
                      className="text-5xl lg:text-6xl font-bold text-neutral-800 leading-tight transition-colors duration-300"
                      onMouseEnter={(e) => e.target.style.color = theme.primary}
                      onMouseLeave={(e) => e.target.style.color = '#262626'}
                    >
                      {section.title}
                    </h2>

                    <p className="text-xl text-neutral-600 leading-relaxed">
                      {section.content.text}
                    </p>

                    {/* Flowing Highlights */}
                    <div className="space-y-4">
                      {section.content.highlights.map((highlight, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -30 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1, duration: 0.6 }}
                          className="flex items-start gap-4 p-6 rounded-3xl bg-white/60 backdrop-blur-sm border border-white/40 hover:bg-white/80 transition-all duration-300"
                        >
                          <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: theme.primary }} />
                          <span className="text-neutral-700 leading-relaxed font-medium">{highlight}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Image */}
                  <div className={`relative ${!isEven ? 'lg:col-start-1' : ''}`}>
                    <div className="relative overflow-hidden rounded-[3rem] shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-700">
                      <div
                        className="aspect-[4/3] bg-cover bg-center transform hover:scale-105 transition-transform duration-700"
                        style={{ backgroundImage: `url(${section.image})` }}
                      />
                      <div
                        className="absolute inset-0"
                        style={{ background: 'linear-gradient(135deg, rgba(13, 148, 136, 0.2) 0%, rgba(245, 158, 11, 0.2) 100%)' }}
                      />
                    </div>

                    {/* Floating Elements */}
                    <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-80 blur-xl"
                      style={{ background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.4) 0%, rgba(245, 158, 11, 0.5) 100%)' }} />
                    <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full opacity-60 blur-xl"
                      style={{ background: 'linear-gradient(135deg, rgba(13, 148, 136, 0.4) 0%, rgba(13, 148, 136, 0.5) 100%)' }} />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Contact Section - Organic Shape */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative py-32 px-6"
      >
        {/* Organic Background */}
        <div className="absolute inset-0">
          <svg viewBox="0 0 1440 400" className="absolute top-0 w-full h-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="contactGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(13, 148, 136, 0.1)" />
                <stop offset="100%" stopColor="rgba(245, 158, 11, 0.1)" />
              </linearGradient>
            </defs>
            <path
              d="M0,100 C240,50 480,150 720,100 C960,50 1200,150 1440,100 L1440,400 L0,400 Z"
              fill="url(#contactGradient)"
            />
          </svg>
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(236,253,245,0.5) 0%, rgba(255,251,235,0.5) 100%)' }} />
        </div>

        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <div
            className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-8 shadow-xl"
            style={{
              background: theme.gradients.primary,
              boxShadow: '0 20px 25px -5px rgba(13, 148, 136, 0.25)'
            }}
          >
            <Mail className="w-10 h-10 text-white" />
          </div>

          <h2 className="text-5xl lg:text-6xl font-bold text-neutral-800 mb-8">
            Questions About Our Terms?
          </h2>

          <p className="text-xl text-neutral-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            We're here to help clarify any questions you might have about our terms and conditions.
          </p>

          <motion.a
            href="mailto:support@understandquran.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-4 px-8 py-6 rounded-full text-white shadow-2xl transition-all duration-300 cursor-pointer"
            style={{
              background: theme.gradients.primary,
              boxShadow: '0 25px 50px -12px rgba(13, 148, 136, 0.25)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(245, 158, 11, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(13, 148, 136, 0.25)';
            }}
          >
            <Mail className="w-6 h-6" />
            <span className="text-sm">support@understandquran.com</span>
            <ArrowRight className="w-5 h-5" />
          </motion.a>
        </div>
      </motion.div>


    </section>
  );
};

export default TermsConditions;
