import React from 'react';
import { motion } from 'framer-motion';
import { theme } from '@/utils/theme';
import { CheckCircle, TrendingUp, Heart, Eye, Handshake, Mail, Phone, Shield, Award, Globe, Zap } from 'lucide-react';

const WhyPartner: React.FC = () => {
  const benefits = [
    {
      icon: <Award className="w-8 h-8" />,
      title: "Unique solution:",
      description: "First-of-its-kind engagement platform for Masajid & schools.",
      color: "from-teal-500 to-cyan-600",
      bgGradient: "from-teal-50 to-cyan-50"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Growing demand:",
      description: "Communities worldwide are seeking smarter ways to connect youth to Salah.",
      color: "from-green-500 to-emerald-600",
      bgGradient: "from-green-50 to-emerald-50"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Sadaqah Jariyah opportunity:",
      description: "Ongoing reward by enabling Qur'an understanding daily.",
      color: "from-pink-500 to-red-600",
      bgGradient: "from-pink-50 to-red-50"
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Brand visibility:",
      description: "Sponsors and business contributors can have their names featured on digital boards/screens, ensuring goodwill and recognition.",
      color: "from-orange-500 to-yellow-600",
      bgGradient: "from-orange-50 to-yellow-50"
    },
    {
      icon: <Handshake className="w-8 h-8" />,
      title: "Win–Win:",
      description: "Communities benefit, businesses are noticed, and both earn barakah.",
      color: "from-blue-500 to-purple-600",
      bgGradient: "from-blue-50 to-purple-50"
    }
  ];

  return (
    <div className="relative overflow-hidden">
     

      <section className="relative py-32 ">
        <div className="max-w-7xl mx-auto">

          {/* Header Section with Image */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">

            {/* Left - Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative order-2 lg:order-1"
            >
              <div className="relative">
                <motion.div
                  className="absolute -inset-6 rounded-3xl blur-2xl opacity-30"
                  style={{ background: theme.gradients.primary }}
                  animate={{
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />

                <div className="">
                  <motion.img
                    src="/images/partner/why_partner.jpg"
                    alt="Masjid Partnership"
                    className="w-full h-full object-cover rounded-2xl shadow-xl"
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  />

                </div>

              </div>
            </motion.div>

            {/* Right - Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8 order-1 lg:order-2"
            >


              <h2
                className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
                style={{ color: theme.primary }}
              >
                Why
                <span
                  className="block bg-clip-text text-black "
                  // style={{ backgroundImage: theme.gradients.accent }}
                >
                  Partner
                </span>
                <span className="text-4xl md:text-5xl lg:text-6xl block mt-2">
                  With Us?
                </span>
              </h2>

              <p
                className="text-2xl font-medium leading-relaxed"
                style={{ color: theme.colors.neutral[700] }}
              >
                Join a revolutionary platform that's transforming Islamic education worldwide.
                <span
                  className="font-bold px-2 py-1 rounded-lg ml-2"
                  style={{
                    background: theme.gradients.light.accent,
                  
                  }}
                >
                  Be part of the change.
                </span>
              </p>
            </motion.div>
          </div>

          {/* Benefits Grid - Modern Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="group relative"
              >
                <div
                  className={`relative p-8 rounded-3xl backdrop-blur-xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-700 transform group-hover:scale-105 group-hover:-translate-y-2 overflow-hidden bg-gradient-to-br ${benefit.bgGradient}`}
                >
                  {/* Animated Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-white/20 to-transparent"></div>

                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-r ${benefit.color} shadow-lg`}
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="text-white">
                      {benefit.icon}
                    </div>
                  </motion.div>

                  {/* Content */}
                  <div className="relative z-10">
                    <h4
                      className="text-xl font-bold mb-4"
                      style={{ color: theme.primary }}
                    >
                      {benefit.title}
                    </h4>
                    <p
                      className="text-lg leading-relaxed"
                      style={{ color: theme.colors.neutral[700] }}
                    >
                      {benefit.description}
                    </p>
                  </div>

                  {/* Hover Effect - Shine */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Contact Section - Ultra Modern Design */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="relative"
          >
            <div className="relative overflow-hidden">
              {/* Background with mesh gradient */}
              <div
                className="absolute inset-0 rounded-3xl"
               
              />

              <motion.div
                className="relative p-16  "
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
              

                <div className="relative text-center">
                  <motion.div
                    className="inline-flex items-center gap-4 px-8 py-4 rounded-full mb-8"
                    style={{
                      background: theme.gradients.glass,
                      
                    }}
                    whileHover={{ scale: 1.05, y: -2 }}
                  >
                    
                    <h3
                      className="text-3xl md:text-4xl font-bold"
                      style={{ color: theme.primary }}
                    >
                      Ready to Transform Together?
                    </h3>
                  </motion.div>

                  <p
                    className="text-xl mb-10 max-w-2xl mx-auto"
                    style={{ color: theme.colors.neutral[600] }}
                  >
                    Join thousands of organizations worldwide in revolutionizing Islamic education.
                    Let's create lasting impact together! ✨
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                    <motion.a
                      href="mailto:salah@understandquran.com"
                      className="group flex items-center gap-4 px-6 py-5 rounded-2xl font-bold text-md shadow-2xl backdrop-blur-xl relative overflow-hidden"
                      style={{
                        background: 'linear-gradient(135deg, #0a7c6a 0%, #064e3b 100%)',
                        color: theme.colors.neutral[0]
                      }}
                      whileHover={{
                        scale: 1.05,
                        y: -5,
                        boxShadow: '0 25px 50px -12px rgba(10, 124, 106, 0.4)'
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {/* Button background effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                      <Mail className="w-6 h-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300" />
                      <span>salah@understandquran.com</span>
                    </motion.a>

                    <motion.a
                      href="tel:+918897399399"
                      className="group flex items-center gap-4 px-4 py-5 rounded-2xl font-bold text-md shadow-2xl backdrop-blur-xl relative overflow-hidden"
                      style={{
                        backgroundColor: theme.primary,
                        color: theme.colors.neutral[0]
                      }}
                      whileHover={{
                        scale: 1.05,
                        y: -5,
                       boxShadow: '0 25px 50px -12px rgba(10, 124, 106, 0.4)'
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {/* Button background effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                      <Phone className="w-6 h-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300" />
                      <span>+91 8897 399399</span>
                    </motion.a>
                  </div>

                  {/* Additional CTA */}
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="text-sm mt-8"
                    style={{ color: theme.colors.neutral[500] }}
                  >
                    Response within 24 hours • Free consultation • Global partnerships available
                  </motion.p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default WhyPartner;