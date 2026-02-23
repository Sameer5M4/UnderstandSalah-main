import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Box, RoundedBox, Text, Float } from "@react-three/drei";
import * as THREE from "three";

interface ContactForm3DProps {
  position?: [number, number, number];
}

export default function ContactForm3D({ position = [0, 0, 0] }: ContactForm3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.elapsedTime;
      
      // Floating animation
      groupRef.current.position.y = position[1] + Math.sin(time * 0.6) * 0.2;
      
      // Interactive rotation on hover
      const targetRotationY = hovered ? Math.sin(time * 2) * 0.1 : 0;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y, 
        targetRotationY, 
        0.05
      );
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
      <group
        ref={groupRef}
        position={position}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        {/* Main form container */}
        <RoundedBox args={[8, 6, 1]} radius={0.2} position={[0, 0, 0]} castShadow receiveShadow>
          <meshStandardMaterial
            color="#ffffff"
            roughness={0.1}
            metalness={0.1}
            transparent
            opacity={0.95}
          />
        </RoundedBox>

        {/* Header section */}
        <RoundedBox args={[7.5, 1.5, 0.1]} radius={0.1} position={[0, 2, 0.6]} castShadow>
          <meshStandardMaterial
            color="#1e3a8a"
            emissive="#1e3a8a"
            emissiveIntensity={0.1}
          />
        </RoundedBox>

        {/* Title */}
        <Text
          position={[0, 2, 0.7]}
          fontSize={0.4}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          maxWidth={6}
          textAlign="center"
        >
          Get Started Today
        </Text>

        {/* Form fields visualization */}
        {[
          { label: "Organization Name", pos: [0, 0.8, 0.6] },
          { label: "Email Address", pos: [0, 0.2, 0.6] },
          { label: "Phone Number", pos: [0, -0.4, 0.6] },
          { label: "Message", pos: [0, -1.2, 0.6] }
        ].map((field, index) => (
          <group key={index}>
            <RoundedBox 
              args={[6, 0.4, 0.05]} 
              radius={0.02} 
              position={field.pos as [number, number, number]}
              castShadow
            >
              <meshStandardMaterial
                color="#f3f4f6"
                roughness={0.3}
              />
            </RoundedBox>
            
            <Text
              position={[field.pos[0] - 2.8, field.pos[1] + 0.3, field.pos[2]]}
              fontSize={0.15}
              color="#374151"
              anchorX="left"
              anchorY="middle"
            >
              {field.label}
            </Text>
          </group>
        ))}

        {/* Submit button */}
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
          <RoundedBox args={[3, 0.6, 0.2]} radius={0.1} position={[0, -2.2, 0.6]} castShadow>
            <meshStandardMaterial
              color="#0d9488"
              emissive="#0d9488"
              emissiveIntensity={hovered ? 0.3 : 0.1}
            />
          </RoundedBox>
          
          <Text
            position={[0, -2.2, 0.8]}
            fontSize={0.2}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            Request Demo
          </Text>
        </Float>

        {/* Decorative elements */}
        {Array.from({ length: 6 }, (_, i) => {
          const angle = (i / 6) * Math.PI * 2;
          const radius = 5;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          
          return (
            <Float key={`decoration-${i}`} speed={1 + i * 0.1} rotationIntensity={1}>
              <Box args={[0.1, 0.1, 0.1]} position={[x, y, 1]}>
                <meshStandardMaterial
                  color="#0d9488"
                  emissive="#0d9488"
                  emissiveIntensity={0.5}
                />
              </Box>
            </Float>
          );
        })}

        {/* Glow effect on hover */}
        {hovered && (
          <pointLight
            position={[0, 0, 2]}
            color="#0d9488"
            intensity={0.8}
            distance={8}
          />
        )}
      </group>
    </Float>
  );
}