import { motion } from 'framer-motion'
import groupPhotoImg from '../assets/experience/group-photo.jpeg'
import ifsWorkshopImg from '../assets/experience/IFS-workshop.jpeg'
import finalPitchImg from '../assets/experience/final-pitch.jpeg'
import awardPhotoImg from '../assets/experience/award-photo.jpeg'

export function ExperienceShowcase() {
  const photos = [
    { src: groupPhotoImg, alt: 'Team Nexora AI' },
    { src: ifsWorkshopImg, alt: 'IFS AI Workshop' },
    { src: finalPitchImg, alt: 'Final Presentation to Industry Judges' },
    { src: awardPhotoImg, alt: 'Receiving Merit Award Recognition' },
  ]

  const badges = [
    { icon: '🏆', text: 'Merit Award (4th Place)', className: 'pill-coral' },
    { icon: '⭐', text: 'Top 10 Finalist', className: 'pill-mint' },
    { icon: '🤖', text: 'Team Nexora AI', className: 'pill-lavender' },
    { icon: '🏢', text: 'IFS × SLIIT CodeFest', className: 'pill-white' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="exp-template-card"
    >
      {/* LEFT SIDE: 2x2 PHOTO GRID (MATCHING REFERENCE TEMPLATE) */}
      <div className="exp-template-left">
        <div className="exp-template-grid-2x2">
          {photos.map((photo, index) => (
            <div className="exp-template-photo-frame" key={index}>
              <img
                src={photo.src}
                alt={photo.alt}
                className="exp-template-img"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT SIDE: BADGES, TITLE, NARRATIVE & TECH (MATCHING REFERENCE TEMPLATE) */}
      <div className="exp-template-right">
        {/* ROW OF HIGHLIGHT PILL BADGES */}
        <div className="exp-template-pills">
          {badges.map((b, idx) => (
            <div key={idx} className={`exp-template-pill ${b.className}`}>
              <span className="exp-pill-emoji">{b.icon}</span>
              <span className="exp-pill-text">{b.text}</span>
            </div>
          ))}
        </div>

        {/* HEADER / TITLES */}
        <div className="exp-template-header">
          <h3 className="exp-template-title">
            AI Innovation Challenge Finalist — Team Nexora AI
          </h3>
          <p className="exp-template-subtitle">
            SLIIT CodeFest 2026 AI Innovation Challenge | Powered by IFS
          </p>
        </div>

        {/* NARRATIVE PARAGRAPHS */}
        <div className="exp-template-body">
          <p>
            Developed AI-powered solutions as part of Team Nexora AI, including <strong>Nexora AI</strong>, an evidence-based Retrieval-Augmented Generation (RAG) document investigation assistant that connects information across multiple sources with citation-backed answers.
          </p>
          <p>
            Advanced to the final round and built an <strong>AI Dispatch Desk Agent</strong> during the 7-hour hackathon, focusing on intelligent task prioritization, technician matching, and operational optimization. Collaborated on AI system design, evaluation, and final presentation to industry judges.
          </p>
        </div>

        {/* TECH STACK LINE */}
        <div className="exp-template-tech">
          <span className="exp-tech-label">Tech:</span>
          <span className="exp-tech-list">
            Python · RAG · LLMs · AI Agents · Semantic Search · Embeddings · Prompt Engineering · Git
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export default ExperienceShowcase
