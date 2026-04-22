import { Canvas } from '@react-three/fiber'
import { Float } from '@react-three/drei'

function SimpleMac() {
  return (
    <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.2}>
      <mesh rotation={[-0.25, -0.4, 0]}>
        <boxGeometry args={[3, 0.15, 2]} />
        <meshStandardMaterial color="#444" metalness={0.8} roughness={0.3} />
      </mesh>
    </Float>
  )
}

export default function MacbookModel() {
  return (
    <div className="w-full h-[500px]">
      <Canvas camera={{ position: [0, 1.5, 6], fov: 40 }}>
        <ambientLight intensity={1} />
        <directionalLight position={[3, 5, 4]} intensity={2} />
        <SimpleMac />
      </Canvas>
    </div>
  )
}