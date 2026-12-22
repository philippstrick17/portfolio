import { useEffect, useRef, useState } from 'react'
import './App.css'
import { content } from './content'

function SocialVideo({
  video,
  isSoundOn,
  onToggleSound,
  soundOnLabel,
  soundOffLabel,
}: {
  video: { title: string; src: string }
  isSoundOn: boolean
  onToggleSound: () => void
  soundOnLabel: string
  soundOffLabel: string
}) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true
    v.defaultMuted = true
    const playPromise = v.play()
    if (playPromise !== undefined) {
      playPromise.catch(() => {})
    }
  }, [])

  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = !isSoundOn
    v.volume = 1
    if (isSoundOn) {
      const playPromise = v.play()
      if (playPromise !== undefined) {
        playPromise.catch(() => {})
      }
    }
  }, [isSoundOn])

  return (
    <figure className="video-card">
      <div className="video-frame">
        <video
          ref={ref}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          src={video.src}
          aria-label={video.title}
        />
        <button
          type="button"
          className="sound-toggle"
          onClick={onToggleSound}
          aria-label={isSoundOn ? `${soundOnLabel} — ${video.title}` : `${soundOffLabel} — ${video.title}`}
          aria-pressed={isSoundOn}
          title={isSoundOn ? soundOnLabel : soundOffLabel}
        >
          {isSoundOn ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 9v6h3.2L11 19V5L7.2 9H4Z" fill="currentColor" />
              <path d="M15 10a3 3 0 010 4M18 7.5a6 6 0 010 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 9v6h3.2L11 19V5L7.2 9H4Z" fill="currentColor" />
              <path d="M16 9l4 4m0-4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>
      <figcaption className="video-caption">
        <span className="video-title">{video.title}</span>
      </figcaption>
    </figure>
  )
}

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSound, setActiveSound] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const { header, hero, work, services, contact, footer } = content

  return (
    <div className="page">
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="nav">
          <a className="brand" href="#top">
            {header.brand}
          </a>

          <button
            className="menu-toggle"
            aria-label={menuOpen ? header.menuCloseLabel : header.menuOpenLabel}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="1.5" />
              ) : (
                <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="1.5" />
              )}
            </svg>
          </button>

          <nav id="site-nav" className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Hauptnavigation">
            {header.nav.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">{hero.eyebrow}</p>
              <h1 className="hero-title">{hero.title}</h1>
              <p className="hero-lead">{hero.lead}</p>
              <div className="hero-actions">
                <a className="btn-primary" href={hero.primaryCta.href}>{hero.primaryCta.label}</a>
                <a className="btn-secondary" href={hero.secondaryCta.href}>{hero.secondaryCta.label}</a>
              </div>
            </div>

            <figure className="hero-image">
              <img
                src={hero.image.src}
                alt={hero.image.alt}
                loading="eager"
                fetchPriority="high"
              />
            </figure>
          </div>
        </section>

        <section className="section" id="arbeit" aria-labelledby="work-title">
          <div className="container">
            <div className="subsection">
              <div className="subsection-head">
                <h3 className="subsection-title" id="work-title">{work.socialMedia.title}</h3>
                <p className="subsection-text">{work.socialMedia.description}</p>
              </div>
              <div className="project-grid project-grid-social">
                {work.socialMedia.projects.map((project) => (
                  <article className="project-card" key={project.title}>
                    <figure className="project-image">
                      <img src={project.image} alt={project.alt} loading="lazy" />
                    </figure>
                    <p className="project-label">{project.label}</p>
                    <h4 className="project-title">{project.title}</h4>
                    <p className="project-text">{project.text}</p>
                  </article>
                ))}
              </div>

              <div className="video-block">
                <div className="subsection-head video-head">
                  <h4 className="video-block-title">{work.socialMedia.videosTitle}</h4>
                  <p className="subsection-text">{work.socialMedia.videosDescription}</p>
                </div>
                <div className="video-grid">
                  {work.socialMedia.videos.map((video) => (
                    <SocialVideo
                      key={video.src}
                      video={video}
                      isSoundOn={activeSound === video.src}
                      onToggleSound={() => setActiveSound((prev) => (prev === video.src ? null : video.src))}
                      soundOnLabel={work.socialMedia.soundOnLabel}
                      soundOffLabel={work.socialMedia.soundOffLabel}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="subsection" id="fotografie">
              <div className="subsection-head">
                <h3 className="subsection-title">{work.photography.title}</h3>
                <p className="subsection-text">{work.photography.description}</p>
              </div>
              <div className="photo-grid">
                {work.photography.items.map((photo) => (
                  <figure className={`photo-card ${photo.size}`} key={photo.label}>
                    <img src={photo.src} alt={photo.alt} loading="lazy" />
                    <figcaption className="photo-label">{photo.label}</figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <div className="subsection" id="videografie">
              <div className="subsection-head">
                <h3 className="subsection-title">{work.videography.title}</h3>
                <p className="subsection-text">{work.videography.description}</p>
              </div>
              <div className="project-grid">
                {work.videography.projects.map((project) => (
                  <article className="project-card" key={project.title}>
                    <figure className="project-image">
                      <img src={project.image} alt={project.alt} loading="lazy" />
                    </figure>
                    <p className="project-label">{project.label}</p>
                    <h4 className="project-title">{project.title}</h4>
                    <p className="project-text">{project.text}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="subsection" id="produktion">
              <div className="subsection-head">
                <h3 className="subsection-title">{work.production.title}</h3>
                <p className="subsection-text">{work.production.description}</p>
              </div>
              <div className="feature-layout">
                <figure className="feature-image">
                  <img
                    src={work.production.image.src}
                    alt={work.production.image.alt}
                    loading="lazy"
                  />
                  <figcaption className="image-note">{work.production.image.caption}</figcaption>
                </figure>
                <div className="feature-copy">
                  <p className="feature-text">{work.production.text}</p>
                  <ul className="simple-list">
                    {work.production.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="subsection" id="websites">
              <div className="subsection-head">
                <h3 className="subsection-title">{work.websites.title}</h3>
                <p className="subsection-text">{work.websites.description}</p>
              </div>
              <article className="website-card">
                <figure className="project-image project-image-wide">
                  <img
                    src={work.websites.project.image}
                    alt={work.websites.project.alt}
                    loading="lazy"
                  />
                </figure>
                <div className="website-copy">
                  <p className="project-label">{work.websites.project.label}</p>
                  <h4 className="project-title">{work.websites.project.title}</h4>
                  <p className="project-text">{work.websites.project.text}</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-soft" id="leistungen" aria-labelledby="services-title">
          <div className="container">
            <div className="section-intro section-intro-small">
              <p className="eyebrow">{services.eyebrow}</p>
              <h2 className="section-title" id="services-title">{services.title}</h2>
            </div>
            <div className="services-list">
              {services.items.map((service) => (
                <div className="service-row" key={service.id}>
                  <span className="service-name">{service.name}</span>
                  <p className="service-desc">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="kontakt" aria-labelledby="contact-title">
          <div className="container contact-layout">
            <div>
              <p className="eyebrow">{contact.eyebrow}</p>
              <h2 className="section-title" id="contact-title">{contact.title}</h2>
              <p className="section-text">{contact.text}</p>
            </div>
            <div className="contact-card">
              <p className="contact-label">{contact.emailLabel}</p>
              <a className="contact-mail" href={`mailto:${contact.email}`}>{contact.email}</a>
              <p className="contact-small">{contact.note}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-name">{footer.name}</p>
          <p className="footer-note">{footer.note}</p>
        </div>
      </footer>
    </div>
  )
}

export default App
