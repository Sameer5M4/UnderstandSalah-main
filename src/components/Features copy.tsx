import { useState, useRef, Suspense } from "react";
import { motion, useInView } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, PerspectiveCamera } from "@react-three/drei";
import FeatureCard3D from "./3d/FeatureCard3D";
import ParticleSystem from "./3d/ParticleSystem";
import EnhancedParticleSystem from "./3d/EnhancedParticleSystem";
import DynamicLighting from "./3d/DynamicLighting";
import { features } from "@/data/pages/product";


// Individual Feature Card Component
function FeatureCard({ feature, index }: { feature: typeof features[0], index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="relative h-full rounded-3xl p-6 flex flex-col shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 bg-white border border-gray-100"
        style={{
          background: `linear-gradient(135deg, white 0%, ${feature.color}05 50%, ${feature.color}08 100%)`,
        }}
      >
        {/* Icon */}
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6 mx-auto transition-all duration-300"
          style={{
            backgroundColor: isHovered ? feature.color : `${feature.color}15`,
            color: isHovered ? 'white' : feature.color,
            transform: isHovered ? 'scale(1.1) rotate(5deg)' : 'scale(1)',
            boxShadow: isHovered ? `0 8px 25px ${feature.color}30` : `0 4px 15px ${feature.color}15`
          }}
        >
          {feature.icon}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-800 mb-4 leading-tight text-center">
          {feature.title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed text-center flex-grow mb-6">
          {feature.description}
        </p>

        {/* Benefits List */}
        <div className="space-y-3 mb-6">
          {feature.benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: (index * 0.1) + (idx * 0.1) }}
              className="flex items-center text-gray-600 text-xs"
            >
              <div
                className="w-2 h-2 rounded-full mr-3 flex-shrink-0"
                style={{ backgroundColor: feature.color }}
              />
              <span>{benefit}</span>
            </motion.div>
          ))}
        </div>

        {/* Learn More Button */}
        <button
          className="w-full py-3 rounded-xl text-white font-semibold text-sm transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg mt-auto"
          style={{
            backgroundColor: feature.color,
            boxShadow: `0 4px 15px ${feature.color}25`
          }}
        >
          Learn More
        </button>
      </div>
    </motion.div>
  );
}

// Benefits Overview Component
function BenefitsOverview() {
  const benefits = [
    { icon: "🚀", title: "Engages Youth", desc: "Faith-driven technology" },
    { icon: "💝", title: "Spiritually Engaging", desc: "Makes Salah meaningful" },
    { icon: "🏛️", title: "Revives Legacy", desc: "Centers of learning" },
    { icon: "🎯", title: "Deeper Focus", desc: "Rewards in Salah" },
    { icon: "📱", title: "Transform Displays", desc: "Modern masjid experience" },
    { icon: "⚙️", title: "Customizable", desc: "As per your need" }
  ];

  return (
    <div id="benefits" className="mt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h3 className="text-3xl font-bold text-gray-800 mb-4">
          Benefits at a Glance
        </h3>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Experience the transformation as UnderstandSalah brings modern technology
          to enhance spiritual connection and community engagement.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {benefits.map((benefit, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="text-center p-4 rounded-xl bg-white/60 backdrop-blur-sm border border-white/30 hover-lift"
          >
            <div className="text-3xl mb-3">{benefit.icon}</div>
            <h4 className="font-semibold text-gray-800 text-sm mb-2">{benefit.title}</h4>
            <p className="text-xs text-gray-600">{benefit.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function Features() {
  const titleRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true });

  return (
    <div className="py-20 bg-gradient-to-br from-blue-50 via-white to-teal-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="geometric-pattern w-full h-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Powerful Features for
            <span className="block islamic-text-gradient font-arabic">
              Modern Masajid
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Transform your prayer space into a hub of learning and spiritual connection
            with our comprehensive suite of AI-powered features.
          </p>
        </motion.div>

        {/* Enhanced 3D Features Scene */}
        <div className="mb-16 h-[32rem] relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900/90 via-blue-900/80 to-teal-900/70 backdrop-blur-sm border border-white/10 shadow-2xl">
          <Canvas
            camera={{ position: [0, 0, 15], fov: 60 }}
            gl={{ antialias: true, alpha: true }}
            style={{ background: 'transparent' }}
          >
            <Suspense fallback={null}>
             
              <ambientLight intensity={0.3} />
              <directionalLight position={[10, 10, 5]} intensity={0.8} castShadow />
              <DynamicLighting />
              
              
              <EnhancedParticleSystem 
                count={150}
                colors={["#3b82f6", "#0d9488", "#f59e0b", "#ef4444", "#8b5cf6"]}
                size={0.025}
                speed={0.4}
                spread={25}
                opacity={0.6}
              />
              
            
              {features.map((feature, index) => {
                // Create a more dynamic arrangement
                const angle = (index / features.length) * Math.PI * 2;
                const radius = 7 + Math.sin(index * 0.8) * 1.5; // Varying radius for dynamic feel
                const x = Math.cos(angle) * radius + Math.sin(index * 1.2) * 0.5;
                const z = Math.sin(angle) * radius + Math.cos(index * 0.9) * 0.8;
                const y = Math.sin(index * 0.6) * 0.5; // Varying height
                
                return (
                  <FeatureCard3D
                    key={feature.id}
                    position={[x, y, z]}
                    title={feature.title}
                    description={feature.description}
                    color={feature.color}
                    accentColor={feature.color}
                    index={index}
                  />
                );
              })}
              
              <OrbitControls 
                enableZoom={true}
                enablePan={true}
                autoRotate
                autoRotateSpeed={0.8}
                maxPolarAngle={Math.PI / 1.5}
                minPolarAngle={Math.PI / 6}
                maxDistance={25}
                minDistance={10}
                dampingFactor={0.03}
                enableDamping={true}
              />
              <Environment preset="city" background={false} />
            </Suspense>
          </Canvas>
          
         
          <div className="absolute bottom-4 right-4 bg-black/30 backdrop-blur-md rounded-xl px-6 py-3 text-white border border-white/20">
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <span>Drag to rotate</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>Scroll to zoom</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
                <span>Hover for effects</span>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <FeatureCard key={feature.id} feature={feature} index={index} />
          ))}
        </div>

        {/* Benefits Overview */}
        <BenefitsOverview />

        {/* CTA Section */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16 p-8 rounded-2xl islamic-gradient"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Transform Your Masjid?
          </h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Join hundreds of masajid worldwide that are already using UnderstandSalah
            to create meaningful prayer experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-900 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
              Schedule Demo
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-900 transition-all duration-300">
              Download Brochure
            </button>
          </div>
        </motion.div> */}
      </div>
    </div>
  );
}
