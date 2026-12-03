import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars, MeshDistortMaterial } from '@react-three/drei'
import { useRef } from 'react'

function FloatingOrb() {
  const orbRef = useRef(null)

  useFrame((state, delta) => {
    if (orbRef.current) {
      orbRef.current.rotation.x += delta * 0.15
      orbRef.current.rotation.y += delta * 0.2
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.8}>
      <mesh ref={orbRef} position={[2, 0, 0]}>
        <icosahedronGeometry args={[1.3, 4]} />

        <MeshDistortMaterial
          color="#2563eb"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.45}
        />
      </mesh>

      <mesh position={[2, 0, 0]}>
        <torusGeometry args={[1.8, 0.008, 16, 100]} />
        <meshBasicMaterial color="#60a5fa" transparent opacity={0.5} />
      </mesh>
    </Float>
  )
}

function Scene3D() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 6], fov: 55 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[5, 5, 5]} intensity={2} />

        <Stars
          radius={80}
          depth={40}
          count={1200}
          factor={3}
          fade
          speed={0.5}
        />

        <FloatingOrb />
      </Canvas>
    </div>
  )
}

export default Scene3D