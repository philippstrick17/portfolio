export const content = {
  header: {
    brand: 'Philipp Salgert',
    nav: [
      { label: 'Arbeiten', href: '#arbeit' },
      { label: 'Leistungen', href: '#leistungen' },
      { label: 'Kontakt', href: '#kontakt' },
    ],
    menuOpenLabel: 'Menü öffnen',
    menuCloseLabel: 'Menü schließen',
  },

  hero: {
    eyebrow: 'Portfolio - 2026 / 2027',
    title: 'Social Media, Videoproduktion und mehr.',
    lead: 'Hi. mein Name ist Philipp! Ich bin 17 Jahre alt und mache mich neben der Schule selbstständig. Du kannst dir eine Zusammenarbeit vorstellen? - Dann scroll gerne weiter und schau dir meine Arbeit an!',
    primaryCta: {
      label: 'Arbeiten ansehen',
      href: '#arbeit',
    },
    secondaryCta: {
      label: 'Kontakt',
      href: '#kontakt',
    },
    image: {
      src: '/images/IMG_0264.jpg?v=3',
      alt: 'Portfolio Bild 1',
    },
  },

  work: {
    socialMedia: {
      title: 'Social Media Management',
      description: '',
      projects: [
        {
          title: 'Fertige Videos / Posts',
          label: '',
          image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1400&q=80',
          alt: 'Platzhalterbild für ein Social-Media-Projekt',
          text: 'Auch einzelne Videos oder Posts sind kein Problem. Hierbei kann ich von der Vorbereitung bis zum Posting alles übernehmen. Und das beste? - Kein fortführender Vertrag. Eine Rechnung für die gesamte Dienstleistung mit einem vorher festgelegten Preis.',
        },
        {
          title: 'Kampagne oder Content-Serie',
          label: '',
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80',
          alt: 'Platzhalterbild für eine Kampagne',
          text: 'Du willst eine vollständig produzierte Kampagne zu deinem Unternehmen, deiner Partei oder NGO? Dann bist du bei mir genau richtig. Mit Erfahrung in Politik und großen Videoproduktionen weiß ich genau was es benötigt um einen sauberen Ablauf in einer Kampagne zu sichern.',
        },
      ],
      videosTitle: 'Zueltzt Produziert:',
      videosDescription: '',
      videos: [
        {
          title: 'Schülervertretung Anno-Gymnasium Siegburg',
          src: '/videos/007.mp4',
        },
        {
          title: 'Scheunenball Dorfjugend Braschoß',
          src: '/videos/Timeline 2.mov',
        },
        {
          title: 'PC-King Siegburg',
          src: '/videos/AQOrltTp_qzMTXoon8C57sysiyFh3J9z9A4b-vAT9y6xP6K9Ll-f0PvFu4LS1t_dIX144YfHV4SgUlV0qg9uxzZqJVIulZdgI9RwMC8.mp4',
        },
      ],
      soundOnLabel: 'Ton aus',
      soundOffLabel: 'Ton an',
    },

    photography: {
      title: 'Fotografie',
      description: '',
      items: [
        {
          src: `${import.meta.env.BASE_URL}images/DSC01613.jpg`,
          alt: 'Fotografie Portfolio Bild 1',
          label: 'Schülerband Anno-Gymnasium Siegburg',
          size: 'wide',
        },
        {
          src: `images/DSC01494.jpg`,
          alt: 'Fotografie Portfolio Bild 2',
          label: 'HSG Rhein-Sieg',
          size: 'tall',
        },
        {
          src: `images/IMG_0087.jpg`,
          alt: 'Fotografie Portfolio Bild 3',
          label: 'Drehtag 4 "Anstoß"',
          size: 'tall',
        },
        {
          src: `images/IMG_1443.jpg`,
          alt: 'Fotografie Portfolio Bild 4',
          label: 'Drehtag 4 "Anstoß"',
          size: 'wide',
        },
      ],
    },

    videography: {
      title: 'Videografie / Videoproduktion',
      description: '',
      projects: [
        {
          title: 'Pre-Production / On-Set',
          label: 'Videografie',
          image: `${import.meta.env.BASE_URL}images/IMG_0254.jpg`,
          alt: 'Pre-Production und On-Set',
          text: 'Kurze Beschreibung zum Video: Worum ging es, welche Stimmung sollte entstehen und wo wurde es eingesetzt?',
        },
        {
          title: 'Post-Production',
          label: 'Videografie',
          image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1400&q=80',
          alt: 'Platzhalterbild für einen Videoschnitt',
          text: 'Platz für ein zweites Beispiel, etwa Reels, Kurzclips oder ein wiederkehrendes Videoformat.',
        },
      ],
    },

    production: {
      title: 'Produktionsleitung',
      description: 'Damit vor Ort alles reibungslos läuft.',
      image: {
        src: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80',
        alt: 'Platzhalterbild für Produktion oder Behind-the-Scenes',
        caption: 'Platzhalterbild — Behind-the-Scenes / Produktion',
      },
      text: 'Bei Produktionen geht es oft um viele kleine Dinge gleichzeitig. Ich unterstütze dabei, dass Abläufe klar sind und das Team sich auf die eigentliche Arbeit konzentrieren kann.',
      points: [
        'Planung und Vorbereitung',
        'Koordination am Set',
        'Abläufe und Zeitplan im Blick behalten',
      ],
    },

    websites: {
      title: 'Websites',
      description: 'Einfache, klare Websites für Projekte und Auftritte.',
      project: {
        image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1600&q=80',
        alt: 'Platzhalterbild für eine Website-Referenz',
        label: 'Website-Referenz',
        title: 'Projektname / Website',
        text: 'Platz für eine Website-Referenz. Hier kann kurz stehen, was gemacht wurde: zum Beispiel Konzept, Gestaltung und Umsetzung.',
      },
    },
  },

  services: {
    eyebrow: 'Leistungen',
    title: 'Wobei ich helfen kann.',
    items: [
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
    ],
  },

  contact: {
    eyebrow: 'Kontakt',
    title: 'Lass uns kurz sprechen.',
    text: 'Wenn du ein Projekt planst oder jemanden für Content, Produktion oder eine Website suchst, schreib mir einfach.',
    emailLabel: 'E-Mail',
    email: 'hallo@deinname.de',
    note: 'Platzhalter — bitte durch deine echte Adresse ersetzen.',
  },

  footer: {
    name: 'Philipp Salgert',
    note: 'Portfolio 2026',
  },
} as const












