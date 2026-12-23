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

    // Calculate the original model dimensions.
    clone.updateMatrixWorld(true)

    const box = new THREE.Box3().setFromObject(clone)
    const center = box.getCenter(new THREE.Vector3())
    const size = box.getSize(new THREE.Vector3())

    // Scale the phone while preserving its proportions.
    const scale = 2.85 / Math.max(size.x, size.y, size.z)

    clone.scale.setScalar(scale)

    // Correctly centre the scaled model around its rotation pivot.
    clone.position.set(
      -center.x * scale,
      -center.y * scale,
      -center.z * scale
    )

    clone.updateMatrixWorld(true)

    return clone
  }, [scene])

  useFrame((state, delta) => {
    if (!group.current) return

    // Read page scroll.
    const scrollProgress = THREE.MathUtils.clamp(
      window.scrollY / (window.innerHeight * 2.5),
      0,
      1
    )

    // Rotate the phone around its OWN vertical axis.
    const targetRotation = -0.45 + scrollProgress * Math.PI * 2

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetRotation,
      3,
      delta
    )

    // Slight permanent diagonal tilt.
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      0.08,
      3,
      delta
    )

    group.current.rotation.z = THREE.MathUtils.damp(
      group.current.rotation.z,
      -0.08,
      3,
      delta
    )
  })

  return (
    <group ref={group} position={[0, -0.1, 0]}>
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

          {/* Phone stays in place while rotating */}
          <Float
            speed={1}
            rotationIntensity={0}
            floatIntensity={0.08}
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