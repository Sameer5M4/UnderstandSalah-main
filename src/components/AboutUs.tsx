import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, GraduationCap, Award, Globe, Heart, Star, Calendar, School, FileText, MapPin, Sparkles, ArrowRight, CheckCircle, Target } from 'lucide-react';
import { theme } from '../utils/theme';

const AboutUs = () => {
  const stats = [
    { icon: Users, value: '1M+', label: 'Learners' },
    { icon: GraduationCap, value: '10K+', label: 'Teachers' },
    { icon: Calendar, value: '25+', label: 'Years' },
    { icon: School, value: '5K+', label: 'Schools' },
    { icon: FileText, value: '150+', label: 'Publications' }
  ];

  const objectives = [
    'Present Qur\'an as interesting, easy and simple book',
    'Teach how to read the Qur\'an with grammar and to understand it',
    'Produce required course materials and design school-ready syllabus',
    'Short courses for busy people and businessmen',
    'Make learning easy using modern and scientific teaching methods'
  ];

  const locations = [
    { country: 'India', cities: ['Hyderabad', 'Bangalore', 'Delhi', 'Mumbai', 'Chennai', 'Calicut'] },
    { country: 'Saudi Arabia', cities: ['Riyadh', 'Jeddah', 'Dammam', 'Khobar', 'Jubail'] },
    { country: 'UAE', cities: ['Dubai', 'Sharjah', 'Abu Dhabi'] },
    { country: 'Others', cities: ['Bahrain', 'United States'] }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: { opacity: 1, y: 0, scale: 1 }
  };

  const [activeTab, setActiveTab] = useState('learn');

  return (
    <section className="relative min-h-screen overflow-hidden" id="about-us">
      {/* Dynamic Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(236,253,245,0.3) 0%, rgba(255,251,235,0.2) 50%, rgba(250,250,250,1) 100%)' }} />
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/4 -left-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-teal-200/30 to-teal-300/20 blur-3xl animate-pulse" />
          <div className="absolute bottom-1/3 -right-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-amber-200/30 to-amber-300/20 blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-2/3 left-1/2 w-64 h-64 rounded-full bg-gradient-to-r from-teal-200/40 to-amber-200/20 blur-3xl animate-pulse delay-2000" />
        </div>
      </div>

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative pt-32  px-6"
      >
        <div className="max-w-7xl mx-auto text-center relative">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-6xl lg:text-8xl font-bold mb-8 leading-tight"
          >
            <span className="text-neutral-800 mb-2">About</span>
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: theme.gradients.primary }}
            >
              {" "}Our Academy
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-2xl text-neutral-600 max-w-4xl mx-auto leading-relaxed mb-6"
          >
            Since 1998, we've been making Qur'anic learning simple, easy, and effective for millions of Muslims worldwide
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white/70 backdrop-blur-lg border border-white/30 shadow-xl"
          >
            <Sparkles className="w-5 h-5" style={{ color: theme.primary }} />
            <span className="text-neutral-700 font-medium">Trusted by 1M+ Learners • Since 1998</span>
          </motion.div>
        </div>
      </motion.div>

      {/* New About Us Intro Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative py-24 px-6"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side: Content */}
          <div className="space-y-8">
            <h2 className="text-4xl lg:text-5xl font-bold text-neutral-800 mb-6">
              Understand Al-Qur’an Academy
            </h2>
            <p className="text-lg text-neutral-600 leading-relaxed">
              www.understandquran.com was launched in 1998. Since then, we have constantly been striving to make learning the Qur’an simple, easy and effective by developing courses and related materials. Our level 1 course on understanding the Quran (50% of Qur’anic words) is being taught in almost 25 countries and is translated into 20 international languages. The syllabus is now implemented in more than 2000 schools.
            </p>
            <motion.a
              href="https://www.understandquran.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-white font-semibold shadow-lg transition-all duration-300"
              style={{
                background: theme.gradients.primary,
                boxShadow: '0 10px 20px -5px rgba(13, 148, 136, 0.25)'
              }}
            >
              <Globe className="w-5 h-5" />
              <span>Visit Our Website</span>
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </div>

          {/* Right Side: Logo Image */}
          <motion.div
            className="flex items-center justify-center p-8 "
            whileHover={{ scale: 1.05, rotate: 1 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div className="relative w-64 h-64">
              <img src="/images/uqa/logo.png" alt="Understand Al-Qur'an Academy Logo" className="w-full h-full object-contain" />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Stats Section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative py-24 px-6"

      >
        <div className="max-w-7xl mx-auto text-center">

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group p-8 rounded-3xl bg-white/60 backdrop-blur-md border border-white/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="mb-4">
                  <stat.icon className="w-12 h-12 mx-auto text-neutral-700 group-hover:scale-110 transition-transform duration-300" style={{ color: theme.primary }} />
                </div>
                <div className="text-4xl lg:text-5xl font-bold text-neutral-800 mb-2">{stat.value}</div>
                <div className="text-lg text-neutral-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Image Section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative py-24 px-6"
      >
        <div className="max-w-8xl mx-auto">
          <motion.img

            src="/images/uqa/glance.png"
            alt="Image of OK"
            className="w-full h-full "
            onError={(e) => {
              e.currentTarget.outerHTML = `
                <div class="w-full aspect-video bg-gradient-to-br from-neutral-100 to-neutral-200 flex flex-col items-center justify-center rounded-lg shadow-lg">
                  <div class="text-4xl mb-4">🖼️</div>
                  <div class="text-xl font-bold text-neutral-600">Image not available</div>
                </div>
              `;
            }}
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative py-24 px-6"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">


            <div className="relative">
              <div className="relative overflow-hidden rounded-[3rem] shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-700">
                <div
                  className="aspect-[4/3] bg-cover bg-center transform hover:scale-105 transition-transform duration-700"
                  style={{ backgroundImage: 'url(/images/uqa/vision.jpg)' }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(135deg, rgba(13, 148, 136, 0.2) 0%, rgba(245, 158, 11, 0.2) 100%)' }}
                />
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-5xl lg:text-6xl font-bold text-neutral-800 leading-tight">
                Vision
              </h2>
              <p className="text-xl text-neutral-600 leading-relaxed">
                To present Qur’an as the easiest the most interesting, the most relevant book for day-to-day activities as well as
                the most important book for success in this life as well as in the hereafter.              </p>

              {/* <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 border border-white/40">
                <div className="flex items-start gap-4">
                  <Award className="w-8 h-8 flex-shrink-0 mt-1" style={{ color: theme.primary }} />
                  <div>
                    <h3 className="text-xl font-bold text-neutral-800 mb-2">The Prophet's Guidance</h3>
                    <p className="text-neutral-600 leading-relaxed italic">
                      "The best of you is the one who learns the Qur'an and teaches it" - Bukhari
                    </p>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Mission Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative py-24 px-6"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">


              <h2 className="text-5xl lg:text-6xl font-bold text-neutral-800 leading-tight">
                Mission
              </h2>

              <p className="text-xl text-neutral-600 leading-relaxed">
                To develop easy and interesting methods for adults, teens, and children from schools and Madrassahs.
                To show the interesting aspects of the Qur’an.
                To show the relevance/solution/success.              </p>

              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 border border-white/40">
                <div className="flex items-start gap-4">
                  <Award className="w-8 h-8 flex-shrink-0 mt-1" style={{ color: theme.primary }} />
                  <div>
                    <h3 className="text-xl font-bold text-neutral-800 mb-2">The Prophet's Guidance</h3>
                    <p className="text-neutral-600 leading-relaxed italic">
                      "The best of you is the one who learns the Qur'an and teaches it" - Bukhari
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative overflow-hidden rounded-[3rem] shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-700">
                <div
                  className="aspect-[4/3] bg-cover bg-center transform hover:scale-105 transition-transform duration-700"
                  style={{ backgroundImage: 'url(/images/uqa/vision.jpg)' }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(135deg, rgba(13, 148, 136, 0.2) 0%, rgba(245, 158, 11, 0.2) 100%)' }}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Objectives Section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative py-24 px-6"
        style={{ background: 'linear-gradient(135deg, rgba(248,250,252,0.4) 0%, rgba(255,255,255,0.3) 100%)' }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Side: Image */}
            <motion.div
              variants={itemVariants}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-[3rem] shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-700">
                <div
                  className="aspect-[4/3] bg-cover bg-center transform hover:scale-105 transition-transform duration-700"
                  style={{ backgroundImage: 'url(/images/uqa/objectives.jpg)' }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(135deg, rgba(13, 148, 136, 0.2) 0%, rgba(245, 158, 11, 0.2) 100%)' }}
                />
              </div>
            </motion.div>

            {/* Right Side: Objectives */}
            <div className="space-y-8">
              <h2 className="text-5xl lg:text-6xl font-bold text-neutral-800">
                Objectives
              </h2>
              <p className="text-xl text-neutral-600">
                Clear goals that drive our mission to make Qur'anic education accessible worldwide
              </p>
              <div className="space-y-6">
                {objectives.map((objective, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="flex items-start gap-4"
                  >
                    <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: theme.primary }} />
                    <p className="text-neutral-700 leading-relaxed font-medium">{objective}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Teacher Training Section */}
      <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl lg:text-6xl font-bold text-neutral-800 mb-16">Teachers Training</h2>

          <div className="flex justify-center mb-10">
            <div className="flex space-x-2 p-2 rounded-full bg-white/60 backdrop-blur-md border border-white/40 shadow-lg">
              <button
                onClick={() => setActiveTab('learn')}
                className={`px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 relative ${activeTab === 'learn' ? 'text-white' : 'text-neutral-600 hover:bg-white/50'}`}
              >
                {activeTab === 'learn' && (
                  <motion.div
                    layoutId="active-tab-indicator"
                    className="absolute inset-0 rounded-full"
                    style={{ background: theme.gradients.primary }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <BookOpen className="w-5 h-5" /> Learn & Teach
                </span>
              </button>
              <button
                onClick={() => setActiveTab('challenge')}
                className={`px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 relative ${activeTab === 'challenge' ? 'text-white' : 'text-neutral-600 hover:bg-white/50'}`}
              >
                {activeTab === 'challenge' && (
                  <motion.div
                    layoutId="active-tab-indicator"
                    className="absolute inset-0 rounded-full"
                    style={{ background: theme.gradients.accent }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Target className="w-5 h-5" /> The Challenge
                </span>
              </button>
            </div>
          </div>

          <div className="relative overflow-hidden">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="p-10 rounded-3xl bg-white/30 backdrop-blur-lg border border-white/50 shadow-xl text-left"
            >
              {activeTab === 'learn' ? (
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center shadow-xl" style={{ background: theme.gradients.primary }}>
                      <BookOpen className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-neutral-800">Learn & Teach</h3>
                  </div>
                  <p className="text-neutral-600 leading-relaxed mb-4">
                    The Prophet (peace be upon him) said, “The best of you is the who learns the Qur’an and teaches it [Bukhari].” We hope that you have benefited from the courses on our website. Almost 90% of Non-Arab brothers and sisters do not understand the Qur’an! Let us work together to remove this illiteracy.
                  </p>
                  <p className="text-neutral-600 leading-relaxed">
                    The Prophet (peace be upon him) also said, “Convey from me even if it is a verse.” It is an order from him. He made it so general that even if we know one verse, we are commanded to convey it.
                  </p>
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center shadow-xl" style={{ background: theme.gradients.accent }}>
                      <Target className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-neutral-800">The Challenge</h3>
                  </div>
                  <p className="text-neutral-600 leading-relaxed mb-4">
                    Most of us are afraid that they may say something unauthentic when it comes to teaching the Qur’an. To help you facilitate this work, we have prepared (inshaAllah) a very effective program for teaching the Qur’an at Understand the Quran Academy. We have the textbook and the PPT files for you to download. And now we have transcribed files too. You can now read the whole lecture, prepare yourself and practice the delivery using the PPTs and a projector or a big screen.
                  </p>
                  <p className="text-neutral-600 leading-relaxed mb-4">
                    I can say that inshaAllah this is better than any other system since we give a smooth start with text, slides, videos and all the teachers have to do is just re-present the material. A beginner will find it very comfortable to start with this method. Additionally, what better blessing can there be than to start with the teaching of the Qur’an? And if a person delivers 10 such lessons, inshaAllah he will get enough confidence to deliver on any other topic, inshaAllah (of course, after he prepares for the material).
                  </p>
                  <p className="text-neutral-600 leading-relaxed">
                    We have started implementing this in two of our training centers and the results are alhamdulillah very encouraging. Making this a team effort along the lines mentioned in this approach can provide an effective training to the new teachers.
                  </p>
                  <p className="text-neutral-600 leading-relaxed text-center mt-5">- Dr. Abdulazeez Abdulraheem</p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Dr. Abdulazeez Section */}
      {/* <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative py-24 px-6"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative lg:order-2">
              <div className="relative overflow-hidden rounded-[4rem] shadow-2xl transform -rotate-1 hover:rotate-0 transition-transform duration-700">
                <div
                  className="aspect-[4/3] bg-cover bg-center transform hover:scale-105 transition-transform duration-700"
                  style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop)' }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(135deg, rgba(13, 148, 136, 0.15) 0%, rgba(245, 158, 11, 0.15) 100%)' }}
                />
              </div>
            </div>

            <div className="space-y-8 lg:order-1">
              <div className="flex items-center gap-4 mb-6">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center shadow-xl"
                  style={{ background: theme.gradients.primary }}
                >
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
              </div>

              <h2 className="text-4xl lg:text-5xl font-bold text-neutral-800 leading-tight">
                Dr. Abdulazeez Abdulraheem
              </h2>

              <p className="text-lg text-neutral-600 leading-relaxed">
                Our founder has delivered numerous lectures and courses on Understanding the Qur'an across multiple countries, reaching audiences from 50 to 500 people. His courses have been delivered to various groups including students, professionals, and Madrassa students.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {locations.map((location, index) => (
                  <div
                    key={index}
                    className="p-6 rounded-2xl bg-white/70 backdrop-blur-sm border border-white/40 hover:bg-white/90 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <Globe className="w-5 h-5" style={{ color: theme.primary }} />
                      <h3 className="font-bold text-neutral-800">{location.country}</h3>
                    </div>
                    <div className="text-sm text-neutral-600">
                      {location.cities.slice(0, 3).join(', ')}
                      {location.cities.length > 3 && ` +${location.cities.length - 3} more`}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div> */}

      {/* Contact Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative py-32 px-6"
      >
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
            <BookOpen className="w-10 h-10 text-white" />
          </div>

          <h2 className="text-5xl lg:text-6xl font-bold text-neutral-800 mb-8">
            Start Your Journey
          </h2>

          <p className="text-xl text-neutral-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Ready to begin your Qur'anic learning journey? Contact us for courses, teacher training, or short programs designed for busy schedules.
          </p>

          <motion.a
            href="mailto:admin@understandquran.com"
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
            <BookOpen className="w-6 h-6" />
            <span className="text-sm ">admin@understandquran.com</span>
            <ArrowRight className="w-5 h-5" />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutUs;