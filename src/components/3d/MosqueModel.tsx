import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Box, Cone, Cylinder } from "@react-three/drei";
import * as THREE from "three";

export default function MosqueModel({ position = [0, 0, 0] }: { position?: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Main building base */}
      <Box args={[4, 2, 3]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#e5e7eb" />
      </Box>

      {/* Main dome */}
      <Cylinder args={[1.5, 1.5, 1, 16]} position={[0, 1.5, 0]}>
        <meshStandardMaterial color="#3b82f6" />
      </Cylinder>

      {/* Dome top */}
      <Cone args={[1.5, 1, 16]} position={[0, 2.5, 0]}>
        <meshStandardMaterial color="#1e3a8a" />
      </Cone>

      {/* Minaret */}
      <Cylinder args={[0.3, 0.3, 4, 8]} position={[2.5, 1, 1]}>
        <meshStandardMaterial color="#f3f4f6" />
      </Cylinder>

      {/* Minaret dome */}
      <Cylinder args={[0.4, 0.4, 0.3, 8]} position={[2.5, 3.2, 1]}>
        <meshStandardMaterial color="#3b82f6" />
      </Cylinder>

      <Cone args={[0.4, 0.5, 8]} position={[2.5, 3.6, 1]}>
        <meshStandardMaterial color="#1e3a8a" />
      </Cone>

      {/* Side building */}
      <Box args={[2, 1.5, 2]} position={[-2, -0.25, 0]}>
        <meshStandardMaterial color="#f9fafb" />
      </Box>

      {/* Small dome on side building */}
      <Cylinder args={[0.8, 0.8, 0.5, 16]} position={[-2, 1, 0]}>
        <meshStandardMaterial color="#3b82f6" />
      </Cylinder>

      <Cone args={[0.8, 0.6, 16]} position={[-2, 1.55, 0]}>
        <meshStandardMaterial color="#1e3a8a" />
      </Cone>

      {/* Entrance arches */}
      <Box args={[0.2, 1.5, 0.5]} position={[1, 0, 1.6]}>
        <meshStandardMaterial color="#6b7280" />
      </Box>
      <Box args={[0.2, 1.5, 0.5]} position={[-1, 0, 1.6]}>
        <meshStandardMaterial color="#6b7280" />
      </Box>

      {/* Decorative elements */}
      <Box args={[0.1, 0.1, 0.1]} position={[0.5, 0.5, 1.6]}>
        <meshStandardMaterial color="#f59e0b" />
      </Box>
      <Box args={[0.1, 0.1, 0.1]} position={[-0.5, 0.5, 1.6]}>
        <meshStandardMaterial color="#f59e0b" />
      </Box>
    </group>
  );
}
