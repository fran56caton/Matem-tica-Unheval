import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

const MATH_SYMBOLS = ['∑', '∫', 'π', '∞', '∇', '∂', 'Ω', 'μ', 'λ', 'θ', 'Δ', 'e=mc²', 'f(x)'];

function FloatingSymbols() {
  const group = useRef<THREE.Group>(null);
  
  const symbols = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      symbol: MATH_SYMBOLS[Math.floor(Math.random() * MATH_SYMBOLS.length)],
      position: [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 10 - 5
      ] as [number, number, number],
      rotation: [
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        0
      ] as [number, number, number],
      scale: Math.random() * 0.5 + 0.2
    }));
  }, []);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.05;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.1;
    }
  });

  return (
    <group ref={group}>
      {symbols.map((item, i) => (
        <Float key={i} speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <Text
            position={item.position}
            rotation={item.rotation}
            fontSize={item.scale}
            color="rgba(255,255,255,0.15)"
            font="https://fonts.gstatic.com/s/spacegrotesk/v15/V8mDoQDjQSkGz11stGaxI_06rYh7f4s.woff2"
          >
            {item.symbol}
          </Text>
        </Float>
      ))}
    </group>
  );
}

export function MathCanvas() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        <FloatingSymbols />
      </Canvas>
    </div>
  );
}
