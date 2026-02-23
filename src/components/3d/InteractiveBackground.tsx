import { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Plane, useTexture } from "@react-three/drei";
import * as THREE from "three";
import ParticleSystem from "./ParticleSystem";

export default function InteractiveBackground() {
  const { viewport, camera, mouse } = useThree();
  const meshRef = useRef<THREE.Mesh>(null);
  const [time, setTime] = useState(0);

  useFrame((state) => {
    setTime(state.clock.elapsedTime);
    
    if (meshRef.current) {
      // Interactive wave effect based on mouse position
      const material = meshRef.current.material as THREE.ShaderMaterial;
      if (material.uniforms) {
        material.uniforms.u_time.value = time;
        material.uniforms.u_mouse.value.set(mouse.x, mouse.y);
      }
    }
  });

  // Custom shader material for animated background
  const shaderMaterial = new THREE.ShaderMaterial({
    uniforms: {
      u_time: { value: 0 },
      u_mouse: { value: new THREE.Vector2() },
      u_resolution: { value: new THREE.Vector2(viewport.width, viewport.height) }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float u_time;
      uniform vec2 u_mouse;
      uniform vec2 u_resolution;
      varying vec2 vUv;
      
      // Islamic geometric pattern function
      float islamicPattern(vec2 uv, float time) {
        uv *= 8.0;
        vec2 grid = fract(uv) - 0.5;
        float dist = length(grid);
        
        // Create octagonal pattern
        float angle = atan(grid.y, grid.x);
        float octagon = cos(angle * 4.0) * 0.3 + 0.7;
        
        float pattern = smoothstep(octagon - 0.1, octagon + 0.1, dist);
        pattern *= sin(time * 0.5 + uv.x * 0.5) * 0.1 + 0.9;
        
        return pattern;
      }
      
      void main() {
        vec2 uv = vUv;
        
        // Mouse interaction
        vec2 mouseEffect = (u_mouse - uv) * 2.0;
        float mouseDist = length(mouseEffect);
        float mouseRipple = sin(mouseDist * 20.0 - u_time * 3.0) * exp(-mouseDist * 3.0) * 0.1;
        
        // Islamic pattern
        float pattern = islamicPattern(uv + mouseRipple, u_time);
        
        // Color gradient
        vec3 color1 = vec3(0.118, 0.227, 0.541); // Islamic blue
        vec3 color2 = vec3(0.051, 0.584, 0.533); // Islamic teal  
        vec3 color3 = vec3(0.965, 0.620, 0.043); // Islamic gold
        
        vec3 finalColor = mix(color1, color2, uv.y);
        finalColor = mix(finalColor, color3, pattern * 0.1);
        
        // Add subtle noise
        finalColor += sin(uv.x * 100.0 + u_time) * sin(uv.y * 100.0 + u_time) * 0.01;
        
        gl_FragColor = vec4(finalColor, 0.3);
      }
    `,
    transparent: true,
    side: THREE.DoubleSide
  });

  return (
    <group>
      {/* Animated background plane */}
      <Plane
        ref={meshRef}
        args={[viewport.width * 2, viewport.height * 2]}
        material={shaderMaterial}
        position={[0, 0, -15]}
      />
      
      {/* Multiple particle systems for depth */}
      <ParticleSystem 
        count={150} 
        colors={["#3b82f6", "#0d9488"]} 
        size={0.015} 
        speed={0.3}
        spread={12}
        opacity={0.4}
      />
      
      <ParticleSystem 
        count={100} 
        colors={["#f59e0b", "#7c3aed"]} 
        size={0.025} 
        speed={0.2}
        spread={20}
        opacity={0.3}
      />
      
      <ParticleSystem 
        count={80} 
        colors={["#ec4899", "#06b6d4"]} 
        size={0.01} 
        speed={0.8}
        spread={8}
        opacity={0.6}
      />
    </group>
  );
}