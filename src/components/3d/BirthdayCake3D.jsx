import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, OrbitControls, Sparkles } from '@react-three/drei'

const material = (color, roughness = 0.45, metalness = 0) => (
  <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
)

function IcingDrips({ radius, y, count, color, size = 0.1 }) {
  return Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * Math.PI * 2
    return (
      <mesh
        key={index}
        position={[Math.cos(angle) * radius, y - (index % 2) * 0.045, Math.sin(angle) * radius]}
        scale={[1, 1.7 + (index % 3) * 0.2, 1]}
        castShadow
      >
        <sphereGeometry args={[size, 12, 12]} />
        {material(color, 0.3)}
      </mesh>
    )
  })
}

function Tier({ y, radius, height, body, icing, drips = 10 }) {
  return (
    <group position={[0, y, 0]}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius, height, 56]} />
        {material(body, 0.6)}
      </mesh>

      <mesh position={[0, height / 2, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[radius, 0.1, 16, 56]} />
        {material(icing, 0.28)}
      </mesh>

      <IcingDrips radius={radius} y={height / 2 - 0.08} count={drips} color={icing} />
    </group>
  )
}

function Candle({ x, z, color, lit, delay = 0 }) {
  const flame = useRef()
  useFrame(({ clock }) => {
    if (!flame.current) return
    const time = clock.elapsedTime * 9 + delay
    const flicker = lit ? 1 + Math.sin(time) * 0.12 + Math.sin(time * 2.3) * 0.05 : 0
    flame.current.scale.set(flicker, flicker * 1.5, flicker)
  })

  return (
    <group position={[x, 0.76, z]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.085, 0.085, 0.06, 16]} />
        {material('#FFF4DC', 0.4)}
      </mesh>
      <mesh position={[0, 0.28, 0]} castShadow>
        <cylinderGeometry args={[0.055, 0.055, 0.5, 14]} />
        {material(color, 0.35)}
      </mesh>
      <mesh position={[0, 0.54, 0]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshBasicMaterial color="#344B3B" />
      </mesh>
      <mesh ref={flame} position={[0, 0.66, 0]}>
        <sphereGeometry args={[0.085, 12, 12]} />
        <meshBasicMaterial color="#FFD27A" />
      </mesh>
      <mesh position={[0, 0.64, 0]} scale={[0.5, 0.8, 0.5]}>
        <sphereGeometry args={[0.085, 10, 10]} />
        <meshBasicMaterial color="#FFF4DC" />
      </mesh>
      {lit && (
        <pointLight
          position={[0, 0.75, 0]}
          intensity={0.45}
          distance={2.4}
          decay={2}
          color="#FFC76B"
        />
      )}
    </group>
  )
}

function Sprinkles() {
  const pieces = [
    [1.45, -0.02, 0.2, 0.4],
    [1.2, 0.18, 0.9, -0.5],
    [1.55, 0.34, -0.4, 0.9],
    [0.95, 0.95, 0.5, 0.2],
    [0.7, 1.1, -0.6, -0.7],
    [1.3, 0.75, 0.8, 1.2]
  ]
  return pieces.map(([x, y, z, rotation], index) => (
    <mesh key={index} position={[x, y, z]} rotation={[0, rotation, Math.PI / 2.5]}>
      <capsuleGeometry args={[0.035, 0.12, 4, 8]} />
      {material(index % 2 ? '#F5BFC1' : '#FFF4DC', 0.3)}
    </mesh>
  ))
}

function ReadySignal({ onReady }) {
  const fired = useRef(false)
  useFrame(() => {
    if (fired.current) return
    fired.current = true
    onReady?.()
  })
  return null
}

function Cake({ lit }) {
  const group = useRef()
  useFrame(({ clock }) => {
    if (!group.current) return
    group.current.position.y = Math.sin(clock.elapsedTime * 1.2) * 0.035
  })

  const candleColors = ['#F5BFC1', '#FFF4DC', '#C9DDBB', '#F5BFC1']
  const candles = Array.from({ length: 16 }, (_, index) => {
    const innerRing = index >= 10
    const ringIndex = innerRing ? index - 10 : index
    const ringCount = innerRing ? 6 : 10
    const angle = (ringIndex / ringCount) * Math.PI * 2 + (innerRing ? 0.18 : 0)
    const radius = innerRing ? 0.43 : 0.82
    return {
      index,
      x: Math.cos(angle) * radius,
      z: Math.sin(angle) * radius,
      color: candleColors[index % candleColors.length]
    }
  })

  return (
    <group ref={group} position={[0, -0.2, 0]}>
      {/* plate */}
      <mesh position={[0, -1.12, 0]} receiveShadow>
        <cylinderGeometry args={[2.15, 2.25, 0.1, 64]} />
        {material('#FFF4DC', 0.32)}
      </mesh>
      <mesh position={[0, -1.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.12, 0.035, 12, 64]} />
        {material('#E7D9B8', 0.4)}
      </mesh>

      <Tier y={-0.55} radius={1.65} height={0.95} body="#A8C69F" icing="#FFF4DC" drips={12} />
      <Tier y={0.3} radius={1.15} height={0.82} body="#C9DDBB" icing="#F5BFC1" drips={10} />

      {/* top surface + cherry */}
      <mesh position={[0, 0.72, 0]} receiveShadow>
        <cylinderGeometry args={[1.15, 1.15, 0.08, 56]} />
        {material('#FFF4DC', 0.3)}
      </mesh>
      <mesh position={[0, 0.84, 0]} castShadow>
        <sphereGeometry args={[0.16, 16, 16]} />
        {material('#E79A9D', 0.25)}
      </mesh>
      <mesh position={[0.04, 0.97, 0]} rotation={[0, 0, -0.4]}>
        <torusGeometry args={[0.07, 0.018, 8, 16, Math.PI]} />
        {material('#344B3B', 0.5)}
      </mesh>

      {candles.map((candle) => (
        <Candle
          key={candle.index}
          x={candle.x}
          z={candle.z}
          color={candle.color}
          lit={lit}
          delay={candle.index * 0.18}
        />
      ))}

      {/* macarons around the plate */}
      {Array.from({ length: 8 }, (_, index) => {
        const angle = (index / 8) * Math.PI * 2 + 0.2
        return (
          <mesh
            key={`macaron-${index}`}
            position={[Math.cos(angle) * 1.7, -0.32, Math.sin(angle) * 1.7]}
            castShadow
          >
            <sphereGeometry args={[0.13, 16, 16]} />
            {material(index % 2 ? '#F5BFC1' : '#FFF4DC', 0.2)}
          </mesh>
        )
      })}

      <Sprinkles />
    </group>
  )
}

export default function BirthdayCake3D({ lit, lowPower, onFailure, onReady }) {
  return (
    <Canvas
      camera={{ position: [0, 1.5, 6.4], fov: 38 }}
      dpr={lowPower ? 1 : [1, 1.75]}
      shadows={!lowPower}
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: !lowPower, powerPreference: 'low-power', alpha: true }}
      onCreated={({ gl }) => {
        gl.setClearColor('#000000', 0)
        // Some Android/WebView GPUs lose the context. Fall back to the SVG cake
        // instead of leaving the visitor with an empty stage.
        gl.domElement.addEventListener(
          'webglcontextlost',
          (event) => {
            event.preventDefault()
            onFailure?.()
          },
          { once: true }
        )
      }}
    >
      <ReadySignal onReady={onReady} />
      <ambientLight intensity={0.85} />
      <hemisphereLight args={['#FFF4DC', '#A8C69F', 0.55]} />
      <directionalLight
        position={[3.5, 5, 4]}
        intensity={1.25}
        castShadow={!lowPower}
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-3, 2, 2]} intensity={0.4} color="#F5BFC1" />

      <Cake lit={lit} />

      {lit && !lowPower && (
        <Sparkles
          count={18}
          scale={[3, 2, 3]}
          position={[0, 1.35, 0]}
          size={3}
          speed={0.28}
          color="#FFF4DC"
        />
      )}
      {!lowPower && (
        <ContactShadows
          position={[0, -1.18, 0]}
          opacity={0.32}
          scale={8}
          blur={2.6}
          far={3}
        />
      )}

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={1.1}
        minPolarAngle={Math.PI / 3.1}
        maxPolarAngle={Math.PI / 2.05}
      />
    </Canvas>
  )
}
