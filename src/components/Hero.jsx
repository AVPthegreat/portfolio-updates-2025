import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text3D, OrbitControls, Center, Float } from '@react-three/drei'
import * as THREE from 'three'
import './Hero.css'

// Particle Grid Background
function ParticleGrid() {
  const particlesRef = useRef()
  const count = 2000

  const positions = useMemo(() => {
    const positions = new Float32Array(count * 3)
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 50
      positions[i * 3 + 1] = (Math.random() - 0.5) * 50
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30
    }
    
    return positions
  }, [])

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05
      particlesRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        color="#00d9ff"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

// Animated Grid
function AnimatedGrid() {
  const gridRef = useRef()

  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.position.z = (state.clock.elapsedTime * 2) % 20 - 10
    }
  })

  return (
    <group>
      <gridHelper
        ref={gridRef}
        args={[50, 50, '#b300ff', '#00d9ff']}
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, -10]}
      />
      <gridHelper
        args={[50, 50, '#00d9ff', '#b300ff']}
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 10]}
      />
    </group>
  )
}

// 3D Holographic Text
function HolographicText({ name = "YOUR NAME" }) {
  const textRef = useRef()

  useFrame((state) => {
    if (textRef.current) {
      textRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.3
      textRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
      textRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
    }
  })

  return (
    <Float
      speed={2}
      rotationIntensity={0.3}
      floatIntensity={0.5}
    >
      <Center>
        <mesh ref={textRef}>
          <textGeometry
            args={[
              name,
              {
                font: undefined, // Will use default font
                size: 1.5,
                height: 0.3,
                curveSegments: 12,
                bevelEnabled: true,
                bevelThickness: 0.02,
                bevelSize: 0.02,
                bevelOffset: 0,
                bevelSegments: 5,
              },
            ]}
          />
          <meshStandardMaterial
            color="#00d9ff"
            emissive="#00d9ff"
            emissiveIntensity={0.5}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </Center>
    </Float>
  )
}

// Main Hero Component
export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-canvas-container">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 75 }}
          gl={{ antialias: true, alpha: true }}
        >
          <color attach="background" args={['#0a0a0f']} />
          <fog attach="fog" args={['#0a0a0f', 10, 30]} />
          
          {/* Lighting */}
          <ambientLight intensity={0.2} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#00d9ff" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#b300ff" />
          <spotLight
            position={[0, 5, 0]}
            intensity={1}
            angle={0.6}
            penumbra={1}
            color="#0ff"
          />
          
          {/* 3D Elements */}
          <ParticleGrid />
          <AnimatedGrid />
          <HolographicText name="DIGITAL AURA" />
          
          {/* Controls - Subtle */}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
        </Canvas>
      </div>
      
      <div className="hero-content">
        <div className="hero-text">
          <h2 className="hero-subtitle glow-text">WELCOME TO THE FUTURE</h2>
          <p className="hero-description">
            Full Stack Developer • Creative Technologist • Digital Artist
          </p>
          <div className="hero-cta">
            <button className="magnetic-btn primary-btn">
              EXPLORE WORK
            </button>
            <button className="magnetic-btn secondary-btn">
              GET IN TOUCH
            </button>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="scroll-line"></div>
        <span>SCROLL</span>
      </div>
    </section>
  )
}
