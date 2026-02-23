import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { theme } from "@/utils/theme";
import { FaStar, FaQuoteLeft, FaArrowLeft, FaArrowRight, FaUserCheck, FaChartLine, FaMosque, FaLanguage } from 'react-icons/fa';

// Testimonial data with real image placeholders
const testimonials = [
  {
    id: 1,
    quote: "Our students now engage with Salah on a deeper level, understanding every verse and its message.",
    author: "Dr. Abdul Qadeer",
    position: "Chairman",
    organization: "Shaheen Group of Institutions",
    avatar: "/images/testimonials/qadeer.png",
    rating: 5,
    location: "Educational Institution"
  },
  {
    id: 2,
    quote: "A futuristic, feature-rich solution for prayer times that keeps our community informed and punctual.",
    author: "Bhat Farooq",
    position: "Founder and Director",
    organization: "Ariose Group",
    avatar: "/images/testimonials/farooq.png",
    rating: 5,
    location: "Business Community"
  },
  {
    id: 3,
    quote: "Our community announcements, events, and updates are now delivered instantly and effectively without interruptions.",
    author: "Mohsin Siddiqui",
    position: "Committee Member",
    organization: "Masjid E Falah",
    avatar: "/images/testimonials/mohsin.png",
    rating: 5,
    location: "Masjid Community"
  }
];

// Additional testimonials for enhanced credibility
const additionalTestimonials = [
  {
    id: 4,
    quote: "The AI translation feature has revolutionized how our congregation connects with the Quran during prayer.",
    author: "Imam Ahmed Hassan",
    position: "Head Imam",
    organization: "Central Mosque",
    avatar: "https://i.pravatar.cc/150?img=4",
    rating: 5,
    location: "Religious Leadership"
  },
  {
    id: 5,
    quote: "Installation was seamless, and the impact on our community's spiritual engagement has been remarkable.",
    author: "Sister Fatima Khan",
    position: "Community Coordinator",
    organization: "Women's Islamic Center",
    avatar: "https://i.pravatar.cc/150?img=5",
    rating: 5,
    location: "Community Organization"
  },
  {
    id: 6,
    quote: "The donation transparency feature has significantly increased trust and contributions from our community.",
    author: "Br. Omar Al-Rashid",
    position: "Treasurer",
    organization: "Masjid An-Noor",
    avatar: "https://i.pravatar.cc/150?img=6",
    rating: 5,
    location: "Financial Management"
  }
];

const allTestimonials = [...testimonials];

// Individual Testimonial Card
function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0], index: number }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="rounded-2xl p-8 relative overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-2xl"
      style={{
        background: theme.gradients.light.glass,
        backdropFilter: 'blur(16px)',
        border: `1px solid ${theme.colors.glass.medium}`,
        boxShadow: theme.shadows.lg
      }}
    >
      <FaQuoteLeft className={`absolute top-6 right-6 text-7xl text-[${theme.primary}] opacity-10`} />
      
      <div className="flex items-center space-x-4 mb-6">
        <img src={testimonial.avatar} alt={testimonial.author} className="w-16 h-16 rounded-full object-cover border-2 border-white/50 shadow-md" />
        <div className="flex-1">
          <h4 className={`font-bold text-xl text-[${theme.colors.neutral[800]}]`}>
            {testimonial.author}
          </h4>
          <p className={`text-sm text-[${theme.colors.neutral[600]}]`}>
            {testimonial.position}, <span className={`font-medium text-[${theme.primary}]`}>{testimonial.organization}</span>
          </p>
        </div>
      </div>

      <blockquote className={`text-[${theme.colors.neutral[700]}] text-lg leading-relaxed mb-6 italic`}>
        {testimonial.quote}
      </blockquote>

      <div className="flex items-center justify-between">
        <div className="flex space-x-1">
          {[...Array(testimonial.rating)].map((_, i) => (
            <FaStar key={i} className={`text-[${theme.accent}] text-lg`} />
          ))}
        </div>
        <div className={`text-xs font-medium bg-opacity-20 bg-[${theme.primary}] text-[${theme.primaryDark}] px-3 py-1 rounded-full`}>
          {testimonial.location}
        </div>
      </div>
    </motion.div>
  );
}

// Animated Statistics Component
function ImpactStats() {
  const statsRef = useRef(null);
  const isInView = useInView(statsRef, { once: true });

  const stats = [
    { icon: FaUserCheck, number: "98%", label: "User Satisfaction" },
    { icon: FaChartLine, number: "45%", label: "Increased Engagement" },
    { icon: FaMosque, number: "1000+", label: "Masajid Served" },
    { icon: FaLanguage, number: "25+", label: "Languages Supported" }
  ];

  return (
    <motion.div
      ref={statsRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, staggerChildren: 0.1 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24"
    >
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="text-center p-6 rounded-2xl transform transition-all duration-300 hover:scale-110 hover:shadow-xl"
          style={{
            background: theme.gradients.light.primary,
            border: `1px solid ${theme.colors.glass.light}`,
            boxShadow: theme.shadows.md
          }}
        >
          <stat.icon className={`text-4xl text-[${theme.primaryDark}] mx-auto mb-4`} />
          <div className={`text-4xl font-extrabold text-[${theme.primaryDark}] mb-2`}>
            {stat.number}
          </div>
          <div className={`font-semibold text-lg text-[${theme.colors.neutral[700]}]`}>
            {stat.label}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

// Testimonial Carousel Component
function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % allTestimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + allTestimonials.length) % allTestimonials.length);
  };

  return (
    <div className="mt-24 relative">
      <div className="relative max-w-4xl mx-auto rounded-3xl overflow-hidden" style={{ boxShadow: theme.shadows.xl }}>
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
          className="p-8 md:p-12 text-white text-center"
          style={{ background: theme.gradients.primary }}
        >
          <FaQuoteLeft className="text-8xl mb-6 opacity-20 mx-auto" />
          
          <blockquote className="text-2xl md:text-3xl leading-relaxed mb-8 font-light max-w-3xl mx-auto">
            {allTestimonials[currentIndex].quote}
          </blockquote>
          
          <div className="flex items-center justify-center space-x-4">
            <img src={allTestimonials[currentIndex].avatar} alt={allTestimonials[currentIndex].author} className="w-20 h-20 rounded-full object-cover border-4 border-white/30 shadow-lg" />
            <div className="text-left">
              <h4 className="font-bold text-2xl">
                {allTestimonials[currentIndex].author}
              </h4>
              <p className={`text-[${theme.colors.neutral[200]}] text-lg`}>
                {allTestimonials[currentIndex].position}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Navigation Buttons */}
        <button
          onClick={prevTestimonial}
          className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-white bg-white/10 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm`}
        >
          <FaArrowLeft size={24} />
        </button>
        
        <button
          onClick={nextTestimonial}
          className={`absolute right-4 top-1/2 transform -translate-y-1/2 w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-white bg-white/10 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm`}
        >
          <FaArrowRight size={24} />
        </button>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center space-x-3 mt-8">
        {allTestimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex ? `bg-[${theme.primary}] scale-125` : `bg-[${theme.colors.neutral[300]}] hover:bg-[${theme.colors.neutral[400]}]`}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const titleRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true });

  return (
    <div className={`py-24 sm:py-32 relative overflow-hidden`} >
      <div className="absolute inset-0 opacity-20" style={{ background: `radial-gradient(circle, ${theme.primaryLight} -20%, transparent 60%)`, filter: 'blur(100px)' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className={`text-5xl md:text-6xl font-extrabold mb-6 text-[${theme.colors.neutral[800]}]`}>
            Trusted by Communities Worldwide
          </h2>
          
          <p className={`text-xl text-[${theme.colors.neutral[600]}] max-w-3xl mx-auto leading-relaxed`}>
            Discover how UnderstandSalah is transforming prayer experiences and strengthening spiritual connections across diverse Islamic communities.
          </p>
        </motion.div>

        {/* Main Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>

        {/* Impact Statistics */}
        {/* <ImpactStats /> */}

        {/* Featured Testimonial Carousel */}
        <TestimonialCarousel />

        {/* Call to Action */}
        {/* <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: 'spring' }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-center mt-24 p-10 md:p-16 rounded-3xl"
          style={{ background: theme.gradients.accent, boxShadow: theme.shadows.xl }}
        >
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Join Our Growing Community
          </h3>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Be part of the spiritual technology revolution. Experience the difference UnderstandSalah can make in your community today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className={`bg-white text-[${theme.accentDark}] px-10 py-4 rounded-full font-bold text-lg hover:bg-white/90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105`}>
              Request a Demo
            </button>
            <button className={`border-2 border-white/50 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-300`}>
              Contact Sales
            </button>
          </div>
        </motion.div> */}
      </div>
    </div>
  );
}
