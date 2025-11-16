import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere, MeshDistortMaterial, Html } from '@react-three/drei'
import { motion } from 'framer-motion'
import * as THREE from 'three'
import './Contact.css'

// Contact pin data
const contactPoints = [
  {
    id: 'email',
    position: [1.2, 0.5, 0.5],
    icon: '✉',
    label: 'Email',
    value: 'your.email@domain.com',
    link: 'mailto:your.email@domain.com',
    color: '#00d9ff'
  },
  {
    id: 'github',
    position: [-0.8, 0.8, 0.8],
    icon: '⚡',
    label: 'GitHub',
    value: '@yourusername',
    link: 'https://github.com/yourusername',
    color: '#b300ff'
  },
  {
    id: 'linkedin',
    position: [0.5, -1, 0.8],
    icon: '💼',
    label: 'LinkedIn',
    value: '/in/yourname',
    link: 'https://linkedin.com/in/yourname',
    color: '#0ff'
  }
]

// Contact Pin Component
function ContactPin({ position, icon, label, isActive, onClick, color }) {
  const pinRef = useRef()
  
  useFrame((state) => {
    if (pinRef.current) {
      const scale = isActive ? 1.5 : 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1
      pinRef.current.scale.setScalar(scale)
    }
  })

  return (
    <group position={position} onClick={onClick}>
      <mesh ref={pinRef}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <Html distanceFactor={10}>
        <div className={`pin-label ${isActive ? 'active' : ''}`}>
          <span className="pin-icon">{icon}</span>
        </div>
      </Html>
    </group>
  )
}

// Interactive Globe
function InteractiveGlobe({ onPinClick, activePin }) {
  const globeRef = useRef()
  const particlesRef = useRef()

  useFrame((state) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += 0.002
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05
    }
  })

  // Create particle ring around globe
  const particleCount = 100
  const particles = new Float32Array(particleCount * 3)
  for (let i = 0; i < particleCount; i++) {
    const angle = (i / particleCount) * Math.PI * 2
    const radius = 2.5
    particles[i * 3] = Math.cos(angle) * radius
    particles[i * 3 + 1] = (Math.random() - 0.5) * 0.5
    particles[i * 3 + 2] = Math.sin(angle) * radius
  }

  return (
    <group>
      {/* Particle Ring */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={particles}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          color="#00d9ff"
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Main Globe */}
      <Sphere ref={globeRef} args={[1.5, 64, 64]}>
        <MeshDistortMaterial
          color="#0a0a0f"
          attach="material"
          distort={0.3}
          speed={1.5}
          roughness={0.4}
          metalness={0.8}
          emissive="#00d9ff"
          emissiveIntensity={0.2}
          wireframe
        />
      </Sphere>

      {/* Contact Pins */}
      {contactPoints.map((point) => (
        <ContactPin
          key={point.id}
          position={point.position}
          icon={point.icon}
          label={point.label}
          color={point.color}
          isActive={activePin === point.id}
          onClick={() => onPinClick(point)}
        />
      ))}

      {/* Ambient glow */}
      <Sphere args={[1.8, 32, 32]}>
        <meshBasicMaterial
          color="#00d9ff"
          transparent
          opacity={0.05}
          side={THREE.BackSide}
        />
      </Sphere>
    </group>
  )
}

export default function Contact() {
  const [activePin, setActivePin] = useState(null)
  const [selectedContact, setSelectedContact] = useState(null)

  const handlePinClick = (point) => {
    setActivePin(point.id)
    setSelectedContact(point)
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title glow-text">GET IN TOUCH</h2>
          <p className="section-subtitle">Let's create something extraordinary together</p>
        </motion.div>

        <div className="contact-content">
          <div className="globe-container">
            <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
              <color attach="background" args={['#0a0a0f']} />
              <ambientLight intensity={0.3} />
              <pointLight position={[10, 10, 10]} intensity={1} color="#00d9ff" />
              <pointLight position={[-10, -10, -10]} intensity={0.5} color="#b300ff" />
              
              <InteractiveGlobe onPinClick={handlePinClick} activePin={activePin} />
              
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                autoRotate
                autoRotateSpeed={0.5}
              />
            </Canvas>
            
            <div className="globe-hint">
              <p>Click on the pins to connect</p>
            </div>
          </div>

          <div className="contact-info">
            {selectedContact ? (
              <motion.div
                className="contact-detail active"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="contact-icon" style={{ color: selectedContact.color }}>
                  {selectedContact.icon}
                </div>
                <h3>{selectedContact.label}</h3>
                <p className="contact-value">{selectedContact.value}</p>
                <a
                  href={selectedContact.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                  style={{ borderColor: selectedContact.color, color: selectedContact.color }}
                >
                  CONNECT
                </a>
              </motion.div>
            ) : (
              <div className="contact-detail placeholder">
                <p>Select a pin on the globe to view contact details</p>
              </div>
            )}

            <div className="contact-grid">
              {contactPoints.map((point, index) => (
                <motion.div
                  key={point.id}
                  className={`contact-card ${activePin === point.id ? 'active' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  onClick={() => handlePinClick(point)}
                >
                  <div className="contact-card-icon" style={{ color: point.color }}>
                    {point.icon}
                  </div>
                  <h4>{point.label}</h4>
                  <p>{point.value}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          className="contact-footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div className="footer-line"></div>
          <p className="footer-text">
            DIGITAL AURA © {new Date().getFullYear()} • CRAFTED WITH PASSION
          </p>
          <div className="footer-line"></div>
        </motion.div>
      </div>
    </section>
  )
}
