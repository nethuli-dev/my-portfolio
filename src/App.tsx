import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion, type Variants } from 'framer-motion'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import './App.css'

/* Profile Images */
import heroProfilePic from './assets/images/img2.jpeg'
import aboutProfilePic from './assets/images/nethuli-portfolio.png'

/* Project Media */
import lifelinkImg from './assets/projects/lifelink.jpeg'
import sahaayaImg from './assets/projects/sahaaya.jpeg'
import pacmanImg from './assets/projects/pac-man.gif'
import semesterRiskImg from './assets/projects/semesterrisk.png'
import genaiImg from './assets/projects/genai-code-reviewer.jpeg'
import movierentalImg from './assets/projects/movierental.jpeg'
import greenhouseImg from './assets/projects/greenhouse.jpeg'

/* Components */
import { SkillsMap } from './components/SkillsMap'
import { ExperienceShowcase } from './components/ExperienceShowcase'
import { CertificationsSection } from './components/CertificationsSection'

/* Scrapbook 6 Photos */
import about1 from './assets/about/1.jpeg'
import about2 from './assets/about/2.jpg'
import about3 from './assets/about/3.jpg'
import about4 from './assets/about/4.jpeg'
import about5 from './assets/about/5.jpeg'
import about6 from './assets/about/6.jpeg'

/* ========================================================
   DATA DEFINITIONS
======================================================== */

interface Project {
  id: string
  number: string
  title: string
  category: string
  description: string
  technologies: string[]
  symbol: string
  image?: string
  videoUrl?: string
  githubUrl: string
  liveUrl?: string
}

/* Rotating Roles for Hero Section */
const rotatingRoles = [
  'AI Engineer',
  'Machine Learning Developer',
  'Full Stack Developer',
  'Agents & LLM Systems',
  'Data Analyst',
   'AI Research Enthusiast',
]

/* Projects in exact specified order */
const projects: Project[] = [
  {
    id: 'lifelink',
    number: '01',
    title: 'LifeLink',
    category: 'FULL-STACK DEVELOPMENT',
    description:
      'A full-stack platform focused on donor registration and eligibility management, with intelligent workflows and integrated application features.',
    technologies: ['React', 'ASP.NET Core', 'PostgreSQL', 'Python'],
    symbol: '✳',
    image: lifelinkImg,
    githubUrl: 'https://github.com/nethuli-dev/lifelink.git',
    liveUrl: 'https://lifelink.72-62-255-113.sslip.io',
  },
  {
    id: 'sahaaya',
    number: '02',
    title: 'Sahaaya',
    category: 'SOFTWARE DEVELOPMENT',
    description:
      'A software development project demonstrating the process of transforming an idea into a functional digital solution.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS'],
    symbol: '◇',
    image: sahaayaImg,
    githubUrl: 'https://github.com/nethuli-dev/sahaaya.git',
    liveUrl: 'https://sahaaya-sooty.vercel.app',
  },
  {
    id: 'pacman-ai',
    number: '03',
    title: 'Pacman IA Assignment',
    category: 'ARTIFICIAL INTELLIGENCE',
    description:
      'An AI assignment exploring intelligent search and problem-solving strategies, including state representation, search algorithms, and heuristic-based decision-making.',
    technologies: ['Python', 'AI Search', 'Heuristics'],
    symbol: '◉',
    image: pacmanImg,
    githubUrl: 'https://github.com/nethuli-dev/IA_Assignment.git',
  },
  {
    id: 'agentic-rag',
    number: '04',
    title: 'Agentic RAG System',
    category: 'AI ENGINEERING',
    description:
      'An exploration of retrieval-augmented generation and agent-based workflows for building more capable AI applications.',
    technologies: ['Python', 'RAG', 'LLMs', 'AI Agents'],
    symbol: '◈',
    githubUrl: 'https://github.com/nethuli-dev/agentic-rag-assistant.git',
  },
  {
    id: 'semester-risk-analyzer',
    number: '05',
    title: 'Semester Risk Analyzer',
    category: 'DATA ANALYTICS / MACHINE LEARNING',
    description:
      'A semester risk analysis project designed to help identify potential academic performance risks through student-related data analysis and risk assessment.',
    technologies: ['Python', 'Data Analysis', 'Machine Learning'],
    symbol: '◉',
    image: semesterRiskImg,
    githubUrl: 'https://github.com/nethuli-dev/Semester-Risk-Analyzer-.git',
  },
  {
    id: 'genai-reviewer',
    number: '06',
    title: 'GenAI Code Reviewer',
    category: 'GENERATIVE AI',
    description:
      'An AI-powered code review project exploring intelligent code analysis, automated feedback, and developer assistance.',
    technologies: ['Python', 'Generative AI', 'LLMs'],
    symbol: '</>',
    image: genaiImg,
    githubUrl: 'https://github.com/nethuli-dev/genai-code-reviewer.git',
  },
  {
    id: 'movie-rental',
    number: '07',
    title: 'Movie Rental System',
    category: 'SOFTWARE ENGINEERING',
    description:
      'A movie rental application project focused on developing a software solution for managing movie-related rental operations.',
    technologies: ['C#', 'SQL Server', '.NET Framework'],
    symbol: '▣',
    image: movierentalImg,
    githubUrl: 'https://github.com/nethuli-dev/movie-rental-platform.git',
  },
  {
    id: 'greenhouse',
    number: '08',
    title: 'Greenhouse Project',
    category: 'TECHNOLOGY PROJECT',
    description:
      'A smart greenhouse management system exploring technology-based automation and sensor solutions in a greenhouse environment.',
    technologies: ['IoT', 'Embedded Systems', 'Sensors', 'Automation'],
    symbol: '✿',
    image: greenhouseImg,
    githubUrl: 'https://github.com/nethuli-dev/Smart-Greenhouse-System.git',
  },
]

/* Scrapbook 6 Photos with exact user captions */
const scrapbookPhotos = [
  { id: '1', src: about1, caption: 'Became 3rd in the Asian Chess Championship in 2013' },
  { id: '2', src: about2, caption: 'YCS Merit Award 2019' },
  { id: '3', src: about3, caption: 'SLIIT CodeFest 2019' },
  { id: '4', src: about4, caption: 'Community & Leadership' },
  { id: '5', src: about5, caption: 'IFS Invitation for Top 10 Finalists' },
  { id: '6', src: about6, caption: 'AI Innovation Challenge 2026' },
]

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)

  /* Contact Form State */
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [formSubmitted, setFormSubmitted] = useState(false)

  const carouselRef = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()

  /* Rotating Role Timer */
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % rotatingRoles.length)
    }, 2600)
    return () => clearInterval(interval)
  }, [])

  /* Smooth Scrolling with Lenis */
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    let rafId: number
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  /* Active Section Scroll Tracker */
  useEffect(() => {
    const sections = ['home', 'about', 'photos', 'projects', 'experience', 'skills', 'courses', 'contact']
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200
      for (const sectionId of [...sections].reverse()) {
        const el = document.getElementById(sectionId)
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionId)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  /* Carousel Navigation Helpers */
  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380
      carouselRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  /* Contact Form Submit Handler */
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!firstName || !lastName || !email || !message) return

    const subject = encodeURIComponent(`Portfolio Inquiry from ${firstName} ${lastName}`)
    const body = encodeURIComponent(
      `Name: ${firstName} ${lastName}\n` +
      `Email: ${email}\n\n` +
      `Message:\n${message}\n\n` +
      `---\nSent via Portfolio Contact Form`
    )

    window.location.href = `mailto:natharadhanapala@gmail.com?subject=${subject}&body=${body}`
    setFormSubmitted(true)
  }

  /* Fade-in variant */
  const fadeUpVariant: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <>
      {/* ATMOSPHERIC BACKGROUND GLOWS */}
      <div className="ambient-glow-1" aria-hidden="true" />
      <div className="ambient-glow-2" aria-hidden="true" />
      <div className="ambient-glow-3" aria-hidden="true" />

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="nav-logo" aria-label="Nethuli Nathara Home">
          N<span>.</span>
        </a>

        <button
          type="button"
          className="nav-mobile-toggle"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>

        <nav
          className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}
          aria-label="Primary navigation"
        >
          <a
            href="#about"
            className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            About
          </a>
          <a
            href="#photos"
            className={`nav-link ${activeSection === 'photos' ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Photos
          </a>
          <a
            href="#projects"
            className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Projects
          </a>
          <a
            href="#experience"
            className={`nav-link ${activeSection === 'experience' ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Experience
          </a>
          <a
            href="#skills"
            className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Skills
          </a>
          <a
            href="#courses"
            className={`nav-link ${activeSection === 'courses' ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Courses
          </a>
          <a
            href="#contact"
            className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </a>
        </nav>

        <a href="#contact" className="nav-cta">
          Let's Connect <span>↗</span>
        </a>
      </header>

      <main>
        {/* HERO SECTION (STYLED LIKE ACHYUT KATIYAR REFERENCE PORTFOLIO) */}
        <section className="hero-section" id="home">
          <div className="hero-grid" aria-hidden="true" />

          <div className="hero-reference-layout">
            {/* LEFT COLUMN: TITLE, ROLE, BIO, CTA BUTTONS, SOCIAL ROW */}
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

              {/* DYNAMIC ROTATING ROLE */}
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

              {/* BIO DESCRIPTION */}
              <p className="hero-ref-bio">
                AI undergraduate and developer building evidence-based RAG assistants, autonomous agents, and machine learning solutions to solve complex real-world problems.
              </p>

              {/* CTA BUTTONS ROW */}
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

              {/* HERO SOCIAL ICON ROW */}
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

            {/* RIGHT COLUMN: LARGE CIRCULAR PROFILE PICTURE (MATCHING REFERENCE) */}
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

        {/* ABOUT SECTION WITH 2-COLUMN LAYOUT */}
        <section className="section about-section" id="about">
          <div className="section-label">
            <span>01</span> ABOUT ME
          </div>

          <div className="section-heading-row">
            <h2>
              Little About{' '}
              <span className="text-gradient">MySelf.</span>
            </h2>
          </div>

          <div className="about-main-grid">
            {/* ABOUT BIO PASSAGE */}
            <motion.div
              className="about-bio"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={fadeUpVariant}
            >
              <p className="about-paragraph">
                From a young age, I have been driven by curiosity, creativity,
                and a passion for using technology to solve meaningful problems.
                My journey began with exploring programming during my school
                years, where I discovered my interest in building solutions and
                continuously learning new skills.
              </p>

              <p className="about-paragraph">
                I am currently a third-year undergraduate pursuing a BSc (Hons) in
                Information Technology specializing in Artificial Intelligence at
                SLIIT. Through my academic journey and projects, I have explored
                Artificial Intelligence, Machine Learning, Generative AI, Natural
                Language Processing, and Software Engineering while developing
                practical technology-driven solutions.
              </p>

              <p className="about-paragraph">
                Beyond technical skills, I am passionate about innovation,
                teamwork, and leadership. Participating in hackathons, innovation
                challenges, and collaborative projects has strengthened my ability
                to transform ideas into impactful solutions, communicate
                effectively, and adapt to real-world challenges. I have also
                gained experience in organizing campaigns and coordinating
                activities, which has helped me develop responsibility,
                leadership, and execution skills.
              </p>

              <p className="about-paragraph">
                I aim to continue growing as an AI engineer by exploring emerging
                technologies and creating intelligent solutions that address
                real-world problems while making a positive impact on society.
              </p>

              <a href="#contact" className="text-link">
                Let's create something meaningful <span>↗</span>
              </a>
            </motion.div>

            {/* PROFILE PICTURE CARD IN ABOUT SECTION (RIGHT SIDE) */}
            <motion.div
              className="about-portrait-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={fadeUpVariant}
            >
              <div className="about-portrait-img-wrap">
                <img
                  src={aboutProfilePic}
                  alt="Nethuli Nathara Portfolio Portrait"
                  className="about-portrait-img"
                />
              </div>
              <h3 className="about-portrait-name">Nethuli Nathara</h3>
              <span className="about-portrait-role">AI Undergraduate</span>
              <span className="about-portrait-institution">SLIIT • BSc (Hons) IT (AI)</span>
            </motion.div>
          </div>
        </section>

        {/* PHOTOS SCRAPBOOK SECTION (CONNECTED TO "PHOTOS" TAB IN NAV) */}
        <section className="section photos-section" id="photos">
          <div className="section-label">
            <span>02</span> PHOTO SCRAPBOOK
          </div>

          <div className="section-heading-row">
            <h2>
              Memories &{' '}
              <span className="text-gradient">Milestones.</span>
            </h2>
          </div>

          <div className="scrapbook-grid">
            {scrapbookPhotos.map((photo, index) => (
              <div
                className={`scrapbook-card scrapbook-card-${index + 1}`}
                key={photo.id}
              >
                <div className="scrapbook-pin" aria-hidden="true" />
                <div className="scrapbook-img-wrap">
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    loading="lazy"
                  />
                </div>
                <div className="scrapbook-footer">
                  <span className="scrapbook-num">0{index + 1}</span>
                  <span className="scrapbook-caption">{photo.caption}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="section projects-section" id="projects">
          <div className="section-label">
            <span>03</span> SELECTED WORK
          </div>

          <div className="section-heading-row">
            <h2>
              Ideas into
              <br />
              <span className="text-gradient">real projects.</span>
            </h2>
          </div>

          {/* PROJECT CAROUSEL */}
          <div className="project-carousel-wrapper">
            <div className="project-carousel-heading">
              <span>PROJECT COLLECTION / 08</span>

              <div className="project-carousel-controls">
                <button
                  type="button"
                  className="carousel-arrow"
                  aria-label="Scroll projects left"
                  onClick={() => scrollCarousel('left')}
                >
                  ←
                </button>

                <button
                  type="button"
                  className="carousel-arrow"
                  aria-label="Scroll projects right"
                  onClick={() => scrollCarousel('right')}
                >
                  →
                </button>
              </div>
            </div>

            <div
              className="project-carousel"
              id="project-carousel"
              ref={carouselRef}
            >
              {projects.map((project) => (
                <article
                  className="project-slide"
                  id={`project-${project.id}`}
                  key={project.id}
                >
                  <div className="project-card-top">
                    <span>{project.number} / PROJECT</span>
                    <span className="project-arrow">↗</span>
                  </div>

                  {/* PROJECT MEDIA (CLICKABLE TO LIVE WEB IF AVAILABLE) */}
                  {project.videoUrl ? (
                    <div className="project-media-area project-video-area">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="project-image"
                        loading="lazy"
                      />
                      <div className="project-video-overlay">
                        <video
                          src={project.videoUrl}
                          className="project-video"
                          controls
                          preload="metadata"
                          aria-label={`Demo video for ${project.title}`}
                        />
                      </div>
                    </div>
                  ) : project.image ? (
                    project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-media-area"
                        title={`Open live web demo of ${project.title}`}
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          className="project-image"
                          loading="lazy"
                        />
                        <div className="project-demo-overlay">
                          Live Demo ↗
                        </div>
                      </a>
                    ) : (
                      <div className="project-media-area">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="project-image"
                          loading="lazy"
                        />
                      </div>
                    )
                  ) : (
                    <div className="project-art">
                      <div className="project-art-glow" />
                      <span className="project-symbol">{project.symbol}</span>
                    </div>
                  )}

                  <div className="project-info">
                    <span className="project-category">
                      {project.category}
                    </span>

                    <h3>{project.title}</h3>

                    <p>{project.description}</p>

                    <div className="technology-list">
                      {project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    {/* CLEAR ACTION BUTTONS FOR GITHUB & DEMO */}
                    <div className="project-actions">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-btn-git"
                        title={`View ${project.title} source code on GitHub`}
                      >
                        <svg
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                          />
                        </svg>
                        GitHub Repo
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-btn-demo"
                          title={`Launch live demo for ${project.title}`}
                        >
                          <svg
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                          </svg>
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="project-card-footer">
                    <span>PORTFOLIO / 2026</span>
                    <span>{project.number} — 08</span>
                  </div>
                </article>
              ))}
            </div>

            <div className="project-scroll-hint">
              <span>←</span>
              SCROLL HORIZONTALLY TO EXPLORE ALL PROJECTS
              <span>→</span>
            </div>
          </div>
        </section>

        {/* EXPERIENCES & ACHIEVEMENTS SECTION */}
        <section className="section experience-section" id="experience">
          <div className="section-label">
            <span>04</span> EXPERIENCES & ACHIEVEMENTS
          </div>

          <div className="section-heading-row">
            <h2>
              Beyond the
              <br />
              <span className="text-gradient">classroom.</span>
            </h2>

            <p style={{ color: 'var(--text-muted)', fontSize: '15px', maxWidth: '400px' }}>
              Competitions, collaborative projects, and challenges that help me
              grow as a problem solver and future AI engineer.
            </p>
          </div>

          <ExperienceShowcase />
        </section>

        {/* TECHNICAL EXPERTISE / SKILLS SECTION */}
        <section className="section skills-section" id="skills">
          <div className="section-label">
            <span>05</span> TECHNICAL EXPERTISE
          </div>

          <div className="section-heading-row">
            <h2>
              My technology
              <br />
              <span className="text-gradient">toolkit.</span>
            </h2>
          </div>

          <SkillsMap />
        </section>

        {/* LICENSES AND COURSES SECTION */}
        <section className="section courses-section" id="courses">
          <div className="section-label">
            <span>06</span> CERTIFICATIONS & EDUCATION
          </div>

          <div className="section-heading-row">
            <h2>
              Licenses &{' '}
              <span className="text-gradient">Courses.</span>
            </h2>
          </div>

          <CertificationsSection />
        </section>

        {/* CONTACT SECTION (INSPIRED BY UPLOADED REFERENCE DESIGN) */}
        <section className="contact-section" id="contact">
          <div className="contact-grid" aria-hidden="true" />

          <div className="section-label">
            <span>07</span> CONTACT
          </div>

          {/* MASSIVE SYNE EXTRABOLD HEADING AS REQUESTED */}
          <h2 className="contact-display-heading">
            Let's Get In Touch.
          </h2>

          <div className="contact-split-grid">
            {/* LEFT COLUMN: LOCATION, STATUS & INTERACTIVE SOCIAL ICON BUTTONS */}
            <div className="contact-left-info">
              <div className="contact-location-info">
                <p>Colombo, Sri Lanka</p>
                <p>6.9271° N / 79.8612° E</p>
              </div>

              <div className="contact-status-badge">
                <span className="status-dot" aria-hidden="true" />
                Available for AI Internships & Roles
              </div>

              {/* SOCIAL MEDIA + EMAIL + PHONE ICON BUTTONS */}
              <div>
                <span className="contact-email-label" style={{ display: 'block', marginBottom: '14px' }}>
                  CONNECT WITH ME
                </span>
                <div className="contact-social-icons-row">
                  {/* EMAIL ICON BUTTON */}
                  <a
                    href="mailto:natharadhanapala@gmail.com"
                    className="contact-icon-btn"
                    title="natharadhanapala@gmail.com"
                    aria-label="Email"
                  >
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </a>

                  {/* INSTAGRAM ICON BUTTON */}
                  <a
                    href="https://www.instagram.com/nethuli06/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-icon-btn"
                    title="Follow on Instagram"
                    aria-label="Instagram"
                  >
                    <svg fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>

                  {/* LINKEDIN ICON BUTTON */}
                  <a
                    href="https://www.linkedin.com/in/nethuli-dhanapala-b84b69385/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-icon-btn"
                    title="Connect on LinkedIn"
                    aria-label="LinkedIn"
                  >
                    <svg fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </a>

                  {/* GITHUB ICON BUTTON */}
                  <a
                    href="https://github.com/nethuli-dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-icon-btn"
                    title="Explore GitHub Repositories"
                    aria-label="GitHub"
                  >
                    <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: UNDERLINE INPUTS FORM (NAME, EMAIL, MESSAGE) */}
            <form className="contact-form-minimal" onSubmit={handleContactSubmit}>
              {/* NAME FIELDS */}
              <div className="form-group-block">
                <span className="form-label-title">Name (required)</span>
                <div className="form-name-row">
                  <input
                    type="text"
                    required
                    placeholder="First Name"
                    className="form-underline-input"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                  <input
                    type="text"
                    required
                    placeholder="Last Name"
                    className="form-underline-input"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>
              </div>

              {/* EMAIL FIELD */}
              <div className="form-group-block">
                <span className="form-label-title">Email (required)</span>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  className="form-underline-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {/* MESSAGE FIELD */}
              <div className="form-group-block">
                <span className="form-label-title">Message (required)</span>
                <textarea
                  required
                  rows={3}
                  placeholder="Tell me about your project, ideas, or opportunity..."
                  className="form-underline-textarea"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {/* SUBMIT BUTTON */}
              <button type="submit" className="form-submit-btn">
                SUBMIT
              </button>

              {formSubmitted && (
                <div className="form-status-msg">
                  ✓ Your email client has been opened with your inquiry to{' '}
                  <strong>natharadhanapala@gmail.com</strong>.
                </div>
              )}
            </form>
          </div>

          <footer className="contact-footer">
            <span>© 2026 NETHULI NATHARA</span>
            <span>DESIGNED WITH CURIOSITY.</span>
            <a href="#home">BACK TO TOP ↑</a>
          </footer>
        </section>
      </main>
    </>
  )
}

export default App
