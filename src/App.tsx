import { useEffect, useRef, useState } from 'react'
import './App.css'

const services = [
  {
    id: '01',
    name: 'Social Media Management',
    description: 'Planung, Content und Betreuung für einen stimmigen Auftritt.',
  },
  {
    id: '02',
    name: 'Fotografie',
    description: 'Portraits, Reportagen und Bilder für Marken und Projekte.',
  },
  {
    id: '03',
    name: 'Videografie',
    description: 'Kurze Videos, Imagefilme und Inhalte für Social Media.',
  },
  {
    id: '04',
    name: 'Produktionsleitung',
    description: 'Organisation, Abläufe und Koordination rund um den Dreh.',
  },
  {
    id: '05',
    name: 'Websites',
    description: 'Klare Seiten, die Inhalte verständlich präsentieren.',
  },
]

const socialProjects = [
  {
    title: 'Social-Media-Auftritt für Marke / Projekt',
    label: 'Social Media',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1400&q=80',
    alt: 'Platzhalterbild für ein Social-Media-Projekt',
    text: 'Hier kommt ein kurzes Projektbeispiel rein: Was war das Ziel, welche Inhalte wurden erstellt und was ist entstanden?',
  },
  {
    title: 'Kampagne oder Content-Serie',
    label: 'Social Media',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80',
    alt: 'Platzhalterbild für eine Kampagne',
    text: 'Platz für eine zweite Referenz. Zum Beispiel eine Kampagne, ein Relaunch oder eine laufende Betreuung.',
  },
]

const socialVideos = [
  {
    title: 'Social-Media-Video 1',
    src: '/videos/007.mp4',
  },
  {
    title: 'Social-Media-Video 2',
    src: '/videos/Timeline 2.mov',
  },
  {
    title: 'Social-Media-Video 3',
    src: '/videos/AQOrltTp_qzMTXoon8C57sysiyFh3J9z9A4b-vAT9y6xP6K9Ll-f0PvFu4LS1t_dIX144YfHV4SgUlV0qg9uxzZqJVIulZdgI9RwMC8.mp4',
  },
]

function SocialVideo({
  video,
  isSoundOn,
  onToggleSound,
}: {
  video: { title: string; src: string }
  isSoundOn: boolean
  onToggleSound: () => void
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
          aria-label={isSoundOn ? `Ton aus für ${video.title}` : `Ton an für ${video.title}`}
          aria-pressed={isSoundOn}
          title={isSoundOn ? 'Ton aus' : 'Ton an'}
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

const videoProjects = [
  {
    title: 'Imagefilm / Markenfilm',
    label: 'Videografie',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1400&q=80',
    alt: 'Platzhalterbild für ein Videoprojekt',
    text: 'Kurze Beschreibung zum Video: Worum ging es, welche Stimmung sollte entstehen und wo wurde es eingesetzt?',
  },
  {
    title: 'Social-Video / Kurzformat',
    label: 'Videografie',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1400&q=80',
    alt: 'Platzhalterbild für einen Videoschnitt',
    text: 'Platz für ein zweites Beispiel, etwa Reels, Kurzclips oder ein wiederkehrendes Videoformat.',
  },
]

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80',
    alt: 'Platzhalterbild für eine Reportage',
    label: 'Reportage',
    size: 'wide',
  },
  {
    src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=80',
    alt: 'Platzhalterbild für ein Portrait',
    label: 'Portrait',
    size: 'tall',
  },
  {
    src: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80',
    alt: 'Platzhalterbild für ein Detailfoto',
    label: 'Detail',
    size: 'tall',
  },
]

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

  return (
    <div className="page">
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="nav">
          <a className="brand" href="#top">
            Philipp Salgert
          </a>

          <button
            className="menu-toggle"
            aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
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
            <a href="#arbeit" onClick={closeMenu}>Arbeiten</a>
            <a href="#leistungen" onClick={closeMenu}>Leistungen</a>
            <a href="#kontakt" onClick={closeMenu}>Kontakt</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">Portfolio</p>
              <h1 className="hero-title">
                Social Media, Foto, Video und Web.
              </h1>
              <p className="hero-lead">
                Ich unterstütze bei Inhalten und Produktionen — von der Idee bis zum fertigen Ergebnis.
                Diese Seite ist eine einfache Übersicht mit Platz für Referenzen.
              </p>
              <div className="hero-actions">
                <a className="btn-primary" href="#arbeit">Arbeiten ansehen</a>
                <a className="btn-secondary" href="#kontakt">Kontakt</a>
              </div>
            </div>

            <figure className="hero-image">
              <img
                src="/images/IMG_0264.jpg?v=2"
                alt="Portfolio Bild 1"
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
                <h3 className="subsection-title">Social Media Management</h3>
                <p className="subsection-text">Strategie, Content und Betreuung.</p>
              </div>
              <div className="project-grid">
                {socialProjects.map((project) => (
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
                  <h4 className="video-block-title">Social-Media-Videos</h4>
                  <p className="subsection-text">Kurze Einblicke im 9:16-Format.</p>
                </div>
                <div className="video-grid">
                  {socialVideos.map((video) => (
                    <SocialVideo
                      key={video.src}
                      video={video}
                      isSoundOn={activeSound === video.src}
                      onToggleSound={() => setActiveSound((prev) => (prev === video.src ? null : video.src))}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="subsection" id="fotografie">
              <div className="subsection-head">
                <h3 className="subsection-title">Fotografie</h3>
                <p className="subsection-text">Platz für Portraits, Reportagen und Kampagnenbilder.</p>
              </div>
              <div className="photo-grid">
                {photos.map((photo) => (
                  <figure className={`photo-card ${photo.size}`} key={photo.label}>
                    <img src={photo.src} alt={photo.alt} loading="lazy" />
                    <figcaption className="photo-label">{photo.label}</figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <div className="subsection" id="videografie">
              <div className="subsection-head">
                <h3 className="subsection-title">Videografie</h3>
                <p className="subsection-text">Platz für Imagefilme, Social Videos und weitere Projekte.</p>
              </div>
              <div className="project-grid">
                {videoProjects.map((project) => (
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
                <h3 className="subsection-title">Produktionsleitung</h3>
                <p className="subsection-text">Damit vor Ort alles reibungslos läuft.</p>
              </div>
              <div className="feature-layout">
                <figure className="feature-image">
                  <img
                    src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80"
                    alt="Platzhalterbild für Produktion oder Behind-the-Scenes"
                    loading="lazy"
                  />
                  <figcaption className="image-note">Platzhalterbild — Behind-the-Scenes / Produktion</figcaption>
                </figure>
                <div className="feature-copy">
                  <p className="feature-text">
                    Bei Produktionen geht es oft um viele kleine Dinge gleichzeitig. Ich unterstütze dabei,
                    dass Abläufe klar sind und das Team sich auf die eigentliche Arbeit konzentrieren kann.
                  </p>
                  <ul className="simple-list">
                    <li>Planung und Vorbereitung</li>
                    <li>Koordination am Set</li>
                    <li>Abläufe und Zeitplan im Blick behalten</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="subsection" id="websites">
              <div className="subsection-head">
                <h3 className="subsection-title">Websites</h3>
                <p className="subsection-text">Einfache, klare Websites für Projekte und Auftritte.</p>
              </div>
              <article className="website-card">
                <figure className="project-image project-image-wide">
                  <img
                    src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1600&q=80"
                    alt="Platzhalterbild für eine Website-Referenz"
                    loading="lazy"
                  />
                </figure>
                <div className="website-copy">
                  <p className="project-label">Website-Referenz</p>
                  <h4 className="project-title">Projektname / Website</h4>
                  <p className="project-text">
                    Platz für eine Website-Referenz. Hier kann kurz stehen, was gemacht wurde:
                    zum Beispiel Konzept, Gestaltung und Umsetzung.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-soft" id="leistungen" aria-labelledby="services-title">
          <div className="container">
            <div className="section-intro section-intro-small">
              <p className="eyebrow">Leistungen</p>
              <h2 className="section-title" id="services-title">Wobei ich helfen kann.</h2>
            </div>
            <div className="services-list">
              {services.map((service) => (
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
              <p className="eyebrow">Kontakt</p>
              <h2 className="section-title" id="contact-title">Lass uns kurz sprechen.</h2>
              <p className="section-text">
                Wenn du ein Projekt planst oder jemanden für Content, Produktion oder eine Website suchst,
                schreib mir einfach.
              </p>
            </div>
            <div className="contact-card">
              <p className="contact-label">E-Mail</p>
              <a className="contact-mail" href="mailto:hallo@deinname.de">hallo@deinname.de</a>
              <p className="contact-small">Platzhalter — bitte durch deine echte Adresse ersetzen.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-name">Philipp Salgert</p>
          <p className="footer-note">Portfolio 2026</p>
        </div>
      </footer>
    </div>
  )
}

export default App
