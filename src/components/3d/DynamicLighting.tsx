import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function DynamicLighting() {
  const lightRef1 = useRef<THREE.PointLight>(null);
  const lightRef2 = useRef<THREE.PointLight>(null);
  const lightRef3 = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (lightRef1.current) {
      lightRef1.current.position.x = Math.sin(time * 0.5) * 15;
      lightRef1.current.position.z = Math.cos(time * 0.5) * 15;
      lightRef1.current.intensity = 0.3 + Math.sin(time * 2) * 0.2;
    }
    
    if (lightRef2.current) {
      lightRef2.current.position.x = Math.cos(time * 0.7) * 12;
      lightRef2.current.position.y = Math.sin(time * 0.8) * 8;
      lightRef2.current.intensity = 0.4 + Math.cos(time * 1.5) * 0.2;
    }
    
    if (lightRef3.current) {
      lightRef3.current.position.z = Math.sin(time * 0.6) * 10;
      lightRef3.current.position.y = Math.cos(time * 0.9) * 6;
      lightRef3.current.intensity = 0.2 + Math.sin(time * 3) * 0.15;
    }
  });

  return (
    <>
      <pointLight 
        ref={lightRef1}
        color="#3b82f6" 
        intensity={0.3}
        distance={20}
        position={[10, 5, 10]}
      />
      <pointLight 
        ref={lightRef2}
        color="#f59e0b" 
        intensity={0.4}
        distance={18}
        position={[-8, 3, -5]}
      />
      <pointLight 
        ref={lightRef3}
        color="#ef4444" 
        intensity={0.2}
        distance={15}
        position={[0, -5, 8]}
      />
      <pointLight 
        color="#8b5cf6" 
        intensity={0.25}
        distance={25}
        position={[0, 10, 0]}
      />
    </>
  );
}