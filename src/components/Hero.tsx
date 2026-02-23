import { Canvas } from "@react-three/fiber";
import { Suspense, useRef, useEffect, useState } from "react";
import { OrbitControls, Environment, Text, Float, PerspectiveCamera } from "@react-three/drei";
import { Perf } from "r3f-perf";
import * as THREE from "three";
import { motion, useAnimation } from "framer-motion";
import EnhancedMosqueModel from "./3d/EnhancedMosqueModel";
import IslamicPatterns from "./3d/IslamicPatterns";
import FloatingElements from "./3d/FloatingElements";
import InteractiveBackground from "./3d/InteractiveBackground";
import ParticleSystem from "./3d/ParticleSystem";

// Enhanced 3D Scene Component with better lighting and effects
function HeroScene() {
  return (
    <>
      {/* Enhanced lighting setup */}
      <ambientLight intensity={0.3} color="#ffffff" />
      <directionalLight 
        position={[10, 15, 5]} 
        intensity={1.2}
        castShadow
        shadow-mapSize-width={4096}
        shadow-mapSize-height={4096}
        shadow-camera-near={0.1}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      
      {/* Accent lighting for Islamic atmosphere */}
      <pointLight position={[-8, 5, -5]} intensity={0.4} color="#3b82f6" distance={15} />
      <pointLight position={[8, 3, -3]} intensity={0.3} color="#f59e0b" distance={12} />
      <pointLight position={[0, -5, 8]} intensity={0.2} color="#0d9488" distance={10} />
      
      {/* Spotlight for dramatic effect */}
      <spotLight
        position={[0, 20, 0]}
        angle={Math.PI / 6}
        penumbra={0.5}
        intensity={0.5}
        color="#ffffff"
        castShadow
        target-position={[0, 0, 0]}
      />
      
      <Suspense fallback={null}>
        {/* Interactive background */}
        <InteractiveBackground />
        
        {/* Enhanced mosque model */}
        <EnhancedMosqueModel position={[0, -1, 0]} />
        
        {/* Islamic patterns with better positioning */}
        <IslamicPatterns />
        
        {/* Enhanced floating elements */}
        <FloatingElements />
        
        {/* Additional particle systems for atmosphere */}
        <ParticleSystem 
          count={300}
          colors={["#3b82f6", "#0d9488", "#f59e0b"]}
          size={0.02}
          speed={0.4}
          spread={25}
          opacity={0.5}
        />
        
        {/* Floating 3D title */}
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <Text
            position={[0, 4, -3]}
            fontSize={1.2}
            color="#1e3a8a"
            anchorX="center"
            anchorY="middle"
            maxWidth={8}
            textAlign="center"
          >
            UnderstandSalah
          </Text>
        </Float>
        
        {/* Animated subtitle */}
        <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
          <Text
            position={[0, 2.5, -2]}
            fontSize={0.4}
            color="#0d9488"
            anchorX="center"
            anchorY="middle"
            maxWidth={12}
            textAlign="center"
          >
            Transform Your Masjid Experience
          </Text>
        </Float>
      </Suspense>
      
      {/* Enhanced camera controls */}
      <OrbitControls 
        enableZoom={true}
        enablePan={true}
        autoRotate={true}
        autoRotateSpeed={0.3}
        maxPolarAngle={Math.PI / 1.8}
        minPolarAngle={Math.PI / 6}
        maxDistance={20}
        minDistance={5}
        dampingFactor={0.05}
        enableDamping={true}
      />
      
      {/* Environment with HDR lighting */}
      <Environment preset="dawn" background={false} />
      
      {/* Fog for depth */}
      <fog attach="fog" args={["#f0f9ff", 10, 30]} />
      
      {/* Performance monitor for development */}
      {process.env.NODE_ENV === 'development' && <Perf position="top-left" />}
    </>
  );
}

// Stats Counter Component
function StatsCounter({ end, label, prefix = "", suffix = "" }: { 
  end: number; 
  label: string; 
  prefix?: string;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const controls = useAnimation();

  useEffect(() => {
    controls.start({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay: 0.5 }
    });

    const timer = setTimeout(() => {
      const duration = 2000;
      const stepTime = Math.abs(Math.floor(duration / end));
      
      let current = 0;
      const increment = () => {
        current += 1;
        setCount(current);
        if (current < end) {
          setTimeout(increment, stepTime);
        }
      };
      increment();
    }, 800);

    return () => clearTimeout(timer);
  }, [end, controls]);

  return (
    <motion.div 
      className="text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={controls}
    >
      <div className="text-3xl md:text-4xl font-bold text-white mb-2">
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      <div className="text-blue-200 text-sm md:text-base">{label}</div>
    </motion.div>
  );
}

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 right-16 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
      </div>
      
      {/* Geometric Pattern Overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="geometric-pattern w-full h-full" />
      </div>

      {/* Enhanced 3D Canvas with post-processing */}
      <div className="absolute inset-0 z-10">
        <Canvas
          ref={canvasRef}
          camera={{ position: [0, 2, 12], fov: 50 }}
          style={{ background: 'transparent' }}
          shadows
          gl={{ 
            antialias: true, 
            alpha: true,
            powerPreference: "high-performance",
            stencil: false,
            depth: true
          }}
          dpr={Math.min(window.devicePixelRatio, 2)}
        >
          <HeroScene />
        </Canvas>
      </div>

      {/* Content Overlay */}
      <div className="relative z-20 text-center text-white px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
            <span className="block text-white font-arabic mb-4">Transform Your</span>
            <span className="block bg-gradient-to-r from-amber-300 via-orange-400 to-yellow-500 bg-clip-text text-transparent font-arabic">
              Masjid Experience
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl lg:text-3xl text-slate-200 max-w-4xl mx-auto mb-12 leading-relaxed font-light">
            AI-powered Islamic solution that transforms prayer spaces into 
            <span className="text-amber-300 font-semibold"> hubs of learning and spiritual connection</span>
          </p>
        </motion.div>

        {/* Call to Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
        >
          <button className="bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 text-white px-10 py-5 rounded-2xl font-bold text-xl shadow-2xl hover:shadow-amber-500/25 transition-all duration-300 transform hover:scale-105 hover:from-amber-400 hover:to-yellow-400 min-w-[250px] border border-amber-400/30">
            🚀 Request Live Demo
          </button>
          
          <button className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-white hover:text-slate-900 transition-all duration-300 transform hover:scale-105 min-w-[250px] shadow-lg">
            📄 Download Brochure
          </button>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-wrap justify-center items-center gap-6 text-blue-200 text-sm"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
            AI-Powered Recognition
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
            Multi-Language Support
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
            Easy Installation
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 30 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
        >
          <StatsCounter end={1000} label="Masajid Empowered" suffix="+" />
          <StatsCounter end={50} label="Cities Reached" suffix="+" />
          <StatsCounter end={25} label="Languages Supported" suffix="+" />
          <StatsCounter end={99} label="Satisfaction Rate" suffix="%" />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-white rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </div>
  );
}
