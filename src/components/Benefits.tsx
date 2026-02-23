import React from 'react';
import { motion } from 'framer-motion';
import { theme } from '../utils/theme';
import { CheckCircle, Star, Users, TrendingUp, Clock, Globe } from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: <CheckCircle className="w-8 h-8" />
      title: "Instant Understanding",
      description: "Real-time translations appear contextually during prayers, enhancing spiritual connection and comprehension.",
      stats: "98% comprehension improvement"
    },
    {
      icon: <Users className="w-8 h-8" />
      title: "Community Engagement",
      description: "Foster deeper connections within the community through shared learning experiences and discussions.",
      stats: "75% increase in community participation"
    },
    {
      icon: <Star className="w-8 h-8" />
      title: "Educational Excellence",
      description: "Access to comprehensive Islamic educational content designed by scholars and educators.",
      stats: "500+ verified educational modules"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />
      title: "Easy Implementation",
      description: "Simple installation process with minimal disruption to existing Masjid operations and activities.",
      stats: "24-hour setup time"
    },
    {
      icon: <Clock className="w-8 h-8" />
      title: "Time-Optimized Learning",
      description: "Educational content is perfectly timed to prayer schedules, maximizing learning opportunities.",
      stats: "5x more effective learning time"
    },
    {
      icon: <Globe className="w-8 h-8" />
      title: "Global Accessibility",
      description: "Multi-language support ensuring accessibility for diverse communities worldwide.",
      stats: "15+ languages supported"
    }
  ];

  return (
    <section id="benefits" className="py-32 px-6 lg:px-8 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0"  />
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-1/4 -left-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-teal-200/30 to-teal-300/20 blur-3xl"
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-1/3 -right-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-amber-200/30 to-amber-300/20 blur-3xl"
            animate={{
              x: [0, -100, 0],
              y: [0, 50, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 5
            }}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl lg:text-6xl font-bold text-neutral-800 mb-8 leading-tight">
            Benefits at a{" "}
            <span 
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: theme.gradients.primary }}
            >
              Glance
            </span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-4xl mx-auto leading-relaxed">
            Discover how UnderstandSalah transforms traditional prayer spaces into dynamic centers of worship and learning
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group p-10 rounded-4xl bg-white/60 backdrop-blur-md border border-white/30 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 hover:scale-105"
            >
              <div 
                className="w-20 h-20 rounded-3xl flex items-center justify-center text-white mb-8 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-2xl"
                style={{ background: theme.gradients.primary }}
              >
                {benefit.icon}
              </div>
              
              <h3 
                className="text-2xl font-bold text-neutral-800 mb-6 group-hover:transition-colors duration-300"
                style={{
                  color: 'inherit'
                }}
                onMouseEnter={(e) => e.target.style.color = theme.primary}
                onMouseLeave={(e) => e.target.style.color = 'inherit'}
              >
                {benefit.title}
              </h3>
              
              <p className="text-neutral-600 mb-8 leading-relaxed text-lg">
                {benefit.description}
              </p>
              
              <div className="pt-6 border-t" style={{ borderColor: `${theme.primary}20` }}>
                <div 
                  className="text-base font-bold px-6 py-3 rounded-2xl inline-block shadow-lg"
                  style={{ 
                    color: theme.primary,
                    backgroundColor: `${theme.primary}10`,
                    border: `1px solid ${theme.primary}20`
                  }}
                >
                  {benefit.stats}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Enhanced Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >
          <div 
            className="p-12 rounded-4xl shadow-3xl relative overflow-hidden backdrop-blur-md border"
            style={{ 
              background: theme.gradients.primary,
              borderColor: `${theme.primary}20`
            }}
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div 
                className="absolute inset-0 rounded-4xl"
                style={{
                  backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.8) 1px, transparent 0)`,
                  backgroundSize: '30px 30px'
                }}
              />
            </div>
            
            <div className="relative z-10 text-white">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white/20 backdrop-blur-md mb-8 shadow-2xl"
              >
                <CheckCircle className="w-12 h-12 text-white" />
              </motion.div>
              
              <h3 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                Ready to Transform Your Masjid?
              </h3>
              
              <p className="text-xl mb-10 max-w-3xl mx-auto leading-relaxed opacity-95">
                Join hundreds of Islamic institutions worldwide who have already revolutionized 
                their prayer and learning experience with UnderstandSalah.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-12 py-5 bg-white text-neutral-800 rounded-3xl font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center gap-3"
                >
                  <CheckCircle className="w-6 h-6" />
                  Schedule Demo
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-12 py-5 bg-white/10 text-white border-2 border-white/30 rounded-3xl font-bold text-lg backdrop-blur-md hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-3"
                >
                  <Star className="w-6 h-6" />
                  Learn More
                </motion.button>
              </div>
            </div>
            
            {/* Floating Elements */}
            <motion.div
              className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/10 blur-xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-white/5 blur-2xl"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.5, 0.2]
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
    </section>
  );
};

export default Benefits;