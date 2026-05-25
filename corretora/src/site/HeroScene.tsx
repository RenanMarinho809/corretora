import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import type { Group } from 'three'

function House({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<Group>(null)

  const colors = useMemo(
    () => ({
      base: '#0f172a',
      roof: '#D4AF37',
      accent: '#e2e8f0',
    }),
    [],
  )

  useFrame((state) => {
    if (!group.current) return
    if (reducedMotion) return
    const t = state.clock.getElapsedTime()
    group.current.rotation.y = t * 0.25
    group.current.rotation.x = Math.sin(t * 0.6) * 0.05
  })

  return (
    <group ref={group} position={[0, -0.15, 0]}>
      <mesh position={[0, -0.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.55, 0.9, 1.2]} />
        <meshStandardMaterial color={colors.base} metalness={0.45} roughness={0.35} />
      </mesh>

      <mesh position={[0, 0.65, 0]} rotation={[0, 0, 0]} castShadow>
        <coneGeometry args={[1.25, 0.75, 4]} />
        <meshStandardMaterial color={colors.roof} metalness={0.6} roughness={0.25} />
      </mesh>

      <mesh position={[0, -0.18, 0.62]} castShadow>
        <boxGeometry args={[0.3, 0.5, 0.05]} />
        <meshStandardMaterial color={colors.accent} metalness={0.2} roughness={0.65} />
      </mesh>

      <mesh position={[-0.46, 0.05, 0.62]} castShadow>
        <boxGeometry args={[0.32, 0.26, 0.05]} />
        <meshStandardMaterial color="#0b1324" metalness={0.2} roughness={0.3} />
      </mesh>

      <mesh position={[0.46, 0.05, 0.62]} castShadow>
        <boxGeometry args={[0.32, 0.26, 0.05]} />
        <meshStandardMaterial color="#0b1324" metalness={0.2} roughness={0.3} />
      </mesh>

      <mesh position={[0, -0.52, 0]} receiveShadow>
        <cylinderGeometry args={[2.4, 2.4, 0.08, 40]} />
        <meshStandardMaterial color="#020617" metalness={0.15} roughness={0.9} />
      </mesh>
    </group>
  )
}

export default function HeroScene({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.6, 3.2], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={['#05060a']} />
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[3, 4, 2]}
        intensity={1.6}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-3, 1, 2]} intensity={0.7} color="#D4AF37" />
      <House reducedMotion={reducedMotion} />
    </Canvas>
  )
}
