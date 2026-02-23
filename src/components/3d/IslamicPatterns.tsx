import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

// Individual geometric pattern component
function GeometricPattern({ position, scale = 1, color = "#3b82f6" }: { 
  position: [number, number, number]; 
  scale?: number;
  color?: string;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group ref={groupRef} position={position} scale={scale}>
        {/* Central octagon */}
        <mesh rotation={[0, 0, Math.PI / 8]}>
          <cylinderGeometry args={[0.8, 0.8, 0.1, 8]} />
          <meshStandardMaterial color={color} transparent opacity={0.7} />
        </mesh>

        {/* Surrounding stars */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const angle = (i / 8) * Math.PI * 2;
          const x = Math.cos(angle) * 1.5;
          const y = Math.sin(angle) * 1.5;
          
          return (
            <mesh key={i} position={[x, y, 0]} rotation={[0, 0, angle]}>
              <cylinderGeometry args={[0.3, 0.3, 0.05, 6]} />
              <meshStandardMaterial color="#f59e0b" transparent opacity={0.8} />
            </mesh>
          );
        })}

        {/* Inner decorative elements */}
        {[0, 1, 2, 3].map((i) => {
          const angle = (i / 4) * Math.PI * 2;
          const x = Math.cos(angle) * 0.4;
          const y = Math.sin(angle) * 0.4;
          
          return (
            <mesh key={`inner-${i}`} position={[x, y, 0.1]} rotation={[0, 0, angle + Math.PI / 4]}>
              <boxGeometry args={[0.2, 0.2, 0.05]} />
              <meshStandardMaterial color="#0d9488" transparent opacity={0.9} />
            </mesh>
          );
        })}
      </group>
    </Float>
  );
}

// Arabesque pattern component
function ArabesquePattern({ position, scale = 1 }: { 
  position: [number, number, number]; 
  scale?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.1;
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
      <group ref={groupRef} position={position} scale={scale}>
        {/* Curved elements creating arabesque pattern */}
        {[0, 1, 2, 3].map((i) => {
          const angle = (i / 4) * Math.PI * 2;
          const x = Math.cos(angle) * 0.8;
          const y = Math.sin(angle) * 0.8;
          
          return (
            <group key={i} position={[x, y, 0]} rotation={[0, 0, angle]}>
              <mesh>
                <torusGeometry args={[0.4, 0.1, 8, 16, Math.PI]} />
                <meshStandardMaterial color="#7c3aed" transparent opacity={0.7} />
              </mesh>
              <mesh position={[0.4, 0, 0]}>
                <sphereGeometry args={[0.15, 8, 8]} />
                <meshStandardMaterial color="#ec4899" transparent opacity={0.8} />
              </mesh>
            </group>
          );
        })}
      </group>
    </Float>
  );
}

export default function IslamicPatterns() {
  return (
    <group>
      {/* Background geometric patterns */}
      <GeometricPattern position={[-8, 3, -3]} scale={0.5} color="#3b82f6" />
      <GeometricPattern position={[8, -2, -4]} scale={0.7} color="#0d9488" />
      <GeometricPattern position={[-5, -4, -2]} scale={0.4} color="#f59e0b" />
      <GeometricPattern position={[6, 4, -5]} scale={0.6} color="#7c3aed" />
      
      {/* Arabesque patterns */}
      <ArabesquePattern position={[-10, 0, -6]} scale={0.3} />
      <ArabesquePattern position={[10, 2, -7]} scale={0.4} />
      <ArabesquePattern position={[0, -6, -4]} scale={0.5} />
      
      {/* Additional small decorative elements */}
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const radius = 12;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const z = -8 + Math.sin(i) * 2;
        
        return (
          <Float key={`deco-${i}`} speed={1 + i * 0.1} rotationIntensity={0.5} floatIntensity={1}>
            <mesh position={[x, y, z]} rotation={[i, i * 0.5, 0]}>
              <octahedronGeometry args={[0.2]} />
              <meshStandardMaterial 
                color={i % 3 === 0 ? "#f59e0b" : i % 3 === 1 ? "#3b82f6" : "#0d9488"} 
                transparent 
                opacity={0.6} 
              />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}
