import { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float } from '@react-three/drei'
import * as THREE from 'three'
import { gsap } from 'gsap'

function MacBook() {
  const groupRef = useRef()
  const lidRef = useRef()
  const mouse = useRef({ x: 0, y: 0 })
  const scrollTarget = useRef(0)

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1
      const y = (e.clientY / window.innerHeight) * 2 - 1
      mouse.current = { x, y }
    }

    const handleScroll = () => {
      const maxScroll = window.innerHeight
      const progress = Math.min(window.scrollY / maxScroll, 1)
      scrollTarget.current = progress
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll)

    if (groupRef.current) {
      gsap.fromTo(
        groupRef.current.position,
        { y: -2.8, z: -1.2 },
        { y: 0, z: 0, duration: 2.2, ease: 'power4.out', delay: 0.2 }
      )

      gsap.fromTo(
        groupRef.current.rotation,
        { x: 0.22, y: Math.PI * 0.9, z: 0.08 },
        { x: -0.1, y: -0.45, z: 0, duration: 2.4, ease: 'power4.out', delay: 0.2 }
      )
    }

    if (lidRef.current) {
      gsap.fromTo(
        lidRef.current.rotation,
        { x: 1.55 },
        { x: 0.42, duration: 2, ease: 'power4.out', delay: 0.8 }
      )
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useFrame((state, delta) => {
    if (!groupRef.current || !lidRef.current) return

    const t = state.clock.elapsedTime

    const floatY = Math.sin(t * 1.2) * 0.06
    const floatZ = Math.cos(t * 0.8) * 0.04

    const targetRotY = -0.45 + mouse.current.x * 0.18 + scrollTarget.current * 0.35
    const targetRotX = -0.1 + mouse.current.y * 0.08 - scrollTarget.current * 0.12
    const targetPosX = mouse.current.x * 0.22
    const targetPosY = floatY - scrollTarget.current * 0.25
    const targetPosZ = floatZ - scrollTarget.current * 0.4

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      delta * 2.2
    )

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      delta * 2.2
    )

    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      targetPosX,
      delta * 2.2
    )

    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetPosY,
      delta * 2.2
    )

    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      targetPosZ,
      delta * 2.2
    )

    const lidTarget = 0.42 - scrollTarget.current * 0.18
    lidRef.current.rotation.x = THREE.MathUtils.lerp(
      lidRef.current.rotation.x,
      lidTarget,
      delta * 2
    )
  })

  const aluminumMaterial = new THREE.MeshStandardMaterial({
    color: '#7f818a',
    metalness: 0.95,
    roughness: 0.18,
  })

  const darkMaterial = new THREE.MeshStandardMaterial({
    color: '#111214',
    metalness: 0.65,
    roughness: 0.45,
  })

  const screenMaterial = new THREE.MeshStandardMaterial({
    color: '#0b1020',
    emissive: '#1d4f91',
    emissiveIntensity: 0.45,
    metalness: 0.08,
    roughness: 0.08,
  })

  return (
    <group ref={groupRef} scale={1.08} position={[0, 0, 0]}>
      {/* Base */}
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <boxGeometry args={[3.8, 0.12, 2.55]} />
        <primitive object={aluminumMaterial} attach="material" />
      </mesh>

      {/* Keyboard deck */}
      <mesh position={[0, 0.07, 0.08]}>
        <boxGeometry args={[3.25, 0.02, 1.75]} />
        <primitive object={darkMaterial} attach="material" />
      </mesh>

      {/* Trackpad */}
      <mesh position={[0, 0.072, 0.82]}>
        <boxGeometry args={[1.05, 0.01, 0.62]} />
        <meshStandardMaterial color="#8c8d94" metalness={0.55} roughness={0.3} />
      </mesh>

      {/* Keyboard blocks */}
      {Array.from({ length: 6 }).map((_, row) =>
        Array.from({ length: 12 }).map((_, col) => (
          <mesh
            key={`${row}-${col}`}
            position={[
              -1.35 + col * 0.245,
              0.083,
              -0.48 + row * 0.18,
            ]}
          >
            <boxGeometry args={[0.18, 0.012, 0.12]} />
            <meshStandardMaterial color="#1a1b1e" metalness={0.35} roughness={0.75} />
          </mesh>
        ))
      )}

      {/* Lid */}
      <group ref={lidRef} position={[0, 0.06, -1.24]} rotation={[0.42, 0, 0]}>
        {/* Lid back */}
        <mesh castShadow position={[0, 1.18, -0.02]}>
          <boxGeometry args={[3.8, 2.35, 0.08]} />
          <primitive object={aluminumMaterial} attach="material" />
        </mesh>

        {/* Apple logo */}
        <mesh position={[0, 1.18, 0.025]}>
          <circleGeometry args={[0.18, 32]} />
          <meshStandardMaterial color="#a7a9b1" metalness={1} roughness={0.18} />
        </mesh>

        {/* Black bezel */}
        <mesh position={[0, 1.18, -0.045]}>
          <boxGeometry args={[3.45, 2.05, 0.01]} />
          <meshStandardMaterial color="#090909" roughness={1} metalness={0.1} />
        </mesh>

        {/* Screen */}
        <mesh position={[0, 1.18, -0.052]}>
          <boxGeometry args={[3.22, 1.88, 0.005]} />
          <primitive object={screenMaterial} attach="material" />
        </mesh>

        {/* Screen glow layer */}
        <mesh position={[0, 1.18, -0.056]}>
          <planeGeometry args={[3.05, 1.72]} />
          <meshBasicMaterial
            color="#367cff"
            transparent
            opacity={0.16}
          />
        </mesh>
      </group>

      {/* Side ports */}
      <mesh position={[-1.93, 0.01, 0.25]}>
        <boxGeometry args={[0.05, 0.04, 0.14]} />
        <meshStandardMaterial color="#0b0b0c" metalness={0.95} roughness={0.2} />
      </mesh>

      <mesh position={[-1.93, 0.01, 0.5]}>
        <boxGeometry args={[0.05, 0.04, 0.14]} />
        <meshStandardMaterial color="#0b0b0c" metalness={0.95} roughness={0.2} />
      </mesh>

      <mesh position={[1.93, 0.01, 0.35]}>
        <boxGeometry args={[0.05, 0.04, 0.22]} />
        <meshStandardMaterial color="#0b0b0c" metalness={0.95} roughness={0.2} />
      </mesh>
    </group>
  )
}

function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.62, 0]} receiveShadow>
      <planeGeometry args={[20, 20]} />
      <meshStandardMaterial color="#050505" metalness={0.25} roughness={0.9} />
    </mesh>
  )
}

export default function MacbookModel() {
  return (
    <div className="w-full h-[520px] md:h-[680px]">
      <Canvas
        camera={{ position: [0, 1.4, 7], fov: 34 }}
        shadows
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#000000']} />

        <ambientLight intensity={0.65} />
        <directionalLight
          position={[4, 8, 4]}
          intensity={2.2}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight position={[-5, 3, 4]} intensity={1.6} color="#4d84ff" />
        <pointLight position={[5, 2, -3]} intensity={1.2} color="#d8e4ff" />
        <spotLight
          position={[0, 7, 3]}
          intensity={1.1}
          angle={0.38}
          penumbra={1}
          color="#ffffff"
        />

        <Float speed={1.1} rotationIntensity={0.06} floatIntensity={0.12}>
          <MacBook />
        </Float>

        <Floor />
        <Environment preset="city" />
      </Canvas>
    </div>
  )
}