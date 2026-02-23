import React from 'react';
import { motion } from 'framer-motion';

const YouthFocus = () => {
  const challenges = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      title: "Digital Distractions",
      description: "Modern youth face constant digital stimulation, making traditional teaching methods less effective.",
      stat: "78% of youth report difficulty concentrating during prayers"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9" />
        </svg>
      ),
      title: "Language Barriers",
      description: "Many young Muslims don't speak Arabic fluently, creating disconnect from prayer meanings.",
      stat: "65% struggle with Arabic comprehension"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "Peer Influence",
      description: "Social pressures and secular environments can weaken religious commitment among youth.",
      stat: "42% report feeling disconnected from Islamic practices"
    }
  ];

  const solutions = [
    {
      title: "Interactive Learning",
      description: "Gamified educational experiences that engage young minds while teaching Islamic principles.",
      icon: "🎮"
    },
    {
      title: "Visual Translation",
      description: "Real-time, contextual translations that appear during prayers, making meaning instantly accessible.",
      icon: "👁️"
    },
    {
      title: "Community Building",
      description: "Creating spaces where youth can learn together and support each other's spiritual growth.",
      icon: "🤝"
    },
    {
      title: "Modern Technology",
      description: "Using familiar technology interfaces to make Islamic education more relatable and engaging.",
      icon: "📱"
    }
  ];

  return (
    <section id="youth-focus" className="py-20 px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-indigo-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232563eb' fill-opacity='0.1'%3E%3Cpath d='M30 0L45 15L30 30L15 15z'/%3E%3Cpath d='M30 30L45 45L30 60L15 45z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Why <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Kids and Youth</span> Must Be Addressed?
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            The future of our Ummah depends on nurturing the next generation's connection to Islam through modern, engaging educational approaches
          </p>
        </motion.div>

        {/* Challenges Section */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Current Challenges</h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Understanding the obstacles young Muslims face is crucial for developing effective solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {challenges.map((challenge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-red-100 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center text-white mb-6 shadow-lg">
                  {challenge.icon}
                </div>
                
                <h4 className="text-xl font-semibold text-gray-900 mb-4">{challenge.title}</h4>
                <p className="text-gray-600 mb-6 leading-relaxed">{challenge.description}</p>
                
                <div className="text-sm font-semibold text-red-600 bg-red-50 px-4 py-2 rounded-xl inline-block">
                  {challenge.stat}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Solutions Section */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Solution Approach</h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              UnderstandSalah addresses these challenges with innovative, youth-focused educational technology
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className="text-4xl mb-4">{solution.icon}</div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">{solution.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{solution.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          <div className="text-center p-8 rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-xl">
            <div className="text-4xl font-bold mb-2">89%</div>
            <div className="text-blue-100">Youth prefer visual learning</div>
          </div>
          <div className="text-center p-8 rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-xl">
            <div className="text-4xl font-bold mb-2">73%</div>
            <div className="text-indigo-100">Want interactive religious education</div>
          </div>
          <div className="text-center p-8 rounded-3xl bg-gradient-to-br from-purple-500 to-pink-600 text-white shadow-xl">
            <div className="text-4xl font-bold mb-2">95%</div>
            <div className="text-purple-100">Better engagement with technology</div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="p-12 rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-white/5"></div>
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-6">Invest in the Future of our Ummah</h3>
              <p className="text-blue-100 mb-8 max-w-3xl mx-auto text-lg leading-relaxed">
                Every young Muslim who connects meaningfully with their prayers today becomes a pillar of faith for tomorrow. 
                UnderstandSalah makes this connection possible through innovative, respectful technology.
              </p>
              <button className="px-8 py-4 bg-white text-blue-600 rounded-2xl font-semibold hover:bg-gray-50 transition-colors duration-300 shadow-lg">
                Learn How We Help Youth
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default YouthFocus;