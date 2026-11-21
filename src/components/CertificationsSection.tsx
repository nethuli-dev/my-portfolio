import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { certificationsData, type Certification } from '../data/certifications'

type CategoryFilter = 'All' | 'AI & Agentic Systems' | 'Machine Learning & Data' | 'Python Programming'
type ViewMode = 'carousel' | 'grid'

interface ModalMedia {
  type: 'image' | 'pdf'
  url: string
  title: string
}

export function CertificationsSection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All')
  const [viewMode, setViewMode] = useState<ViewMode>('carousel')
  const [activeModalMedia, setActiveModalMedia] = useState<ModalMedia | null>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  const categories: { label: string; value: CategoryFilter; count: number }[] = [
    { label: 'All Certifications', value: 'All', count: certificationsData.length },
    {
      label: '🤖 AI & Agentic Systems',
      value: 'AI & Agentic Systems',
      count: certificationsData.filter((c) => c.category === 'AI & Agentic Systems').length,
    },
    {
      label: '📊 Machine Learning & Data',
      value: 'Machine Learning & Data',
      count: certificationsData.filter((c) => c.category === 'Machine Learning & Data').length,
    },
    {
      label: '🐍 Python Programming',
      value: 'Python Programming',
      count: certificationsData.filter((c) => c.category === 'Python Programming').length,
    },
  ]

  const filteredCertifications =
    selectedCategory === 'All'
      ? certificationsData
      : certificationsData.filter((c) => c.category === selectedCategory)

  const scroll = (direction: 'left' | 'right') => {
    if (trackRef.current) {
      const scrollOffset = direction === 'left' ? -400 : 400
      trackRef.current.scrollBy({ left: scrollOffset, behavior: 'smooth' })
    }
  }

  return (
    <div className="cert-modern-container">
      {/* HEADER BAR: CATEGORY FILTER TABS & VIEW TOGGLE */}
      <div className="cert-top-bar">
        {/* CATEGORY TABS */}
        <div className="cert-filter-tabs" role="tablist" aria-label="Certification Categories">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.value
            return (
              <button
                key={cat.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat.value)}
                className={`cert-tab-pill ${isActive ? 'active' : ''}`}
              >
                <span>{cat.label}</span>
                <span className="cert-tab-count">{cat.count}</span>
              </button>
            )
          })}
        </div>

        {/* VIEW MODE TOGGLE (CAROUSEL / GRID) */}
        <div className="cert-view-toggle">
          <button
            type="button"
            className={`cert-toggle-btn ${viewMode === 'carousel' ? 'active' : ''}`}
            onClick={() => setViewMode('carousel')}
            title="Horizontal Carousel View"
            aria-label="Horizontal Carousel View"
          >
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
            Scroll
          </button>
          <button
            type="button"
            className={`cert-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
            title="Grid View"
            aria-label="Grid View"
          >
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Grid
          </button>
        </div>
      </div>

      {/* HORIZONTAL CONTROLS WHEN IN CAROUSEL MODE */}
      {viewMode === 'carousel' && (
        <div className="cert-nav-row">
          <span className="cert-nav-hint">
            ← Scroll horizontally or use arrows to view all {filteredCertifications.length} certificates →
          </span>
          <div className="cert-nav-arrows">
            <button
              type="button"
              className="cert-nav-btn"
              onClick={() => scroll('left')}
              aria-label="Scroll left"
              title="Previous certificates"
            >
              ←
            </button>
            <button
              type="button"
              className="cert-nav-btn"
              onClick={() => scroll('right')}
              aria-label="Scroll right"
              title="Next certificates"
            >
              →
            </button>
          </div>
        </div>
      )}

      {/* CERTIFICATES CONTAINER (TRACK OR GRID) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${selectedCategory}-${viewMode}`}
          ref={trackRef}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className={viewMode === 'carousel' ? 'cert-cards-track' : 'cert-cards-grid'}
        >
          {filteredCertifications.map((cert: Certification, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.03, ease: 'easeOut' }}
              className="cert-card-item"
            >
              {/* CARD TOP META */}
              <div className="cert-card-header">
                <span className="cert-category-tag">{cert.category}</span>
                <span className="cert-issued-date">{cert.issuedDate}</span>
              </div>

              {/* ISSUER & CREDENTIAL ID */}
              <div className="cert-issuer-row">
                <span className="cert-issuer-name">{cert.issuer}</span>
                {cert.credentialId && (
                  <span className="cert-cred-id">ID: {cert.credentialId}</span>
                )}
              </div>

              {/* TITLE */}
              <h3 className="cert-card-title">{cert.title}</h3>

              {/* LESSONS LEARNED & SKILLS ONLY */}
              <div className="cert-skills-box">
                <span className="cert-section-label">Skills &amp; Competencies</span>
                <div className="cert-skills-chips">
                  {cert.skills.map((skill) => (
                    <span key={skill} className="cert-skill-chip">
                      ✦ {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* BOTTOM ACTION BUTTON: PDF, IMAGE, OR EXTERNAL CREDENTIAL */}
              <div className="cert-card-footer">
                {cert.image && cert.pdf ? (
                  <div className="cert-btn-group">
                    <button
                      type="button"
                      className="cert-action-btn"
                      onClick={() => setActiveModalMedia({ type: 'image', url: cert.image!, title: cert.title })}
                    >
                      <svg className="cert-btn-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      View Certificate Image ↗
                    </button>
                    <button
                      type="button"
                      className="cert-action-btn cert-action-btn-alt"
                      onClick={() => setActiveModalMedia({ type: 'pdf', url: cert.pdf!, title: cert.title })}
                    >
                      <svg className="cert-btn-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                      View Certificate PDF ↗
                    </button>
                  </div>
                ) : cert.image ? (
                  <button
                    type="button"
                    className="cert-action-btn"
                    onClick={() => setActiveModalMedia({ type: 'image', url: cert.image!, title: cert.title })}
                  >
                    <svg className="cert-btn-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    View Certificate Image ↗
                  </button>
                ) : cert.pdf ? (
                  <button
                    type="button"
                    className="cert-action-btn"
                    onClick={() => setActiveModalMedia({ type: 'pdf', url: cert.pdf!, title: cert.title })}
                  >
                    <svg className="cert-btn-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    View Certificate PDF ↗
                  </button>
                ) : (
                  cert.credUrl && (
                    <a
                      href={cert.credUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-action-btn"
                    >
                      <svg className="cert-btn-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      View Certificate ↗
                    </a>
                  )
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* LIGHTBOX MODAL FOR PREVIEWING CERTIFICATES (PDF & IMAGE) */}
      {activeModalMedia && (
        <div
          className="cert-modal-backdrop"
          onClick={() => setActiveModalMedia(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="cert-modal-content" onClick={(e) => e.stopPropagation()}>
            {/* MODAL TOP BAR */}
            <div className="cert-modal-header">
              <h4 className="cert-modal-title">{activeModalMedia.title}</h4>
              <div className="cert-modal-actions">
                <a
                  href={activeModalMedia.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-modal-newtab-btn"
                  title="Open in new window"
                >
                  Open in New Tab ↗
                </a>
                <button
                  type="button"
                  className="cert-modal-close"
                  onClick={() => setActiveModalMedia(null)}
                  aria-label="Close certificate preview"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* MODAL MEDIA BODY */}
            <div className="cert-modal-body">
              {activeModalMedia.type === 'pdf' ? (
                <iframe
                  src={activeModalMedia.url}
                  title={activeModalMedia.title}
                  className="cert-modal-iframe"
                />
              ) : (
                <img
                  src={activeModalMedia.url}
                  alt={activeModalMedia.title}
                  className="cert-modal-img"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CertificationsSection
