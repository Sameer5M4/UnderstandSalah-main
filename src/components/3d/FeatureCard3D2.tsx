import React, { useState, useRef, Suspense, useMemo, useCallback, useEffect } from "react";
import { Canvas, useFrame, useLoader, extend } from "@react-three/fiber";
import { OrbitControls, Text, RoundedBox, Float, Sphere, Environment, Billboard, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { features } from "@/data/pages/product";
import { theme } from "@/utils/theme";
import { motion, AnimatePresence } from "framer-motion";

import { memo } from "react";

const Feature3D = memo(function Feature3D({ feature, position, isActive, onClick, index }) {
  const meshRef = useRef();
  const glowRef = useRef();

  const imageTexture = useTexture(feature.image, (texture) => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.generateMipmaps = false;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
  });

  const cardColors = useMemo(() => {
    const themeColor = feature.color;
    return {
      base: new THREE.Color(themeColor),
      emissive: new THREE.Color(themeColor).multiplyScalar(0.15),
      emissiveActive: new THREE.Color(themeColor).multiplyScalar(0.4),
      glow: new THREE.Color(themeColor).multiplyScalar(0.8)
    };
  }, [feature.color]);

  useFrame((state) => {
    if (!meshRef.current) return;

    const time = state.clock.elapsedTime;
    const floatOffset = index * 0.8;

    if (isActive) {
      meshRef.current.position.y = Math.sin(time * 2 + floatOffset) * 0.15;
      meshRef.current.rotation.y = Math.sin(time * 0.6 + floatOffset) * 0.06;
    } else {
      meshRef.current.position.y = Math.sin(time + floatOffset) * 0.06;
      meshRef.current.rotation.y = Math.sin(time * 0.3 + floatOffset) * 0.02;
    }

    if (glowRef.current && isActive) {
      const pulse = Math.sin(state.clock.elapsedTime * 3) * 0.2 + 0.8;
      glowRef.current.material.emissiveIntensity = pulse;
    }
  });

  const imageHeight = 2.9;
  const imageWidth = (4 / 3) * imageHeight;

  return (
    <Billboard follow={true} lockX={false} lockY={false} lockZ={false} position={position}>
      <group scale={isActive ? [1.15, 1.15, 1.15] : [1, 1, 1]}>
        <group ref={meshRef}>
          <RoundedBox
            args={[4.5, 6.5, 0.4]}
            radius={0.2}
            smoothness={8}
            onClick={onClick}
            onPointerOver={() => document.body.style.cursor = 'pointer'}
            onPointerOut={() => document.body.style.cursor = 'auto'}
            castShadow
          >
            <meshPhysicalMaterial
              color={cardColors.base}
              emissive={isActive ? cardColors.emissiveActive : cardColors.emissive}
              roughness={0.2}
              metalness={0.1}
              clearcoat={0.8}
              transmission={0.1}
            />
          </RoundedBox>

          {isActive && (
            <RoundedBox
              ref={glowRef}
              args={[4.8, 6.8, 0.3]}
              radius={0.25}
              smoothness={6}
              position={[0, 0, -0.1]}
            >
              <meshStandardMaterial
                color={cardColors.glow}
                emissive={cardColors.glow}
                emissiveIntensity={0.5}
                transparent
                opacity={0.3}
              />
            </RoundedBox>
          )}

          <group position={[0, 1.5, 0.21]}>
            <RoundedBox
              args={[imageWidth + 0.2, imageHeight + 0.2, 0.08]}
              radius={0.1}
            >
              <meshPhysicalMaterial
                color="#ffffff"
                roughness={0.1}
                clearcoat={0.8}
              />
            </RoundedBox>

            <mesh position={[0, 0, 0.05]}>
              <planeGeometry args={[imageWidth, imageHeight]} />
              <meshStandardMaterial map={imageTexture} />
            </mesh>
          </group>

          <group position={[0, 0, 0.21]}>
            <Text
              position={[0, -0.55, 0]}
              fontSize={0.4}
              color="#ffffff"
              anchorX="center"
              anchorY="middle"
              maxWidth={4}
              textAlign="center"
            >
              {feature.title}
            </Text>

            <Text
              position={[0, -1.6, 0]}
              fontSize={0.25}
              color="#f1f5f9"
              anchorX="center"
              anchorY="middle"
              maxWidth={3.8}
              textAlign="center"
              lineHeight={1.4}
            >
              {feature.description}
            </Text>

            <group position={[0, -2.5, 0]}>
              {feature.benefits.slice(0, 2).map((benefit, idx) => (
                <group key={idx} position={[0, -idx * 0.28, 0]}>
                  <mesh position={[-1.6, 0, 0]}>
                    <circleGeometry args={[0.12]} />
                    <meshBasicMaterial color={cardColors.base} />
                  </mesh>
                  <Text
                    position={[0.2, 0, 0]}
                    fontSize={0.25}
                    color="#e2e8f0"
                    anchorX="center"
                    anchorY="middle"
                    maxWidth={3}
                    textAlign="center"
                  >
                    {benefit}
                  </Text>
                </group>
              ))}
            </group>
          </group>
        </group>
      </group>
    </Billboard>
  );
});

const FloatingParticles = memo(function FloatingParticles({ isIntersecting }) {
  const particlesRef = useRef();
  const velocitiesRef = useRef();

  const particleData = useMemo(() => {
    const count = 30;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      positions[i3] = (Math.random() - 0.5) * 30;
      positions[i3 + 1] = (Math.random() - 0.5) * 20;
      positions[i3 + 2] = (Math.random() - 0.5) * 30;

      const color = new THREE.Color(
        Math.random() < 0.5 ? theme.primary : theme.primaryLight
      );
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;

      velocities[i3] = (Math.random() - 0.5) * 0.015;
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.015;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.015;
    }

    velocitiesRef.current = velocities;
    return { positions, colors, count };
  }, []);

  useFrame(() => {
    if (!isIntersecting || !particlesRef.current || !velocitiesRef.current) return;

    const positions = particlesRef.current.geometry.attributes.position.array;

    for (let i = 0; i < particleData.count; i++) {
      const i3 = i * 3;

      positions[i3] += velocitiesRef.current[i3];
      positions[i3 + 1] += velocitiesRef.current[i3 + 1];
      positions[i3 + 2] += velocitiesRef.current[i3 + 2];

      if (Math.abs(positions[i3]) > 15) positions[i3] *= -1;
      if (Math.abs(positions[i3 + 1]) > 10) positions[i3 + 1] *= -1;
      if (Math.abs(positions[i3 + 2]) > 15) positions[i3 + 2] *= -1;
    }

    particlesRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleData.count}
          array={particleData.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particleData.count}
          array={particleData.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        vertexColors
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
});

const Features3DScene = memo(function Features3DScene({ currentIndex, onFeatureClick, isIntersecting }) {
  const groupRef = useRef();
  const radius = 10;

  useFrame(() => {
    if (!isIntersecting || !groupRef.current) return;

    const targetRotation = -(currentIndex * (Math.PI * 2)) / features.length;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotation,
      0.08
    );
  });

  const backgroundElements = useMemo(() => (
    <>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.6}>
        <Sphere position={[-12, 4, -10]} args={[0.6]}>
          <meshPhysicalMaterial
            color={theme.primaryLight}
            emissive={theme.primaryLight}
            emissiveIntensity={0.3}
            transparent
            opacity={0.3}
          />
        </Sphere>
      </Float>

      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
        <Sphere position={[12, -3, -10]} args={[0.5]}>
          <meshPhysicalMaterial
            color={theme.accent}
            emissive={theme.accent}
            emissiveIntensity={0.3}
            transparent
            opacity={0.3}
          />
        </Sphere>
      </Float>
    </>
  ), []);

  return (
    <>
      <FloatingParticles isIntersecting={isIntersecting} />
      {backgroundElements}

      <group ref={groupRef}>
        {features.map((feature, index) => {
          const angle = (index / features.length) * Math.PI * 2;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          const isActive = index === currentIndex;

          return (
            <Feature3D
              key={feature.id}
              feature={feature}
              position={[x, 0, z]}
              isActive={isActive}
              onClick={() => onFeatureClick(index)}
              index={index}
            />
          );
        })}
      </group>
    </>
  );
});

const LoadingSpinner = memo(function LoadingSpinner() {
  return (
    <Text
      position={[0, 0, 0]}
      fontSize={0.5}
      color={theme.primary}
      anchorX="center"
      anchorY="middle"
    >
      Loading 3D Scene...
    </Text>
  );
});

export default function Features3D() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const sectionRef = useRef(null);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  useEffect(() => {
    if (isIntersecting && !hasLoaded) {
      setHasLoaded(true);
    }
  }, [isIntersecting, hasLoaded]);

  useEffect(() => {
    if (!isAutoPlay || !isIntersecting) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % features.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlay, isIntersecting]);

  const handleFeatureClick = useCallback((index) => {
    setCurrentIndex(index);
    setIsAutoPlay(false);
  }, []);

  const nextFeature = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % features.length);
    setIsAutoPlay(false);
  }, []);

  const prevFeature = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + features.length) % features.length);
    setIsAutoPlay(false);
  }, []);

  const handleScroll = (direction) => {
    const scrollAmount = direction === 'up' ? -window.innerHeight * 0.8 : window.innerHeight * 0.8;
    window.scrollBy({
      top: scrollAmount,
      behavior: 'smooth'
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-8 sm:py-12 md:py-16"
    >
      <div className="relative h-[400px] sm:h-[500px] md:h-[600px] max-w-6xl mx-auto flex items-center justify-center px-2 sm:px-4">
        {hasLoaded ? (
          <Canvas
            camera={{ position: [0, 2, 22], fov: 50 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance"
            }}
            dpr={[1, 1.5]}
            shadows
            className="rounded-2xl"
          >
            <Suspense fallback={<LoadingSpinner />}>
              <ambientLight intensity={0.6} />
              <directionalLight
                position={[10, 10, 5]}
                intensity={1}
                castShadow
                shadow-mapSize={[1024, 1024]}
              />
              <pointLight position={[-10, -5, -10]} intensity={0.5} color={theme.primaryLight} />
              <pointLight position={[10, 5, -10]} intensity={0.5} color={theme.accent} />

              <Environment preset="sunset" background={false} />

              <Features3DScene
                currentIndex={currentIndex}
                onFeatureClick={handleFeatureClick}
                isIntersecting={isIntersecting}
              />

              <OrbitControls
                enablePan={false}
                enableZoom={true}
                enableRotate={true}
                maxDistance={35}
                minDistance={18}
                maxPolarAngle={Math.PI / 1.6}
                minPolarAngle={Math.PI / 3.5}
                autoRotate={false}
                enableDamping
                dampingFactor={0.1}
              />
            </Suspense>
          </Canvas>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-2xl">
            <div className="text-center px-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin mx-auto mb-3 sm:mb-4" />
                <p className="text-sm sm:text-base md:text-lg font-medium text-blue-600">Scroll down to load 3D Experience</p>
            </div>
          </div>
        )}

                <AnimatePresence>
          {isIntersecting && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 flex flex-col space-y-2 sm:space-y-3 z-50"
            >
              <button
                onClick={() => handleScroll('up')}
                className="p-2 sm:p-3 rounded-full bg-white/80 backdrop-blur-md shadow-lg border border-white/20 hover:bg-gray-100 transition-colors text-gray-700"
                aria-label="Scroll Up"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              </button>
              <button
                onClick={() => handleScroll('down')}
                className="p-2 sm:p-3 rounded-full bg-white/80 backdrop-blur-md shadow-lg border border-white/20 hover:bg-gray-100 transition-colors text-gray-700"
                aria-label="Scroll Down"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2 hidden md:block">
          <div className="flex items-center space-x-3 sm:space-x-4 px-4 sm:px-6 py-2 sm:py-3 rounded-xl bg-white/80 backdrop-blur-md shadow-lg border border-white/20">
            <button
              onClick={prevFeature}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-700"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex space-x-2">
              {features.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => handleFeatureClick(idx)}
                  className="w-2.5 h-2.5 rounded-full transition-all"
                  style={{
                    backgroundColor: idx === currentIndex ? features[idx].color : '#CBD5E1'
                  }}
                />
              ))}
            </div>

            <button
              onClick={nextFeature}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-700"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <button
              onClick={() => setIsAutoPlay(!isAutoPlay)}
              className={`p-2 rounded-lg transition-colors ml-2 ${isAutoPlay ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100 text-gray-600'
                }`}
            >
              {isAutoPlay ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}