import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

interface EnhancedParticleSystemProps {
  count?: number;
  colors?: string[];
  size?: number;
  speed?: number;
  spread?: number;
  opacity?: number;
}

export default function EnhancedParticleSystem({
  count = 200,
  colors = ["#3b82f6", "#0d9488", "#f59e0b", "#ef4444", "#8b5cf6"],
  size = 0.02,
  speed = 0.3,
  spread = 30,
  opacity = 0.4,
}: EnhancedParticleSystemProps) {
  const ref = useRef<THREE.Points>(null);

  const [positions, velocities, colorArray] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const colorArray = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // Position
      positions[i * 3] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 1] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 2] = (Math.random() - 0.5) * spread;

      // Velocity
      velocities[i * 3] = (Math.random() - 0.5) * speed;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * speed;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * speed;

      // Color
      const color = new THREE.Color(colors[Math.floor(Math.random() * colors.length)]);
      colorArray[i * 3] = color.r;
      colorArray[i * 3 + 1] = color.g;
      colorArray[i * 3 + 2] = color.b;
    }

    return [positions, velocities, colorArray];
  }, [count, colors, speed, spread]);

  useFrame((state, delta) => {
    if (!ref.current) return;

    const positions = ref.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < count; i++) {
      // Update positions based on velocities
      positions[i * 3] += velocities[i * 3] * delta;
      positions[i * 3 + 1] += velocities[i * 3 + 1] * delta;
      positions[i * 3 + 2] += velocities[i * 3 + 2] * delta;

      // Boundary conditions - wrap around
      if (Math.abs(positions[i * 3]) > spread / 2) {
        velocities[i * 3] *= -1;
      }
      if (Math.abs(positions[i * 3 + 1]) > spread / 2) {
        velocities[i * 3 + 1] *= -1;
      }
      if (Math.abs(positions[i * 3 + 2]) > spread / 2) {
        velocities[i * 3 + 2] *= -1;
      }

      // Add some orbital motion
      const time = state.clock.getElapsedTime();
      positions[i * 3] += Math.sin(time + i * 0.1) * 0.01;
      positions[i * 3 + 1] += Math.cos(time + i * 0.15) * 0.01;
    }

    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <Points ref={ref} positions={positions} colors={colorArray}>
      <PointMaterial
        size={size}
        transparent
        opacity={opacity}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexColors
      />
    </Points>
  );
}