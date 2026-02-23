import React from 'react';
import { motion } from 'framer-motion';
import { theme } from '@/utils/theme';
import { Star, Users, Building2, Heart, Mail, Phone, ArrowRight, Sparkles } from 'lucide-react';

const PartnershipOpportunities = () => {
  const opportunities = [
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Distributors & Resellers",
      description: "Bring UnderstandSalah to your region and grow with us.",

    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community Leaders & Institutions",
      description: "Inspire others by adopting the solution in your Masjid or campus.",

    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Businessmen & Donors",
      description: "Contribute back to the community, while getting recognized for your support.",

    }
  ];

  return (
    <div className="relative overflow-hidden">

      <section className="relative py-32 ">
        <div className="max-w-7xl mx-auto">
          {/* Header with Image Integration */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >


              <h2
                className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
                style={{ color: theme.primary }}
              >
                Become a
                <span
                  className="block text-black"
                >
                  Partner
                </span>
                <span className="text-4xl md:text-5xl lg:text-6xl block mt-2">
                  in This Journey
                </span>
              </h2>

              <div className="space-y-6 text-xl leading-relaxed" style={{ color: theme.colors.neutral[700] }}>
                <p className="text-2xl font-medium">
                  UnderstandSalah is more than technology — it's a
                  <span
                    className="font-bold px-2 py-1 rounded-lg mx-2"
                    style={{
                      background: theme.gradients.light.accent,
                      color: 'black'
                    }}
                  >
                    mission
                  </span>
                  to revive the role of Masajid and institutions.
                </p>
                <motion.p
                  className="text-3xl font-bold"
                  style={{ color: theme.primary }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  We invite you to be part of this transformation. ✨
                </motion.p>
              </div>


            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative">
                <motion.div
                  className="absolute -inset-4 rounded-3xl blur-2xl opacity-50"
                  style={{ background: theme.gradients.primary }}
                  animate={{
                    scale: [1, 1.05, 1],
                    opacity: [0.3, 0.5, 0.3]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <img
                  src="/images/partner/partnership.jpg"
                  alt="Partnership Journey"
                  className="relative w-full h-auto rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-700"
                />
              </div>
            </motion.div>
          </div>

          {/* Opportunities Section - Modern Cards */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-20"
          >
            <div className="text-center mb-16">
              <motion.div
                className="inline-flex items-center gap-4 px-6 py-3  mb-8"
              >

                <h3
                  className="text-5xl md:text-7xl font-bold text-black"
                 
                >
                  Opportunities
                </h3>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {opportunities.map((opportunity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="group relative"
                >

                  {/* Icon */}
                  <motion.div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                    style={{
                      background: theme.gradients.primary,
                      color: theme.colors.neutral[0],
                      boxShadow: theme.shadows.lg
                    }}
                    whileHover={{ rotate: 10, scale: 1.1 }}
                  >
                    {opportunity.icon}
                  </motion.div>

                  {/* Content */}
                  <h4
                    className="text-2xl font-bold mb-4 leading-tight"
                    style={{ color: theme.primary }}
                  >
                    {opportunity.title}
                  </h4>
                  <p
                    className="text-lg leading-relaxed mb-6"
                    style={{ color: theme.colors.neutral[700] }}
                  >
                    {opportunity.description}
                  </p>

                  {/* Learn More Button */}
                  <motion.button
                    className="group/btn flex items-center gap-2 text-lg font-semibold"
                    style={{ color: theme.primary }}
                    whileHover={{ x: 5 }}
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </motion.button>


                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Section - Modern Design */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="relative"
          >
            <div
              className="relative p-12  overflow-hidden"
              
            >
              {/* Background Gradient */}
              <div
                className="absolute inset-0 opacity-10"
                style={{ background: theme.gradients.primaryAccent }}
              ></div>

              <div className="relative text-center">
                <motion.div
                  className="inline-block mb-8"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <h3
                    className="text-4xl md:text-5xl font-bold mb-4"
                    style={{ color: theme.primary }}
                  >
                     Ready to Partner?
                  </h3>
                  <p
                    className="text-xl"
                    style={{ color: theme.colors.neutral[600] }}
                  >
                    Let's create something amazing together!
                  </p>
                </motion.div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                  <motion.a
                    href="mailto:salah@understandquran.com"
                    className="group flex items-center gap-4 px-6 py-4 rounded-2xl font-bold text-md shadow-xl backdrop-blur-xl"
                    style={{
                      background: theme.gradients.primary,
                      color: theme.colors.neutral[0]
                    }}
                    whileHover={{
                      scale: 1.05,
                      y: -3,
                      boxShadow: theme.shadows['2xl']
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Mail className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                    <span>salah@understandquran.com</span>
                  </motion.a>

                  <motion.a
                    href="tel:+918897399399"
                    className="group flex items-center gap-4 px-4 py-4 rounded-2xl font-bold text-md shadow-xl backdrop-blur-xl"
                    style={{
                      background: theme.gradients.primary,
                      color: theme.colors.neutral[0]
                    }}
                    whileHover={{
                      scale: 1.05,
                      y: -3,
                      boxShadow: theme.shadows['2xl']
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Phone className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                    <span>+91 8897 399399</span>
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PartnershipOpportunities;