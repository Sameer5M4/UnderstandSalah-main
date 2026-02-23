import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";

// Floating Quran verses component
function FloatingVerse({ position, text, scale = 1 }: { 
  position: [number, number, number]; 
  text: string;
  scale?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.lookAt(state.camera.position);
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={2}>
      <Text
        ref={meshRef}
        position={position}
        fontSize={0.3 * scale}
        color="#1e3a8a"
        anchorX="center"
        anchorY="middle"
        maxWidth={4}
        textAlign="center"
      >
        {text}
      </Text>
    </Float>
  );
}

// Floating Islamic symbols
function FloatingSymbol({ position, symbol, color = "#f59e0b", scale = 1 }: { 
  position: [number, number, number]; 
  symbol: string;
  color?: string;
  scale?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.lookAt(state.camera.position);
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime + position[0]) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
      <Text
        ref={meshRef}
        position={position}
        fontSize={1 * scale}
        color={color}
        anchorX="center"
        anchorY="middle"
      >
        {symbol}
      </Text>
    </Float>
  );
}

// Particle-like elements
function FloatingParticle({ position, color = "#3b82f6" }: { 
  position: [number, number, number]; 
  color?: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={3} rotationIntensity={2} floatIntensity={3}>
      <mesh ref={meshRef} position={position}>
        <octahedronGeometry args={[0.1]} />
        <meshStandardMaterial color={color} transparent opacity={0.7} />
      </mesh>
    </Float>
  );
}

// App feature indicators
function FeatureIndicator({ position, feature, icon }: { 
  position: [number, number, number]; 
  feature: string;
  icon: string;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.lookAt(state.camera.position);
      groupRef.current.rotation.z = 0; // Keep upright
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.5} floatIntensity={2}>
      <group ref={groupRef} position={position}>
        {/* Background panel */}
        <mesh position={[0, 0, -0.1]}>
          <planeGeometry args={[2, 0.8]} />
          <meshStandardMaterial 
            color="white" 
            transparent 
            opacity={0.9} 
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Feature icon */}
        <Text
          position={[-0.6, 0.1, 0]}
          fontSize={0.3}
          color="#f59e0b"
          anchorX="center"
          anchorY="middle"
        >
          {icon}
        </Text>

        {/* Feature text */}
        <Text
          position={[0.2, 0, 0]}
          fontSize={0.15}
          color="#1e3a8a"
          anchorX="left"
          anchorY="middle"
          maxWidth={1.2}
        >
          {feature}
        </Text>
      </group>
    </Float>
  );
}

export default function FloatingElements() {
  // Islamic verses for floating text
  const verses = [
    "وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ",
    "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
    "وَقُلْ رَبِّ زِدْنِي عِلْمًا"
  ];

  // App features for indicators
  const features = [
    { text: "AI Verse Recognition", icon: "🤖" },
    { text: "Live Translations", icon: "🌐" },
    { text: "Prayer Analytics", icon: "📊" },
    { text: "Community Engagement", icon: "👥" }
  ];

  return (
    <group>
      {/* Floating Quranic verses */}
      {verses.map((verse, index) => (
        <FloatingVerse
          key={`verse-${index}`}
          position={[
            -5 + index * 5,
            2 + Math.sin(index) * 2,
            -3 - index
          ]}
          text={verse}
          scale={0.8}
        />
      ))}

      {/* Islamic symbols */}
      <FloatingSymbol position={[-6, 4, -2]} symbol="☪️" color="#0d9488" scale={0.8} />
      <FloatingSymbol position={[7, 3, -3]} symbol="🕌" color="#3b82f6" scale={0.7} />
      <FloatingSymbol position={[-4, -3, -1]} symbol="📿" color="#7c3aed" scale={0.6} />
      <FloatingSymbol position={[5, -2, -4]} symbol="🤲" color="#f59e0b" scale={0.9} />

      {/* Feature indicators */}
      {features.map((feature, index) => (
        <FeatureIndicator
          key={`feature-${index}`}
          position={[
            -8 + index * 5,
            -1 + Math.cos(index) * 2,
            -2 - index * 0.5
          ]}
          feature={feature.text}
          icon={feature.icon}
        />
      ))}

      {/* Floating particles */}
      {Array.from({ length: 20 }, (_, i) => (
        <FloatingParticle
          key={`particle-${i}`}
          position={[
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 10,
            -2 - Math.random() * 8
          ]}
          color={
            i % 4 === 0 ? "#3b82f6" :
            i % 4 === 1 ? "#0d9488" :
            i % 4 === 2 ? "#f59e0b" : "#7c3aed"
          }
        />
      ))}

      {/* Ambient light rays */}
      {Array.from({ length: 8 }, (_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const x = Math.cos(angle) * 15;
        const y = Math.sin(angle) * 8;
        
        return (
          <Float key={`ray-${i}`} speed={0.5} rotationIntensity={0.2} floatIntensity={1}>
            <mesh position={[x, y, -10]} rotation={[0, 0, angle]}>
              <cylinderGeometry args={[0.05, 0.05, 8, 4]} />
              <meshStandardMaterial 
                color="#f59e0b" 
                transparent 
                opacity={0.3}
                emissive="#f59e0b"
                emissiveIntensity={0.2}
              />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}
