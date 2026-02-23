import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Box, Text, RoundedBox, Float, Sphere } from "@react-three/drei";
import * as THREE from "three";

interface FeatureCard3DProps {
  position: [number, number, number];
  title: string;
  description: string;
  color: string;
  accentColor: string;
  icon?: string;
  index: number;
}

export default function FeatureCard3D({
  position,
  title,
  description,
  color,
  accentColor,
  index
}: FeatureCard3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.elapsedTime;
      
      // Floating animation with different phases for each card
      const floatOffset = index * 0.5;
      groupRef.current.position.y = position[1] + Math.sin(time * 0.8 + floatOffset) * 0.1;
      
      // Hover effects
      const targetScale = hovered ? 1.15 : 1;
      const targetRotationY = hovered ? Math.sin(time * 2) * 0.1 : 0;
      
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotationY, 0.05);
      
      // Click animation
      if (clicked) {
        groupRef.current.rotation.z = Math.sin(time * 10) * 0.1;
      } else {
        groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, 0, 0.1);
      }
    }
  });

  const handleClick = () => {
    setClicked(true);
    setTimeout(() => setClicked(false), 500);
  };

  return (
    <Float speed={1 + index * 0.2} rotationIntensity={0.3} floatIntensity={0.2}>
      <group
        ref={groupRef}
        position={position}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={handleClick}
      >
        {/* Card background with gradient effect */}
        <RoundedBox args={[3.5, 4.5, 0.4]} radius={0.15} position={[0, 0, 0]} castShadow receiveShadow>
          <meshStandardMaterial
            color={hovered ? "#ffffff" : color}
            roughness={0.2}
            metalness={0.3}
            emissive={hovered ? accentColor : color}
            emissiveIntensity={hovered ? 0.2 : 0.05}
            transparent
            opacity={0.95}
          />
        </RoundedBox>

        {/* Glowing accent border */}
        <RoundedBox args={[3.6, 4.6, 0.2]} radius={0.15} position={[0, 0, -0.25]}>
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={hovered ? 0.6 : 0.3}
            transparent
            opacity={0.8}
          />
        </RoundedBox>

        {/* Enhanced icon area with animation */}
        <Float speed={2 + index * 0.2} rotationIntensity={0.5} floatIntensity={0.3}>
          <RoundedBox args={[1.3, 1.3, 0.2]} radius={0.1} position={[0, 1.4, 0.3]} castShadow>
            <meshStandardMaterial
              color="#ffffff"
              emissive={accentColor}
              emissiveIntensity={0.4}
              roughness={0.1}
              metalness={0.2}
            />
          </RoundedBox>
          
          {/* Icon geometric pattern */}
          <Box args={[0.8, 0.8, 0.1]} position={[0, 1.4, 0.35]}>
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={0.8}
            />
          </Box>
        </Float>

        {/* Enhanced Title with better typography */}
        <Text
          position={[0, 0.5, 0.25]}
          fontSize={0.28}
          color={hovered ? "#1e3a8a" : "#ffffff"}
          anchorX="center"
          anchorY="middle"
          maxWidth={3}
          textAlign="center"
          letterSpacing={0.02}
        >
          {title}
        </Text>

        {/* Description with improved readability */}
        <Text
          position={[0, -0.6, 0.25]}
          fontSize={0.13}
          color={hovered ? "#374151" : "#e5e7eb"}
          anchorX="center"
          anchorY="middle"
          maxWidth={3}
          textAlign="center"
          lineHeight={1.4}
        >
          {description}
        </Text>

        {/* Feature highlights */}
        <group position={[0, -1.5, 0.25]}>
          {[...Array(3)].map((_, i) => (
            <Float key={`highlight-${i}`} speed={1.5 + i * 0.3} floatIntensity={0.2}>
              <Box args={[0.6, 0.08, 0.05]} position={[(i - 1) * 0.8, 0, 0]}>
                <meshStandardMaterial
                  color={accentColor}
                  emissive={accentColor}
                  emissiveIntensity={hovered ? 0.4 : 0.2}
                  transparent
                  opacity={0.8}
                />
              </Box>
            </Float>
          ))}
        </group>

        {/* Enhanced particle system around card */}
        {hovered && (
          <group>
            {/* Orbiting particles */}
            {Array.from({ length: 12 }, (_, i) => {
              const angle = (i / 12) * Math.PI * 2;
              const radius = 3 + Math.sin(i * 0.5) * 0.5;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius + Math.cos(i * 0.8) * 0.3;
              
              return (
                <Float key={`particle-${i}`} speed={2 + i * 0.1} rotationIntensity={3} floatIntensity={0.8}>
                  <Box args={[0.08, 0.08, 0.08]} position={[x, y, 0.6 + Math.sin(i) * 0.2]}>
                    <meshStandardMaterial
                      color={accentColor}
                      emissive={accentColor}
                      emissiveIntensity={1}
                      transparent
                      opacity={0.9}
                    />
                  </Box>
                </Float>
              );
            })}
            
            {/* Energy rings */}
            {[...Array(3)].map((_, ringIndex) => (
              <group key={`ring-${ringIndex}`} position={[0, 0, 0]}>
                {Array.from({ length: 8 }, (_, i) => {
                  const angle = (i / 8) * Math.PI * 2;
                  const radius = 2.2 + ringIndex * 0.4;
                  const x = Math.cos(angle) * radius;
                  const y = Math.sin(angle) * radius;
                  
                  return (
                    <Float key={`ring-particle-${i}`} speed={1.5 + ringIndex * 0.3} floatIntensity={0.1}>
                      <Sphere args={[0.03]} position={[x, y, 0.3 + ringIndex * 0.1]}>
                        <meshStandardMaterial
                          color="#ffffff"
                          emissive={accentColor}
                          emissiveIntensity={0.8}
                          transparent
                          opacity={0.7 - ringIndex * 0.1}
                        />
                      </Sphere>
                    </Float>
                  );
                })}
              </group>
            ))}
          </group>
        )}

        {/* Enhanced lighting effects */}
        {hovered && (
          <>
            <pointLight
              position={[0, 0, 2]}
              color={accentColor}
              intensity={0.8}
              distance={8}
            />
            <pointLight
              position={[2, 2, 1]}
              color="#ffffff"
              intensity={0.3}
              distance={6}
            />
            <spotLight
              position={[0, 3, 2]}
              target-position={[0, 0, 0]}
              angle={Math.PI / 3}
              penumbra={0.5}
              intensity={0.4}
              color={accentColor}
              distance={10}
            />
          </>
        )}

        {/* Background ambient glow */}
        <pointLight
          position={[0, 0, -1]}
          color={color}
          intensity={0.15}
          distance={6}
        />
      </group>
    </Float>
  );
}