import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Database, UserCheck, Eye, CreditCard, Globe, Lock, Cookie, Calendar, Mail, Users, AlertCircle, ArrowRight, CheckCircle, Star, Sparkles } from 'lucide-react';
import { theme } from '../utils/theme';

const PrivacyPolicy = () => {
  const sections = [
    {
      id: 'information-collection',
      title: 'What We Collect',
      icon: Database,
      image: '/images/termspolicy/overview_.jpg',
      content: {
        text: 'We collect personal information during purchases and browsing to enhance your experience with our Islamic learning platform.',
        highlights: [
          'Personal details during purchase process',
          'Browser and device information for optimization',
          'Learning preferences and progress data'
        ]
      }
    },
    {
      id: 'consent',
      title: 'Your Consent Process',
      icon: UserCheck,
      image: '/images/termspolicy/consent.jpg',
      content: {
        text: 'We obtain clear consent for data collection and provide transparent opt-out mechanisms for all communications.',
        highlights: [
          'Clear consent for transaction data',
          'Express permission for marketing',
          'Easy withdrawal process anytime'
        ]
      }
    },
    {
      id: 'data-security',
      title: 'Security & Protection',
      icon: Lock,
      image: '/images/termspolicy/security.jpg',
      content: {
        text: 'Industry-leading security protocols protect your personal information with encryption and regular security audits.',
        highlights: [
          'End-to-end data encryption',
          'Regular security assessments',
          'Access controls and authentication'
        ]
      }
    },
    {
      id: 'payment-security',
      title: 'Payment Safety',
      icon: CreditCard,
      image: '/images/termspolicy/payment.jpg',
      content: {
        text: 'PayPal handles all payments securely. We never store your payment information on our servers.',
        highlights: [
          'PayPal secure payment processing',
          'No card data stored locally',
          'PCI-DSS compliance standards'
        ]
      }
    },
    {
      id: 'third-party',
      title: 'Third-Party Services',
      icon: Globe,
      image: '/images/termspolicy/third-party.jpg',
      content: {
        text: 'Third-party services collect only necessary data to function properly, each with their own privacy policies.',
        highlights: [
          'Limited data sharing with partners',
          'Independent privacy policies apply',
          'Transparent about all integrations'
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
    <section className="relative min-h-screen overflow-hidden" id='privacy'>
      {/* Dynamic Privacy-themed Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(236,253,245,0.3) 0%, rgba(255,251,235,0.2) 50%, rgba(250,250,250,1) 100%)' }} />
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/3 -right-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-teal-200/30 to-teal-300/20 blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 -left-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-amber-200/30 to-amber-300/20 blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full bg-gradient-to-r from-teal-200/40 to-amber-200/20 blur-3xl animate-pulse delay-2000" />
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
            className="text-7xl lg:text-8xl font-bold mb-8 leading-tight"
          >
            <span className=" text-neutral-800 mb-2">Privacy</span>
            <span
              className=" text-transparent bg-clip-text"
              style={{ backgroundImage: theme.gradients.primary }}
            >
              {" "} Policy
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-2xl text-neutral-600 max-w-4xl mx-auto leading-relaxed mb-12"
          >
            Your privacy matters deeply to us. Here's how we protect your personal information with transparency and Islamic ethical standards
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white/70 backdrop-blur-lg border border-white/30 shadow-xl"
          >
            <Star className="w-5 h-5" style={{ color: theme.primary }} />
            <span className="text-neutral-700 font-medium">GDPR Compliant • Islamic Ethics • January 2025</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Flowing Privacy Sections */}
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
                  ? 'linear-gradient(135deg, rgba(239,246,255,0.4) 0%, rgba(255,255,255,0.6) 100%)'
                  : 'linear-gradient(135deg, rgba(248,250,252,0.4) 0%, rgba(255,255,255,0.3) 100%)'
              }}
            >
              {/* Organic Divider */}
              {index > 0 && (
                <div className="absolute top-0 left-0 w-full">
                  <svg
                    viewBox="0 0 1440 120"
                    className="w-full h-24"
                    preserveAspectRatio="none"
                  >
                    <path
                      d={`M0,120 C${360 + index * 120},${20 + index * 10} ${720 + index * 100},${40 + index * 15} 1440,120 L1440,0 L0,0 Z`}
                      fill={isEven ? 'rgba(239,246,255,0.4)' : 'rgba(248,250,252,0.4)'}
                    />
                  </svg>
                </div>
              )}

              <div className="max-w-7xl mx-auto relative z-10">
                <div className={`grid lg:grid-cols-2 gap-16 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>

                  {/* Content */}
                  <div className={`space-y-8 ${!isEven ? 'lg:col-start-2' : ''}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="flex items-center gap-4 mb-6"
                    >
                      <div
                        className="w-16 h-16 rounded-full flex items-center justify-center shadow-xl"
                        style={{
                          background: theme.gradients.primary,
                          boxShadow: '0 20px 25px -5px rgba(13, 148, 136, 0.2)'
                        }}
                      >
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.primary }} />
                        <div
                          className="w-4 h-4 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: theme.accent }}
                        >
                          <span className="text-white font-bold text-xs">{index + 1}</span>
                        </div>
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.primary }} />
                      </div>
                    </motion.div>

                    <motion.h2
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.4 }}
                      className="text-5xl lg:text-6xl font-bold text-neutral-800 leading-tight"
                    >
                      {section.title}
                    </motion.h2>

                    <motion.p
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.6 }}
                      className="text-xl text-neutral-600 leading-relaxed"
                    >
                      {section.content.text}
                    </motion.p>

                    {/* Flowing Highlights */}
                    <div className="space-y-4">
                      {section.content.highlights.map((highlight, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.15 + 0.8, duration: 0.6 }}
                          className="group"
                        >
                          <div className="flex items-start gap-4 p-6 rounded-3xl bg-white/70 backdrop-blur-sm border border-white/50 hover:bg-white/90 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                            <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" style={{ color: theme.primary }} />
                            <span className="text-neutral-700 leading-relaxed font-medium">{highlight}</span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Image with Organic Shape */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className={`relative ${!isEven ? 'lg:col-start-1' : ''}`}
                  >
                    <div className={`relative overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-700 ${index % 3 === 0 ? 'rounded-[4rem] rotate-1' :
                        index % 3 === 1 ? 'rounded-[3rem] -rotate-1' :
                          'rounded-[5rem] rotate-2'
                      } hover:rotate-0`}>
                      <div
                        className="aspect-[5/4] bg-cover bg-center"
                        style={{ backgroundImage: `url(${section.image})` }}
                      />
                      <div
                        className="absolute inset-0"
                        style={{ background: 'linear-gradient(135deg, rgba(13, 148, 136, 0.2) 0%, rgba(245, 158, 11, 0.2) 100%)' }}
                      />

                      {/* Privacy Badge */}
                      <div className="absolute top-6 right-6 px-4 py-2 rounded-full bg-white/90 backdrop-blur-sm border border-white/50 shadow-lg">
                        <div className="flex items-center gap-2">
                          <Shield className="w-4 h-4" style={{ color: theme.primary }} />
                          <span className="text-xs font-medium text-neutral-700">Protected</span>
                        </div>
                      </div>
                    </div>

                   
                  </motion.div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Privacy Rights Section - Organic Blob Shape */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative py-32 px-6"
      >
        {/* Organic Background Blob */}
        <div className="absolute inset-0">
          <svg viewBox="0 0 1440 800" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            <path
              d="M0,200 C200,100 400,300 600,200 C800,100 1000,300 1200,200 C1300,150 1400,250 1440,200 L1440,600 C1300,500 1200,600 1000,550 C800,500 600,600 400,550 C200,500 100,600 0,550 Z"
              fill="url(#privacyGradient)"
            />
          </svg>
          <defs>
            <linearGradient id="privacyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(13, 148, 136, 0.1)" />
              <stop offset="100%" stopColor="rgba(245, 158, 11, 0.1)" />
            </linearGradient>
          </defs>
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(236,253,245,0.5) 0%, rgba(255,251,235,0.5) 100%)' }} />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-8 shadow-xl"
              style={{
                background: theme.gradients.primary,
                boxShadow: '0 20px 25px -5px rgba(13, 148, 136, 0.25)'
              }}
            >
              <Mail className="w-10 h-10 text-white" />
            </motion.div>

            <h2 className="text-5xl lg:text-6xl font-bold text-neutral-800 mb-8">
              Your Privacy Rights
            </h2>

            <p className="text-xl text-neutral-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              You have complete control over your personal information. Here's how to exercise your privacy rights.
            </p>
          </div>

          {/* Rights Grid - Organic Layout */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              { icon: Eye, title: 'Access Data', desc: 'View all information we have about you' },
              { icon: Users, title: 'Correct Information', desc: 'Update or fix inaccurate personal data' },
              { icon: Lock, title: 'Delete Data', desc: 'Request complete removal of your information' },
              { icon: Shield, title: 'Withdraw Consent', desc: 'Stop data processing at any time' },
              { icon: Globe, title: 'Data Portability', desc: 'Export your data in standard formats' },
              { icon: AlertCircle, title: 'File Complaints', desc: 'Report privacy concerns or violations' }
            ].map((right, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="group"
              >
                <div className="p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-white/60 hover:bg-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                    style={{ background: theme.gradients.primary }}
                  >
                    <right.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-neutral-800 mb-2">{right.title}</h3>
                  <p className="text-neutral-600 text-sm leading-relaxed">{right.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Contact Button - Floating Design */}
          <div className="text-center">
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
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
            </motion.div>
          </div>
        </div>
      </motion.div>


    </section>
  );
};

export default PrivacyPolicy;
