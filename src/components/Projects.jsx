import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import VanillaTilt from 'vanilla-tilt'
import './Projects.css'

const projectsData = [
  {
    id: 1,
    title: "Neural Network Visualizer",
    category: "AI / ML",
    description: "Interactive 3D visualization of neural network architecture with real-time training data.",
    tech: ["React", "Three.js", "TensorFlow.js", "WebGL"],
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
    link: "#",
    github: "#"
  },
  {
    id: 2,
    title: "Cyberpunk City Generator",
    category: "WebGL / 3D",
    description: "Procedural city generator with neon aesthetics and dynamic weather systems.",
    tech: ["Three.js", "GLSL", "React", "Perlin Noise"],
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80",
    link: "#",
    github: "#"
  },
  {
    id: 3,
    title: "Blockchain Explorer",
    category: "Web3 / DApp",
    description: "Real-time blockchain transaction explorer with interactive network graph.",
    tech: ["Web3.js", "Ethers", "D3.js", "Node.js"],
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80",
    link: "#",
    github: "#"
  },
  {
    id: 4,
    title: "Quantum Dashboard",
    category: "Data Viz",
    description: "Futuristic analytics dashboard with holographic data visualization.",
    tech: ["React", "D3.js", "WebGL", "GSAP"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    link: "#",
    github: "#"
  },
  {
    id: 5,
    title: "Synth Wave Music Player",
    category: "Audio / Creative",
    description: "Retro-futuristic music player with audio visualization and spectrum analysis.",
    tech: ["Web Audio API", "Canvas", "React", "GSAP"],
    image: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=800&q=80",
    link: "#",
    github: "#"
  },
  {
    id: 6,
    title: "AR Portal Experience",
    category: "AR / VR",
    description: "Augmented reality portal system with spatial tracking and effects.",
    tech: ["AR.js", "Three.js", "WebXR", "A-Frame"],
    image: "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=800&q=80",
    link: "#",
    github: "#"
  }
]

function ProjectCard({ project, onClick }) {
  const cardRef = useRef(null)

  useEffect(() => {
    if (cardRef.current) {
      VanillaTilt.init(cardRef.current, {
        max: 15,
        speed: 400,
        glare: true,
        'max-glare': 0.5,
        scale: 1.05
      })
    }

    return () => {
      if (cardRef.current?.vanillaTilt) {
        cardRef.current.vanillaTilt.destroy()
      }
    }
  }, [])

  return (
    <motion.div
      ref={cardRef}
      className="project-card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      onClick={() => onClick(project)}
    >
      <div className="card-corner top-left"></div>
      <div className="card-corner top-right"></div>
      <div className="card-corner bottom-left"></div>
      <div className="card-corner bottom-right"></div>
      
      <div className="card-image-container">
        <img src={project.image} alt={project.title} className="card-image" />
        <div className="card-overlay"></div>
      </div>
      
      <div className="card-content">
        <span className="card-category">{project.category}</span>
        <h3 className="card-title">{project.title}</h3>
        <p className="card-description">{project.description}</p>
        
        <div className="card-tech">
          {project.tech.slice(0, 3).map((tech, index) => (
            <span key={index} className="tech-tag">{tech}</span>
          ))}
        </div>
      </div>
      
      <div className="card-glow"></div>
    </motion.div>
  )
}

function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-content"
        initial={{ scale: 0.8, opacity: 0, y: 100 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 100 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose}>
          <span></span>
          <span></span>
        </button>
        
        <div className="modal-image-container">
          <img src={project.image} alt={project.title} />
          <div className="modal-image-glow"></div>
        </div>
        
        <div className="modal-info">
          <span className="modal-category">{project.category}</span>
          <h2 className="modal-title">{project.title}</h2>
          <p className="modal-description">{project.description}</p>
          
          <div className="modal-tech">
            <h4>Technologies</h4>
            <div className="tech-list">
              {project.tech.map((tech, index) => (
                <span key={index} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>
          
          <div className="modal-actions">
            <a href={project.link} className="modal-btn primary" target="_blank" rel="noopener noreferrer">
              VIEW PROJECT
            </a>
            <a href={project.github} className="modal-btn secondary" target="_blank" rel="noopener noreferrer">
              VIEW CODE
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title glow-text">FEATURED PROJECTS</h2>
          <p className="section-subtitle">Exploring the intersection of code and creativity</p>
        </motion.div>
        
        <div className="projects-grid">
          {projectsData.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={setSelectedProject}
            />
          ))}
        </div>
      </div>
      
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
