import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  Environment,
  Float,
  ContactShadows,
  useGLTF,
  Html
} from '@react-three/drei'

import * as THREE from 'three'

const MODEL_PATH = '/models/premium-smartphone.glb'

function PhoneModel() {
  const group = useRef()
  const { scene } = useGLTF(MODEL_PATH)

  const phone = useMemo(() => {
    const clone = scene.clone(true)

    const box = new THREE.Box3().setFromObject(clone)
    const center = box.getCenter(new THREE.Vector3())
    const size = box.getSize(new THREE.Vector3())

    // Center the phone model.
    clone.position.sub(center)

    // Reduce phone size while preserving proportions.
    const scale = 2.85 / size.y
    clone.scale.setScalar(scale)

    return clone
  }, [scene])

  useFrame((state, delta) => {
    if (!group.current) return

    // Scroll-controlled rotation.
    const scrollProgress = THREE.MathUtils.clamp(
      window.scrollY / (window.innerHeight * 2.5),
      0,
      1
    )

    const targetRotation =
      -0.45 + scrollProgress * Math.PI * 2

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetRotation,
      3.5,
      delta
    )

    // Subtle perspective tilt.
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      0.04 + Math.sin(scrollProgress * Math.PI) * 0.12,
      3,
      delta
    )
  })

  return (
   <group ref={group} position={[0, -1.4, 0]}>
      <primitive object={phone} />
    </group>
  )
}

function Loading() {
  return (
    <Html center>
      <div className="phone-loading">
        Preparing experience...
      </div>
    </Html>
  )
}

export default function PhoneScene() {
  return (
    <div className="phone-scene">

      <Canvas
        camera={{
          position: [0, 0, 7.5],
          fov: 38
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance'
        }}
      >

        {/* Ambient lighting */}
        <ambientLight intensity={1.2} />

        {/* Main lighting */}
        <directionalLight
          position={[4, 5, 6]}
          intensity={3}
        />

        {/* Blue edge lighting */}
        <spotLight
          position={[-4, 3, 4]}
          intensity={3}
          color="#087bff"
        />

        <pointLight
          position={[3, -3, -2]}
          intensity={2.5}
          color="#00b7ff"
        />

        <Suspense fallback={<Loading />}>

          {/* Floating phone animation */}
          <Float
            speed={1.1}
            rotationIntensity={0.025}
            floatIntensity={0.12}
          >
            <PhoneModel />
          </Float>

          <Environment preset="studio" />

        </Suspense>

        {/* Ground shadow */}
        <ContactShadows
          position={[0, -1.9, 0]}
          opacity={0.4}
          scale={5}
          blur={2.5}
          far={4}
        />

      </Canvas>

      {/* Decorative effects */}
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="phone-glow" />

    </div>
  )
}

useGLTF.preload(MODEL_PATH)
