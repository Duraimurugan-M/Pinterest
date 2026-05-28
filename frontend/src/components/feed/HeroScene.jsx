import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";

function FloatingMesh({ position, color, speed }) {
  const ref = useRef(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.x = clock.elapsedTime * speed;
    ref.current.rotation.y = clock.elapsedTime * speed * 0.8;
  });
  return (
    <mesh ref={ref} position={position}>
      <icosahedronGeometry args={[1.1, 1]} />
      <meshStandardMaterial color={color} roughness={0.35} metalness={0.25} />
    </mesh>
  );
}

export default function HeroScene() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 opacity-70">
      <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 4, 4]} intensity={1.2} />
        <FloatingMesh position={[-2.8, 0.8, 0]} color="#e11d48" speed={0.28} />
        <FloatingMesh position={[2.6, -0.2, -0.8]} color="#10b981" speed={0.2} />
        <FloatingMesh position={[0.4, 1.8, -1.4]} color="#f97316" speed={0.16} />
      </Canvas>
    </div>
  );
}
