import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import './CustomCursor.css'

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const cursorDotRef = useRef(null)
  const particlesRef = useRef([])
  const mousePos = useRef({ x: 0, y: 0 })
  const cursorPos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const cursor = cursorRef.current
    const cursorDot = cursorDotRef.current

    // Mouse move handler
    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
      
      // Update cursor dot immediately
      if (cursorDot) {
        cursorDot.style.left = e.clientX + 'px'
        cursorDot.style.top = e.clientY + 'px'
      }

      // Create particle trail
      createParticle(e.clientX, e.clientY)
    }

    // Create particle effect
    const createParticle = (x, y) => {
      // Limit particle creation rate
      if (Math.random() > 0.7) return

      const particle = document.createElement('div')
      particle.className = 'cursor-particle'
      particle.style.left = x + 'px'
      particle.style.top = y + 'px'
      
      // Random color variation
      const colors = ['#00d9ff', '#b300ff', '#0ff', '#ff006e']
      const color = colors[Math.floor(Math.random() * colors.length)]
      particle.style.background = color
      particle.style.boxShadow = `0 0 10px ${color}`

      document.body.appendChild(particle)

      // Animate particle
      gsap.to(particle, {
        x: (Math.random() - 0.5) * 30,
        y: (Math.random() - 0.5) * 30,
        opacity: 0,
        scale: 0,
        duration: 0.8 + Math.random() * 0.4,
        ease: 'power2.out',
        onComplete: () => {
          particle.remove()
        }
      })

      particlesRef.current.push(particle)
    }

    // Smooth cursor follow animation
    const animateCursor = () => {
      const dx = mousePos.current.x - cursorPos.current.x
      const dy = mousePos.current.y - cursorPos.current.y
      
      cursorPos.current.x += dx * 0.15
      cursorPos.current.y += dy * 0.15

      if (cursor) {
        cursor.style.left = cursorPos.current.x + 'px'
        cursor.style.top = cursorPos.current.y + 'px'
      }

      requestAnimationFrame(animateCursor)
    }

    // Mouse enter/leave handlers for interactive elements
    const handleMouseEnter = () => {
      gsap.to(cursor, {
        scale: 1.5,
        duration: 0.3,
        ease: 'power2.out'
      })
    }

    const handleMouseLeave = () => {
      gsap.to(cursor, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out'
      })
    }

    // Add listeners to interactive elements
    const addInteractiveListeners = () => {
      const interactiveElements = document.querySelectorAll(
        'a, button, .project-card, .contact-card, .magnetic-btn'
      )
      
      interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', handleMouseEnter)
        el.addEventListener('mouseleave', handleMouseLeave)
      })

      return () => {
        interactiveElements.forEach(el => {
          el.removeEventListener('mouseenter', handleMouseEnter)
          el.removeEventListener('mouseleave', handleMouseLeave)
        })
      }
    }

    // Initialize
    document.addEventListener('mousemove', handleMouseMove)
    animateCursor()
    const cleanupInteractive = addInteractiveListeners()

    // Magnetic effect for buttons
    const magneticButtons = document.querySelectorAll('.magnetic-btn')
    
    const handleMagneticMove = (button) => (e) => {
      const rect = button.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      
      gsap.to(button, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: 'power2.out'
      })
    }

    const handleMagneticLeave = (button) => () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.5)'
      })
    }

    magneticButtons.forEach(button => {
      const moveHandler = handleMagneticMove(button)
      const leaveHandler = handleMagneticLeave(button)
      
      button.addEventListener('mousemove', moveHandler)
      button.addEventListener('mouseleave', leaveHandler)
    })

    // Cleanup
    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      cleanupInteractive()
      particlesRef.current.forEach(p => p.remove())
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} className="custom-cursor"></div>
      <div ref={cursorDotRef} className="cursor-dot"></div>
    </>
  )
}
