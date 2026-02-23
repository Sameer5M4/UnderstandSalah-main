import React, { useRef, useState, Suspense } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls, Text, RoundedBox, Float, Sphere, Environment } from "@react-three/drei";
import * as THREE from "three";

// 3D Image Component
function Image3D({ position, rotation, scale, imageUrl, isActive, onClick }) {
  const meshRef = useRef();
  const texture = useLoader(THREE.TextureLoader, imageUrl);
  
  // Configure texture to fill the entire surface
  React.useEffect(() => {
    if (texture) {
      texture.wrapS = THREE.ClampToEdgeWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;
    }
  }, [texture]);
  
  useFrame((state) => {
    if (meshRef.current) {
      // Subtle floating animation for active image
      if (isActive) {
        meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1;
        meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.5) * 0.02;
      }
    }
  });

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <RoundedBox
        ref={meshRef}
        args={[4, 2, 0.1]} // width:height ratio
        radius={0.1}
        smoothness={4}
        onClick={onClick}
        onPointerOver={() => document.body.style.cursor = 'pointer'}
        onPointerOut={() => document.body.style.cursor = 'auto'}
      >
        <meshStandardMaterial 
          map={texture} 
          toneMapped={false}
          emissive={isActive ? new THREE.Color(0x222222) : new THREE.Color(0x000000)}
          // These properties help the texture fill the surface properly
          transparent={false}
          alphaTest={0}
        />
      </RoundedBox>
      
      {/* Glowing border for active image */}
      {isActive && (
        <RoundedBox args={[4.1, 2.1, 0.05]} radius={0.12} smoothness={4}>
          <meshStandardMaterial 
            color="#8b5cf6" 
            emissive="#8b5cf6"
            emissiveIntensity={0.3}
            transparent
            opacity={0.6}
          />
        </RoundedBox>
      )}
    </group>
  );
}

// Custom Plane with proper UV mapping for better image display
function ImagePlane({ position, rotation, scale, imageUrl, isActive, onClick }) {
  const meshRef = useRef();
  const texture = useLoader(THREE.TextureLoader, imageUrl);
  
  React.useEffect(() => {
    if (texture) {
      texture.wrapS = THREE.ClampToEdgeWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;
    }
  }, [texture]);
  
  useFrame((state) => {
    if (meshRef.current) {
      if (isActive) {
        meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1;
        meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.5) * 0.02;
      }
    }
  });

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Main image plane */}
      <mesh
        ref={meshRef}
        onClick={onClick}
        onPointerOver={() => document.body.style.cursor = 'pointer'}
        onPointerOut={() => document.body.style.cursor = 'auto'}
      >
        <planeGeometry args={[4, 2]} />
        <meshStandardMaterial 
          map={texture} 
          toneMapped={false}
          emissive={isActive ? new THREE.Color(0x111111) : new THREE.Color(0x000000)}
        />
      </mesh>
      
      {/* Frame/border */}
      <mesh position={[0, 0, -0.05]}>
        <planeGeometry args={[4.2, 2.2]} />
        <meshStandardMaterial 
          color={isActive ? "#8b5cf6" : "#333333"}
          emissive={isActive ? "#8b5cf6" : "#000000"}
          emissiveIntensity={isActive ? 0.3 : 0}
        />
      </mesh>
    </group>
  );
}

// Floating particles for ambiance
function FloatingParticles() {
  const particlesRef = useRef();
  const count = 50;
  const positions = new Float32Array(count * 3);
  
  for (let i = 0; i < count * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 20;
    positions[i + 1] = (Math.random() - 0.5) * 20;
    positions[i + 2] = (Math.random() - 0.5) * 20;
  }

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#8b5cf6" transparent opacity={0.6} />
    </points>
  );
}

// 3D Gallery Scene
function Gallery3DScene({ images, currentIndex, onImageClick, useRoundedBox = false }) {
  const groupRef = useRef();
  const radius = 8;
  
  useFrame((state) => {
    if (groupRef.current) {
      // Smooth rotation animation
      const targetRotation = -(currentIndex * (Math.PI * 2)) / images.length;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotation,
        0.05
      );
    }
  });

  const ImageComponent = useRoundedBox ? Image3D : ImagePlane;

  return (
    <group>
      {/* Floating ambient spheres */}
      <Float speed={1} rotationIntensity={0.5} floatIntensity={0.5}>
        <Sphere position={[-10, 5, -5]} args={[0.5]}>
          <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.2} />
        </Sphere>
      </Float>
      
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
        <Sphere position={[10, -3, -8]} args={[0.3]}>
          <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={0.2} />
        </Sphere>
      </Float>
      
      <Float speed={0.8} rotationIntensity={0.4} floatIntensity={0.6}>
        <Sphere position={[0, 8, -10]} args={[0.4]}>
          <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.2} />
        </Sphere>
      </Float>

      {/* Floating particles */}
      <FloatingParticles />

      {/* Main image carousel */}
      <group ref={groupRef}>
        {images.map((imageUrl, index) => {
          const angle = (index / images.length) * Math.PI * 2;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          const isActive = index === currentIndex;
          
          return (
            <ImageComponent
              key={index}
              position={[x, 0, z]}
              rotation={[0, -angle + Math.PI / 2, 0]}
              scale={isActive ? [1.2, 1.2, 1.2] : [1, 1, 1]}
              imageUrl={imageUrl}
              isActive={isActive}
              onClick={() => onImageClick(index)}
            />
          );
        })}
      </group>

      {/* 3D Text Display */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <Text
          position={[0, -6, 0]}
          fontSize={0.8}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          3D Image Gallery
        </Text>
      </Float>
      
      <Text
        position={[0, -7, 0]}
        fontSize={0.4}
        color="#8b5cf6"
        anchorX="center"
        anchorY="middle"
      >
        {currentIndex + 1} / {images.length}
      </Text>
    </group>
  );
}

// Loading component
function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
    </div>
  );
}

// Main Component
const ImageScroller3D = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [useRoundedBox, setUseRoundedBox] = useState(false);

  // Sample images - replace with your actual image URLs
  const images = [
        "/images/template/classic1.png",
        "/images/template/classic2.png",
        "/images/template/classic3.png",
        "/images/template/classic4.png",
        "/images/template/classic5.png",
    ];

  // Auto-rotation effect
  React.useEffect(() => {
    if (!isAutoPlay) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlay, images.length]);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleImageClick = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="w-full h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 relative">
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} intensity={0.8} />
          <pointLight position={[-10, -10, -10]} intensity={0.3} color="#8b5cf6" />
          <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={0.5} />
          
          {/* Environment */}
          <Environment preset="night" />
          
          {/* 3D Scene */}
          <Gallery3DScene 
            images={images} 
            currentIndex={currentIndex}
            onImageClick={handleImageClick}
            useRoundedBox={useRoundedBox}
          />
          
          {/* Camera Controls */}
          <OrbitControls 
            enablePan={false}
            enableZoom={true}
            enableRotate={true}
            maxDistance={20}
            minDistance={8}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
        </Suspense>
      </Canvas>

      {/* UI Overlay */}
    
    </div>
  );
};

export default ImageScroller3D;