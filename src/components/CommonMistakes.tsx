import React from 'react';
import { motion } from 'framer-motion';

const CommonMistakes = () => {
  const mistakes = [
    {
      category: "Pronunciation & Recitation",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
        </svg>
      ),
      mistakes: [
        "Rushing through verses without proper pronunciation",
        "Not observing tajweed rules",
        "Mixing up similar-sounding Arabic words",
        "Skipping short pauses (waqf) between verses"
      ],
      solution: "Real-time pronunciation guidance with audio feedback and visual tajweed indicators"
    },
    {
      category: "Physical Postures",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      mistakes: [
        "Incorrect qibla direction",
        "Improper hand placement during standing",
        "Not maintaining straight back in ruku",
        "Incomplete prostration positions"
      ],
      solution: "Visual guides and posture corrections with step-by-step demonstrations"
    },
    {
      category: "Mental Focus",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      mistakes: [
        "Mind wandering during prayer",
        "Not understanding what is being recited",
        "Mechanical recitation without reflection",
        "Lack of emotional connection to verses"
      ],
      solution: "Contextual translations and mindfulness prompts to maintain spiritual focus"
    },
    {
      category: "Sequence & Timing",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      mistakes: [
        "Forgetting which rakat they are on",
        "Skipping or adding extra sunnah prayers",
        "Incorrect order of prayer components",
        "Not observing proper timing between movements"
      ],
      solution: "Smart tracking system with gentle reminders and progress indicators"
    }
  ];

  return (
    <section className="py-20 px-6 lg:px-8  relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
      </div>  <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23dc2626' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3Ccircle cx='30' cy='30' r='12'/%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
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
            Common <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-pink-600">Mistakes in Salah</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Understanding and correcting common prayer mistakes helps us perfect our worship and strengthen our connection with Allah
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {mistakes.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-red-100 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center text-white shadow-lg">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-semibold text-gray-900">{category.category}</h3>
              </div>

              <div className="space-y-4 mb-8">
                <h4 className="text-lg font-medium text-gray-800 mb-3">Common Issues:</h4>
                <ul className="space-y-3">
                  {category.mistakes.map((mistake, mistakeIndex) => (
                    <li key={mistakeIndex} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-600 leading-relaxed">{mistake}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100">
                <h4 className="text-lg font-medium text-green-800 mb-3 flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Our Solution:</span>
                </h4>
                <p className="text-green-700 leading-relaxed">{category.solution}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="text-center p-12 rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-white/5"></div>
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-6">Perfect Your Prayer, Perfect Your Connection</h3>
              <p className="text-emerald-100 mb-8 max-w-3xl mx-auto text-lg leading-relaxed">
                UnderstandSalah helps identify and correct these common mistakes through gentle guidance,
                educational content, and real-time feedback, ensuring your prayers are performed with excellence and devotion.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <div className="text-2xl font-bold mb-2">Real-time</div>
                  <div className="text-emerald-200">Mistake Detection</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold mb-2">Gentle</div>
                  <div className="text-emerald-200">Corrective Guidance</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold mb-2">Progressive</div>
                  <div className="text-emerald-200">Improvement Tracking</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CommonMistakes;