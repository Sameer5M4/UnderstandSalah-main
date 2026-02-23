import { useMemo } from "react";
import { extend } from "@react-three/fiber";
import { shaderMaterial } from "@react-three/drei";
import * as THREE from "three";

// Enhanced shader material for card effects
const CardEffectMaterial = shaderMaterial(
  {
    time: 0,
    color1: new THREE.Color("#3b82f6"),
    color2: new THREE.Color("#0d9488"),
    opacity: 1.0,
    hovered: false,
  },
  // Vertex shader
  `
    varying vec2 vUv;
    varying vec3 vPosition;
    
    void main() {
      vUv = uv;
      vPosition = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  // Fragment shader
  `
    uniform float time;
    uniform vec3 color1;
    uniform vec3 color2;
    uniform float opacity;
    uniform bool hovered;
    
    varying vec2 vUv;
    varying vec3 vPosition;
    
    void main() {
      vec2 uv = vUv;
      
      // Create flowing gradient effect
      float wave = sin(uv.x * 10.0 + time * 2.0) * 0.1;
      float flow = sin(uv.y * 8.0 + time * 1.5) * 0.1;
      
      // Mix colors based on position and time
      vec3 color = mix(color1, color2, uv.y + wave + flow);
      
      // Add glow effect when hovered
      if (hovered) {
        float glow = 1.0 + sin(time * 5.0) * 0.3;
        color *= glow;
      }
      
      // Add subtle shimmer
      float shimmer = sin(uv.x * 50.0 + time * 10.0) * 0.05;
      color += shimmer;
      
      gl_FragColor = vec4(color, opacity);
    }
  `
);

extend({ CardEffectMaterial });

interface FeatureCardEnhancerProps {
  children: React.ReactNode;
  hovered?: boolean;
  color1?: string;
  color2?: string;
  time?: number;
}

export default function FeatureCardEnhancer({
  children,
  hovered = false,
  color1 = "#3b82f6",
  color2 = "#0d9488",
  time = 0
}: FeatureCardEnhancerProps) {
  const materialProps = useMemo(() => ({
    time,
    color1: new THREE.Color(color1),
    color2: new THREE.Color(color2),
    hovered,
    transparent: true,
    opacity: 0.8,
  }), [time, color1, color2, hovered]);

  return (
    <group>
      {children}
      {/* Enhanced visual effects overlay */}
      {hovered && (
        <mesh position={[0, 0, 0.1]}>
          <planeGeometry args={[4, 5]} />
          {/* @ts-ignore */}
          <cardEffectMaterial {...materialProps} />
        </mesh>
      )}
    </group>
  );
}