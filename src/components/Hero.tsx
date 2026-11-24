import { motion, AnimatePresence, type Variants } from 'framer-motion'
import heroProfilePic from '../assets/images/img2.jpeg'

interface HeroProps {
  roleIndex: number
  rotatingRoles: string[]
  fadeUpVariant: Variants
}

export function Hero({ roleIndex, rotatingRoles, fadeUpVariant }: HeroProps) {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid" aria-hidden="true" />

      <div className="hero-reference-layout">
        {/* LEFT COLUMN */}
        <motion.div
          className="hero-reference-left"
          initial="hidden"
          animate="visible"
          variants={fadeUpVariant}
        >
          <h1 className="hero-ref-title">
            <span className="hero-ref-greeting">Hi, I'm</span>
            <span className="hero-ref-name">Nethuli Nathara</span>
          </h1>

          <div className="hero-ref-role-box">
            <AnimatePresence mode="wait">
              <motion.h2
                key={rotatingRoles[roleIndex]}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="hero-ref-role"
              >
                {rotatingRoles[roleIndex]}
              </motion.h2>
            </AnimatePresence>
          </div>

          <p className="hero-ref-bio">
            AI undergraduate and developer building evidence-based RAG assistants, autonomous agents, and machine learning solutions to solve complex real-world problems.
          </p>

          <div className="hero-ref-actions">
            <a href="#projects" className="hero-ref-btn-primary">
              View My Work
              <svg className="hero-ref-arrow" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>

            <a
              href="/Nethuli_Nathara_CV.pdf"
              download="Nethuli_Nathara_CV.pdf"
              className="hero-ref-btn-secondary"
              title="Download Nethuli Nathara's CV"
            >
              <svg className="hero-ref-dl-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Resume
            </a>
          </div>

          <div className="hero-ref-socials">
            <a
              href="https://github.com/nethuli-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-ref-icon-btn"
              title="GitHub"
              aria-label="GitHub"
            >
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/nethuli-dhanapala-b84b69385/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-ref-icon-btn"
              title="LinkedIn"
              aria-label="LinkedIn"
            >
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <a
              href="mailto:natharadhanapala@gmail.com"
              className="hero-ref-icon-btn"
              title="Email"
              aria-label="Email"
            >
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/nethuli06/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-ref-icon-btn"
              title="Instagram"
              aria-label="Instagram"
            >
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>
        </motion.div>

        {/* RIGHT COLUMN */}
        <div className="hero-reference-right">
          <div className="hero-ref-avatar-frame">
            <img
              src={heroProfilePic}
              alt="Nethuli Nathara"
              className="hero-ref-avatar-img"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
