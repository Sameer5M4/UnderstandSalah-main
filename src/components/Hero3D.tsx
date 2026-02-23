import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useRef, useState, useEffect } from "react";
import { 
  OrbitControls, 
  Environment, 
  Text, 
  Float, 
  PerspectiveCamera,
  MeshDistortMaterial,
  Sphere,
  Box,
  Torus
} from "@react-three/drei";
import { motion, useAnimation } from "framer-motion";
import * as THREE from "three";
import { theme } from '../utils/theme';

// Interactive 3D Elements
function FloatingGeometry({ position, color, type = 'sphere' }: { 
  position: [number, number, number], 
  color: string, 
  type?: 'sphere' | 'box' | 'torus' 
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.2;
      
      if (hovered) {
        meshRef.current.scale.lerp(new THREE.Vector3(1.2, 1.2, 1.2), 0.1);
      } else {
        meshRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
      }
    }
  });

  const GeometryComponent = () => {
    switch (type) {
      case 'box':
        return <Box args={[1, 1, 1]} />;
      case 'torus':
        return <Torus args={[0.6, 0.2, 8, 16]} />;
      default:
        return <Sphere args={[0.8, 32, 32]} />;
    }
  };

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={0.5}>
      <mesh
        ref={meshRef}
        position={position}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        castShadow
        receiveShadow
      >
        <GeometryComponent />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.9}
          roughness={0.3}
          metalness={0.4}
          emissive={color}
          emissiveIntensity={hovered ? 0.3 : 0.1}
        />
      </mesh>
    </Float>
  );
}

// Interactive particles that follow mouse
function InteractiveParticles() {
  const particlesRef = useRef<THREE.Points>(null);
  const { mouse } = useThree();
  
  const particleCount = 100;
  const positions = new Float32Array(particleCount * 3);
  
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }
  
  useFrame(() => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.001;
      particlesRef.current.rotation.x += mouse.y * 0.0001;
      particlesRef.current.rotation.z += mouse.x * 0.0001;
    }
  });
  
  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={particleCount}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#0d9488"
        transparent
        opacity={0.8}
      />
    </points>
  );
}

// 3D Text with interactions
function Interactive3DText() {
  const textRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (textRef.current) {
      textRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });
  
  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.3}>
      <Text
        ref={textRef}
        position={[0, 2, -2]}
        fontSize={1.5}
        color={hovered ? "#f59e0b" : "#0d9488"}
        anchorX="center"
        anchorY="middle"
        maxWidth={8}
        textAlign="center"
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        UnderstandSalah
      </Text>
    </Float>
  );
}

// Main 3D Scene
function Scene3D() {
  const { camera } = useThree();
  
  useEffect(() => {
    camera.position.set(0, 0, 8);
  }, [camera]);
  
  return (
    <>
      {/* Lighting setup */}
      <ambientLight intensity={0.6} />
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={1.5} 
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[-10, -10, -10]} intensity={0.8} color="#0d9488" />
      <pointLight position={[10, 5, 5]} intensity={0.6} color="#f59e0b" />
      
      {/* Environment */}
      <Environment preset="city" />
      
      {/* Interactive elements */}
      <Interactive3DText />
      
      <FloatingGeometry position={[-3, 0, 0]} color="#0d9488" type="sphere" />
      <FloatingGeometry position={[3, -1, -1]} color="#f59e0b" type="box" />
      <FloatingGeometry position={[0, -2, 1]} color="#0d9488" type="torus" />
      <FloatingGeometry position={[-2, 1, 2]} color="#f59e0b" type="sphere" />
      <FloatingGeometry position={[2, 2, -1]} color="#0d9488" type="box" />
      
      <InteractiveParticles />
      
      {/* Ground plane with shadows */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, -3, 0]} 
        receiveShadow
      >
        <planeGeometry args={[20, 20]} />
        <shadowMaterial transparent opacity={0.1} />
      </mesh>
      
      {/* Orbit controls for micro-interactions */}
      <OrbitControls 
        enableZoom={false}
        enablePan={false}
        enableRotate={true}
        autoRotate={true}
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2.5}
      />
    </>
  );
}

// Stats/Features Quick Display
function StatsDisplay() {
  const stats = [
    { number: "50+", label: "Active Installations" },
    { number: "99.9%", label: "Accuracy Rate" },
    { number: "24/7", label: "Support" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.8 }}
      className="grid grid-cols-3 gap-8 max-w-md mx-auto"
    >
      {stats.map((stat, index) => (
        <motion.div 
          key={index} 
          className="text-center"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="text-2xl font-bold text-teal-600 mb-1">{stat.number}</div>
          <div className="text-sm text-gray-600">{stat.label}</div>
        </motion.div>
      ))}
    </motion.div>
  );
}

// Loading component for 3D scene
function Loading3D() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-50 via-teal-50 to-blue-100">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-teal-600 font-medium">Loading 3D Experience...</p>
      </div>
    </div>
  );
}

// Main Hero Component
export default function Hero() {
  const controls = useAnimation();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    controls.start({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    });

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [controls]);

  const scrollToNextSection = () => {
    const nextSection = document.getElementById('features');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden pt-16">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 60 }}
          shadows
          gl={{ 
            antialias: true, 
            alpha: true,
            powerPreference: "high-performance"
          }}
        >
          <Suspense fallback={null}>
            <Scene3D />
          </Suspense>
        </Canvas>
      </div>
      
      {/* Content Overlay */}
      <div className="relative z-10 min-h-screen flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          {/* Main Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={controls}
            className="mb-12"
            style={{
              transform: `translateX(${mousePosition.x * 10}px) translateY(${mousePosition.y * 10}px)`
            }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center space-x-2 bg-white/95 backdrop-blur-md border border-teal-200 text-teal-800 px-4 py-2 rounded-full text-sm font-medium mb-6 shadow-lg cursor-pointer"
            >
              <span>🕌</span>
              <span>AI-Powered 3D Experience</span>
            </motion.div>
            
            {/* Main Title */}
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
              style={{ 
                textShadow: '2px 2px 8px rgba(0,0,0,0.8), 0 0 20px rgba(13,148,136,0.3)'
              }}
            >
              Understand
              <span className="text-teal-300 block md:inline" style={{
                textShadow: '2px 2px 8px rgba(0,0,0,0.8), 0 0 25px rgba(13,148,136,0.5)'
              }}>
                Salah
              </span>
            </motion.h1>
            
            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto leading-relaxed"
              style={{
                textShadow: '1px 1px 6px rgba(0,0,0,0.8)'
              }}
            >
              Transform your mosque into a hub of learning with AI-powered verse translations 
              and beautiful prayer time displays.
            </motion.p>
            
            {/* Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <motion.button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gradient-to-r from-teal-600 to-teal-700 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-teal-700 hover:to-teal-800 transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Request Demo
              </motion.button>
              <motion.button 
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-white/50 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 hover:border-white transition-all duration-300 backdrop-blur-sm"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Explore in 3D
              </motion.button>
            </motion.div>
            
            {/* Stats Display */}
            <div className="bg-black/30 backdrop-blur-md rounded-2xl p-6 border border-white/30 shadow-2xl">
              <StatsDisplay />
            </div>
          </motion.div>
          
          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
            onClick={scrollToNextSection}
            whileHover={{ scale: 1.1 }}
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 border-2 border-white/60 rounded-full flex justify-center backdrop-blur-sm"
            >
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1 h-3 bg-white/80 rounded-full mt-2"
              />
            </motion.div>
            <p className="text-sm text-white/70 mt-2">Scroll to explore</p>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}