import { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Box, Cone, Cylinder, Sphere, Float, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion-3d";

// Enhanced mosque model with better details and interactions
export default function EnhancedMosqueModel({ position = [0, 0, 0] }: { position?: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const { camera } = useThree();

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle floating motion
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      
      // Subtle rotation based on mouse position
      const mouse = state.mouse;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouse.x * 0.1,
        0.02
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -mouse.y * 0.05,
        0.02
      );

      // Scale effect on hover
      const targetScale = hovered ? 1.1 : 1;
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.05);
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
      <group 
        ref={groupRef} 
        position={position}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        {/* Main building base with better materials */}
        <Box args={[4, 2, 3]} position={[0, 0, 0]} castShadow receiveShadow>
          <meshStandardMaterial 
            color="#f8fafc" 
            roughness={0.3}
            metalness={0.1}
            emissive={hovered ? "#1e3a8a" : "#000000"}
            emissiveIntensity={hovered ? 0.1 : 0}
          />
        </Box>

        {/* Decorative arches */}
        {[-1.5, 0, 1.5].map((x, i) => (
          <group key={i} position={[x, 0, 1.6]}>
            <Box args={[0.8, 1.5, 0.1]} position={[0, 0, 0]}>
              <meshStandardMaterial color="#e5e7eb" />
            </Box>
            {/* Arch detail */}
            <Cylinder args={[0.4, 0.4, 0.1, 16, 1, false, 0, Math.PI]} 
              position={[0, 0.75, 0]} rotation={[0, 0, 0]}>
              <meshStandardMaterial color="#3b82f6" />
            </Cylinder>
          </group>
        ))}

        {/* Main dome with better geometry */}
        <Sphere args={[1.5, 32, 16]} position={[0, 1.5, 0]} castShadow>
          <meshStandardMaterial 
            color="#3b82f6" 
            roughness={0.2}
            metalness={0.3}
            emissive="#1e40af"
            emissiveIntensity={0.1}
          />
        </Sphere>

        {/* Dome finial */}
        <Cone args={[0.3, 1, 8]} position={[0, 2.8, 0]} castShadow>
          <meshStandardMaterial 
            color="#f59e0b" 
            emissive="#f59e0b"
            emissiveIntensity={0.2}
          />
        </Cone>

        {/* Enhanced minaret */}
        <group position={[2.5, 0, 1]}>
          <Cylinder args={[0.3, 0.35, 4, 12]} position={[0, 1, 0]} castShadow>
            <meshStandardMaterial 
              color="#f3f4f6" 
              roughness={0.4}
              metalness={0.1}
            />
          </Cylinder>
          
          {/* Minaret balcony */}
          <Cylinder args={[0.5, 0.5, 0.2, 16]} position={[0, 2.8, 0]}>
            <meshStandardMaterial color="#6b7280" />
          </Cylinder>
          
          {/* Minaret dome */}
          <Sphere args={[0.4, 16, 8]} position={[0, 3.2, 0]} castShadow>
            <meshStandardMaterial 
              color="#3b82f6" 
              roughness={0.2}
              metalness={0.3}
            />
          </Sphere>

          <Cone args={[0.2, 0.8, 8]} position={[0, 3.8, 0]} castShadow>
            <meshStandardMaterial 
              color="#f59e0b" 
              emissive="#f59e0b"
              emissiveIntensity={0.2}
            />
          </Cone>
        </group>

        {/* Side building with Islamic windows */}
        <Box args={[2, 1.5, 2]} position={[-2, -0.25, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#f9fafb" roughness={0.4} />
        </Box>

        {/* Islamic geometric windows */}
        {[-2.2, -1.8].map((x, i) => (
          <group key={i} position={[x, 0.2, 1.1]}>
            <Box args={[0.3, 0.6, 0.05]}>
              <meshStandardMaterial color="#1e3a8a" />
            </Box>
            <Box args={[0.25, 0.25, 0.06]} position={[0, 0.15, 0]}>
              <meshStandardMaterial color="#f59e0b" transparent opacity={0.7} />
            </Box>
          </group>
        ))}

        {/* Small dome on side building */}
        <Sphere args={[0.8, 16, 8]} position={[-2, 1, 0]} castShadow>
          <meshStandardMaterial 
            color="#3b82f6" 
            roughness={0.2}
            metalness={0.2}
          />
        </Sphere>

        <Cone args={[0.4, 0.6, 8]} position={[-2, 1.6, 0]} castShadow>
          <meshStandardMaterial 
            color="#f59e0b" 
            emissive="#f59e0b"
            emissiveIntensity={0.15}
          />
        </Cone>

        {/* Decorative Islamic stars */}
        {Array.from({ length: 6 }, (_, i) => {
          const angle = (i / 6) * Math.PI * 2;
          const radius = 3;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          
          return (
            <Float key={`star-${i}`} speed={2 + i * 0.1} rotationIntensity={1} floatIntensity={0.5}>
              <Cylinder 
                args={[0.1, 0.1, 0.05, 8]} 
                position={[x, 0.5 + Math.sin(i) * 0.3, z]}
                rotation={[0, angle, 0]}
              >
                <meshStandardMaterial 
                  color="#f59e0b" 
                  emissive="#f59e0b"
                  emissiveIntensity={0.3}
                  transparent
                  opacity={0.8}
                />
              </Cylinder>
            </Float>
          );
        })}

        {/* Ambient light rays from domes */}
        {hovered && (
          <>
            <pointLight 
              position={[0, 2, 0]} 
              color="#3b82f6" 
              intensity={0.5}
              distance={10}
            />
            <pointLight 
              position={[2.5, 3.5, 1]} 
              color="#f59e0b" 
              intensity={0.3}
              distance={8}
            />
          </>
        )}
      </group>
    </Float>
  );
}