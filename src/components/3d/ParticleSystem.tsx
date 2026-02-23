import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

interface ParticleSystemProps {
  count?: number;
  colors?: string[];
  size?: number;
  speed?: number;
  spread?: number;
  opacity?: number;
}

export default function ParticleSystem({
  count = 200,
  colors = ["#3b82f6", "#0d9488", "#f59e0b", "#7c3aed"],
  size = 0.02,
  speed = 0.5,
  spread = 15,
  opacity = 0.6
}: ParticleSystemProps) {
  const pointsRef = useRef<THREE.Points>(null);
  
  // Generate particle positions and colors
  const { positions, colorArray, scales } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colorArray = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      
      // Random positions in a sphere
      const radius = Math.random() * spread;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);
      
      // Random colors from palette
      const color = new THREE.Color(colors[Math.floor(Math.random() * colors.length)]);
      colorArray[i3] = color.r;
      colorArray[i3 + 1] = color.g;
      colorArray[i3 + 2] = color.b;
      
      // Random scales
      scales[i] = Math.random() * 0.5 + 0.5;
    }
    
    return { positions, colorArray, scales };
  }, [count, colors, spread]);

  useFrame((state) => {
    if (pointsRef.current) {
      const time = state.clock.elapsedTime * speed;
      
      // Animate particles
      const positionAttribute = pointsRef.current.geometry.getAttribute('position');
      const positions = positionAttribute.array as Float32Array;
      
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const originalX = positions[i3];
        const originalY = positions[i3 + 1];
        const originalZ = positions[i3 + 2];
        
        // Add floating motion
        positions[i3] = originalX + Math.sin(time + i * 0.1) * 0.1;
        positions[i3 + 1] = originalY + Math.cos(time + i * 0.15) * 0.1;
        positions[i3 + 2] = originalZ + Math.sin(time * 0.5 + i * 0.2) * 0.05;
      }
      
      positionAttribute.needsUpdate = true;
      
      // Rotate the entire system slowly
      pointsRef.current.rotation.y = time * 0.1;
      pointsRef.current.rotation.x = Math.sin(time * 0.2) * 0.1;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions}>
      <PointMaterial
        vertexColors
        size={size}
        sizeAttenuation={true}
        transparent
        opacity={opacity}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </Points>
  );
}