import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { Icon, addCollection } from '@iconify/react'
import logos from '@iconify-json/logos/icons.json'
import simpleIcons from '@iconify-json/simple-icons/icons.json'

addCollection(logos)
addCollection(simpleIcons)

function App() {
  const [theme, setTheme] = useState('light')
  const [selectedImage, setSelectedImage] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const { scrollYProgress } = useScroll()

  const progressScale = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  const navLinks = [
    { label: 'About', id: 'about' },
    { label: 'Experience', id: 'experience' },
    { label: 'Projects', id: 'projects' },
    { label: 'Skills', id: 'skills' },
    { label: 'Credentials', id: 'certifications' },
    { label: 'Education', id: 'education' },
    { label: 'Contact', id: 'contact' },
  ]

  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'experience',
      'projects',
      'skills',
      'certifications',
      'education',
      'contact',
    ]

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          )

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id)
        }
      },
      {
        rootMargin: '-15% 0px -70% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  // Lightbox keyboard and scroll handling
  useEffect(() => {
    if (!selectedImage) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedImage(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [selectedImage])

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }

  const projects = [
    {
      title: 'RomaOne — POS with Inventory System',
      type: 'Business System',
      role: 'Full-Stack Developer',
      desc: 'A full-stack inventory management and point-of-sale system developed for multi-business operations, featuring role-based authentication, inventory tracking, stock adjustments, and relational data management.',
      tech: [
        'React',
        'TypeScript',
        'Node.js',
        'Express.js',
        'MySQL',
        'Tailwind CSS',
      ],
      image: '/projects/romaone.png',
      url: '/RomaOne - Project Overview.pdf',
      featured: true,
      action: 'Case Study',
    },

    {
      title: 'Resort Reservation & Billing System',
      type: 'Capstone Project',
      role: 'Back-End Developer',
      desc: 'A web-based reservation and billing system designed to streamline booking, customer management, billing, invoice generation, and real-time transaction recording.',
      tech: [
        'PHP',
        'MySQL',
        'JavaScript',
        'HTML',
        'CSS',
      ],
      image: '/projects/reservation.png',
      url: 'https://www.researchgate.net/publication/397900247_Development_of_a_Web-Based_Reservation_and_Billing_System_for_Hacienda_Angelita_Nature_Farm_and_Resort_in_San_Rafael_Bulacan',
      featured: true,
      action: 'Research',
    },

    {
      title: 'Rowlr — Personal Finance Manager',
      type: 'Web Application',
      role: 'Full-Stack Developer',
      desc: 'A full-stack personal finance application with secure authentication, expense tracking, wallet management, income logging, and AI-powered spending insights.',
      tech: [
        'React',
        'Vite',
        'Supabase',
        'Groq AI',
      ],
      image: '/projects/rowlr.png',
      url: 'https://rowlr.vercel.app/',
      featured: true,
      action: 'Live Demo',
    },

    {
      title: 'Rectory — Inventory Management System',
      type: 'Web Application',
      role: 'Full-Stack Developer',
      desc: 'A professional inventory management platform for tracking products, stock levels, users, and financial data through a responsive business dashboard.',
      tech: [
        'React',
        'Vite',
        'Tailwind CSS',
      ],
      image: '/projects/rectory.png',
      url: 'https://rectory-rrc.vercel.app/',
      featured: true,
      action: 'Live Demo',
    },

    {
      title: 'Taskly — AI-Powered Todo App',
      type: 'Web Application',
      role: 'Developer',
      desc: 'A smart task management application that uses AI to prioritize and categorize tasks while maintaining user-specific data locally.',
      tech: [
        'React',
        'Groq AI',
        'JavaScript',
      ],
      image: null,
      url: 'https://taskly-rrc.vercel.app',
      featured: false,
      action: 'Live Demo',
    },

    {
      title: 'Saveur — Community Recipe App',
      type: 'Web Application',
      role: 'Developer',
      desc: 'A recipe-sharing platform where users can generate recipes using AI, upload food photos, and discover dishes shared by the community.',
      tech: [
        'React',
        'Supabase',
        'Groq AI',
      ],
      image: null,
      url: 'https://saveur-rrc.vercel.app',
      featured: false,
      action: 'Live Demo',
    },
  ]

  const featuredProjects = projects.filter(
    (project) => project.featured
  )

  const otherProjects = projects.filter(
    (project) => !project.featured
  )

  const certifications = [
    {
      title: "Python Essentials 1",
      issuer: "Cisco Networking Academy",
      date: "May 2026",
      image: "/certifications/python-essentials-1.png",
      link: "https://www.credly.com/earner/earned/badge/3b2255ab-6259-4720-ab14-4d149f6a2feb"
    },

    {
      title: "Python Essentials 2",
      issuer: "Cisco Networking Academy",
      date: "May 2026",
      image: "/certifications/python-essentials-2.png",
      link: "https://www.credly.com/badges/606837f9-2de5-4ae8-8ec1-202c1a8e0b30"
    },

    {
      title: "JavaScript Essentials 1",
      issuer: "Cisco Networking Academy",
      date: "April 2026",
      image: "/certifications/javascript-essentials-1.png",
      link: "https://www.credly.com/badges/569c2dd9-9f86-4f56-9108-c511217ffb71"
    },

    {
      title: "JavaScript Essentials 2",
      issuer: "Cisco Networking Academy",
      date: "April 2026",
      image: "/certifications/javascript-essentials-2.png",
      link: "https://www.credly.com/badges/3cbe46a1-2e39-4ec5-97e3-ac6cc0623791"
    },

    {
      title: "C++ Advanced",
      issuer: "Cisco Networking Academy",
      date: "April 2026",
      image: "/certifications/cpp-advanced.png",
      link: "https://www.credly.com/badges/f4e0d633-4fcb-4503-a15b-8025568a9c61"
    },

    {
      title: "IT Specialist — Databases",
      issuer: "Certiport",
      date: "November 2025",
      image: "/certifications/database-specialist.png",
      link: "https://www.certiport.com/portal/Pages/PrintTranscriptInfo.aspx?action=Cert&id=467&cvid=K6a07sGqD6/XO5BnRmHlSA=="
    },

    {
      title: "IT Specialist — HTML and CSS",
      issuer: "Certiport",
      date: "October 2025",
      image: "/certifications/html-css-specialist.png",
      link: "https://www.certiport.com/portal/Pages/PrintTranscriptInfo.aspx?action=Cert&id=468&cvid=Z/S9f/FN4Se3nD1Om8KzWw=="
    },

    {
      title: "Job Ready: Employability Skills",
      issuer: "Wadhwani Foundation",
      date: "March 2026",
      image: "/certifications/job-ready-skills.png",
      link: "https://web.certificate.wfglobal.org/en/certificate?certificateId=69b8a06d7094e0b27a9c66b8"
    }
  ];

  const skills = {
    Frontend: [
      'React',
      'TypeScript',
      'JavaScript',
      'Vite',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
    ],
    Backend: [
      'Node.js',
      'Express.js',
      'PHP',
      'REST APIs',
    ],
    Database: [
      'MySQL',
      'Supabase',
      'Relational Design',
      'CRUD',
    ],
    Languages: [
      'JavaScript',
      'TypeScript',
      'PHP',
      'Python',
      'C++',
    ],
    'QA & Tools': [
      'Software Testing',
      'Data Validation',
      'Git',
      'GitHub',
      'AJAX',
    ],
  }

  const technologyGroups = [
    {
      number: '01',
      title: 'Programming Languages',
      description: 'Languages used to build application logic and functionality.',
      technologies: [
        { name: 'JavaScript', logo: 'javascript' },
        { name: 'TypeScript', logo: 'typescript' },
        { name: 'PHP', logo: 'php' },
        { name: 'Python', logo: 'python' },
        { name: 'C++', logo: 'cplusplus' },
      ],
    },
    {
      number: '02',
      title: 'Frontend Development',
      description: 'Libraries and technologies for building user interfaces.',
      technologies: [
        { name: 'React', logo: 'react' },
        { name: 'Vite', logo: 'vitejs' },
        { name: 'HTML5', logo: 'html-5' },
        { name: 'CSS3', logo: 'css-3' },
        { name: 'Tailwind CSS', logo: 'tailwindcss' },
      ],
    },
    {
      number: '03',
      title: 'Backend Development',
      description: 'Server-side technologies and application architecture.',
      technologies: [
        { name: 'Node.js', logo: 'nodejs' },
        { name: 'Express.js', logo: 'express' },
      ],
    },
    {
      number: '04',
      title: 'Databases & Backend Services',
      description: 'Data storage, management, and backend platforms.',
      technologies: [
        { name: 'MySQL', logo: 'mysql' },
        { name: 'Supabase', logo: 'supabase' },
      ],
    },
    {
      number: '05',
      title: 'Development Tools',
      description: 'Tools used throughout development and collaboration.',
      technologies: [
        { name: 'Git', logo: 'git-icon' },
        { name: 'GitHub', logo: 'github-icon' },
        { name: 'Postman', logo: 'postman' },
      ],
    },
  ]

  const technicalPractices = [
    { name: 'AJAX', icon: 'mdi:sync' },
    { name: 'REST APIs', icon: 'carbon:api' },
    { name: 'CRUD Operations', icon: 'mdi:database-cog-outline' },
    { name: 'Relational Design', icon: 'mdi:graph-outline' },
    { name: 'Software Testing', icon: 'mdi:test-tube' },
    { name: 'Data Validation', icon: 'mdi:clipboard-check-outline' },
  ]

  const openProject = (url) => {
    if (url === '#') {
      scrollToSection('contact')
      return
    }

    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  return (
    <div className={`portfolio-app ${theme}`}>
      
      {/* NAVIGATION */}

      <motion.div
        className="scroll-progress"
        style={{ scaleX: progressScale }}
      />

      <nav className="navbar" aria-label="Main navigation">
        <div className="layout-wrapper nav-content">

          <button
            type="button"
            className="logo"
            onClick={() => {
              scrollToSection('home')
              setMobileMenuOpen(false)
            }}
            aria-label="Go to homepage"
          >
            RC<span className="highlight">.</span>
          </button>

          <div
            id="primary-navigation"
            className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}
          >
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.id}
                className={`nav-link ${
                  activeSection === link.id ? 'active' : ''
                }`}
                aria-current={
                  activeSection === link.id ? 'location' : undefined
                }
                onClick={() => {
                  scrollToSection(link.id)
                  setMobileMenuOpen(false)
                }}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="nav-actions">

            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${
                theme === 'dark' ? 'light' : 'dark'
              } mode`}
            >
              <span className="theme-icon" aria-hidden="true">
                {theme === 'dark' ? '☀' : '◐'}
              </span>

              <span className="theme-label">
                {theme === 'dark' ? 'Light' : 'Dark'}
              </span>
            </button>

            <button
              type="button"
              className={`mobile-menu-toggle ${
                mobileMenuOpen ? 'open' : ''
              }`}
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="primary-navigation"
            >
              <span />
              <span />
            </button>

          </div>

        </div>
      </nav>

      <main>
        
        {/* HERO */}

        <section id="home" className="hero-section">

          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />

          <div className="layout-wrapper hero">

            <motion.div
              className="hero-content"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.13,
                    delayChildren: 0.2,
                  },
                },
              }}
            >

              <motion.div
                className="hero-status"
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <span className="status-dot" />
                <span>IT GRADUATE · OPEN TO OPPORTUNITIES</span>
              </motion.div>

              <motion.p
                className="overline"
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                SOFTWARE DEVELOPMENT · QUALITY · TECHNOLOGY
              </motion.p>

              <motion.h1
                className="hero-heading"
                variants={{
                  hidden: { opacity: 0, y: 35 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.9, ease: 'easeOut' },
                  },
                }}
              >
                Building ideas
                <br />
                into <span className="hero-heading-accent">digital</span>
                <br />
                experiences<span className="highlight">.</span>
              </motion.h1>

              <motion.div
                className="hero-bottom"
                variants={{
                  hidden: { opacity: 0, y: 25 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.8 },
                  },
                }}
              >

                <p className="hero-subtext">
                  I'm <strong>Rowell R. Castro</strong>, an Information
                  Technology graduate from the University of the East.
                  I enjoy building applications, working with databases,
                  exploring new technologies, and creating reliable
                  digital solutions.
                </p>

                <div className="hero-btns">

                  <button
                    className="btn-primary"
                    onClick={() => scrollToSection('projects')}
                  >
                    Explore My Work <span>↗</span>
                  </button>

                  <a
                    href="/Rowell Castro - Resume (DEV).pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    View Resume <span>↗</span>
                  </a>

                </div>

              </motion.div>

            </motion.div>

            <motion.div
              className="hero-side-note"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 1 }}
            >
              <span className="side-note-line" />
              <span>MANILA, PHILIPPINES</span>
              <span>14°35' N · 120°59' E</span>
            </motion.div>

            <motion.div
              className="hero-scroll"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
            >
              <span className="scroll-line" />
              <span>SCROLL TO DISCOVER</span>
            </motion.div>

            <div className="hero-index">
              <span>PORTFOLIO</span>
              <span>2026 — PRESENT</span>
            </div>

          </div>

        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="about-section section-padding">
          <div className="section-container">
            <motion.div
              className="section-heading"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
            >
              <span className="section-eyebrow">01 / ABOUT ME</span>
              <h2>
                Curious by nature.
                <br />
                <span className="text-muted">Driven by technology.</span>
              </h2>
            </motion.div>

            <div className="about-grid">
              <motion.div
                className="about-intro"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8 }}
              >
                <p className="about-lead">
                  I'm an Information Technology graduate who enjoys exploring
                  how technology can solve practical problems and create
                  meaningful digital experiences.
                </p>

                <p>
                  My experience spans application development, database
                  management, software quality assurance, and technical
                  problem-solving. I enjoy understanding how systems work
                  behind the scenes just as much as creating their interfaces.
                </p>

                <p>
                  I'm continuously learning, experimenting with new tools,
                  and looking for opportunities to contribute, collaborate,
                  and grow as a technology professional.
                </p>

                <div className="about-location">
                  <span className="location-indicator" />
                  Based in Manila, Philippines
                </div>
              </motion.div>

              <div className="about-focus-grid">
                {[
                  {
                    number: '01',
                    title: 'Development',
                    description:
                      'Building web applications, business systems, and digital tools.',
                    icon: '⌘',
                  },
                  {
                    number: '02',
                    title: 'Quality Assurance',
                    description:
                      'Testing functionality, validating data, and improving reliability.',
                    icon: '◈',
                  },
                  {
                    number: '03',
                    title: 'Problem Solving',
                    description:
                      'Breaking down technical challenges into practical solutions.',
                    icon: '⌁',
                  },
                  {
                    number: '04',
                    title: 'Continuous Learning',
                    description:
                      'Exploring technologies and expanding my technical capabilities.',
                    icon: '↗',
                  },
                ].map((item, index) => (
                  <motion.div
                    key={item.number}
                    className="about-focus-card"
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.12,
                    }}
                    whileHover={{ y: -6 }}
                  >
                    <div className="focus-card-top">
                      <span className="focus-icon">{item.icon}</span>
                      <span className="focus-number">{item.number}</span>
                    </div>

                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="experience-section section-padding">
          <div className="section-container">
            <motion.div
              className="section-heading"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
            >
              <span className="section-eyebrow">02 / EXPERIENCE</span>
              <h2>
                Where I've
                <br />
                <span className="text-muted">made an impact.</span>
              </h2>
              <p className="section-description">
                Learning through real-world projects, collaboration, and hands-on experience.
              </p>
            </motion.div>

            <div className="experience-timeline">
              <motion.div
                className="experience-entry"
                initial={{ opacity: 0, x: -35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8 }}
              >
                <div className="timeline-marker">
                  <span />
                </div>

                <div className="experience-date">
                  <span>DEC 2025 — MAR 2026</span>
                  <span className="experience-duration">INTERNSHIP</span>
                </div>

                <div className="experience-content">
                  <div className="experience-company-row">
                    <div>
                      <h3>Solutions Intern</h3>
                      <h4>Procurement and Solutions Institute of Asia (PASIA)</h4>
                    </div>
                    <span className="experience-location">Makati, Philippines</span>
                  </div>

                  <p className="experience-summary">
                    Supported procurement-related data operations by maintaining
                    accurate records, validating information, and helping ensure
                    data consistency across business processes.
                  </p>

                  <div className="experience-details">
                    <div className="experience-detail">
                      <span className="detail-index">01</span>
                      <div>
                        <h5>Data Management</h5>
                        <p>
                          Encoded, updated, and maintained procurement-related
                          hospital data and records.
                        </p>
                      </div>
                    </div>

                    <div className="experience-detail">
                      <span className="detail-index">02</span>
                      <div>
                        <h5>Quality Checks</h5>
                        <p>
                          Reviewed SKU information and identified duplicate,
                          missing, inconsistent, and incorrectly formatted data.
                        </p>
                      </div>
                    </div>

                    <div className="experience-detail">
                      <span className="detail-index">03</span>
                      <div>
                        <h5>Data Verification</h5>
                        <p>
                          Cross-checked records against source documents to
                          help maintain data accuracy and integrity.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="experience-tags">
                    {['Data Validation', 'Quality Checking', 'Data Management', 'Documentation'].map(
                      (tag) => (
                        <span key={tag}>{tag}</span>
                      )
                    )}
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="experience-note"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7 }}
              >
                <span className="note-symbol">✳</span>
                <p>
                  Every experience is an opportunity to learn something new.
                  I'm looking forward to applying what I've learned to new
                  challenges and professional environments.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS SECTION */}
        <section id="projects" className="wide-section projects-section">
          <div className="layout-wrapper">

            <div className="projects-heading">
              <div>
                <span className="section-eyebrow">03 / SELECTED WORK</span>
                <h2>Projects built to solve<br />real problems.</h2>
              </div>

              <p>
                A selection of applications and systems I've developed,
                exploring different technologies, workflows, and ideas.
              </p>
            </div>

            <div className="projects-grid">

              {featuredProjects.map((project, index) => (
                <article
                  key={project.title}
                  className={`project-showcase-card ${index === 0 ? 'project-showcase-featured' : ''}`}
                >
                  <div className="project-card-top">
                    <span className="project-index">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="project-type">
                      {project.type}
                    </span>
                  </div>

                  {project.image && (
                    <button
                      type="button"
                      className="project-preview"
                      onClick={() =>
                        setSelectedImage({
                          src: project.image,
                          title: project.title,
                        })
                      }
                      aria-label={`View ${project.title} screenshot`}
                    >
                      <img
                        src={project.image}
                        alt={`${project.title} application screenshot`}
                        loading="lazy"
                      />

                      <span className="project-preview-overlay">
                        <span>VIEW PREVIEW ↗</span>
                      </span>
                    </button>
                  )}

                  <div className="project-card-content">

                    <div className="project-card-heading">
                      <div>
                        <span className="project-role">
                          {project.role}
                        </span>

                        <h3>{project.title}</h3>
                      </div>

                      <span className="project-arrow">↗</span>
                    </div>

                    <p className="project-description">
                      {project.desc}
                    </p>

                    <div className="project-tech">
                      {project.tech.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    <div className="project-card-footer">
                      <span className="project-category">
                        {project.type}
                      </span>

                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                        aria-label={`${project.action}: ${project.title}`}
                      >
                        {project.action}
                        <span>↗</span>
                      </a>
                    </div>

                  </div>
                </article>
              ))}

            </div>

          </div>
        </section>

        {/* OTHER PROJECTS SECTION */}
        <section className="wide-section other-projects-section">
          <div className="layout-wrapper">

            <div className="other-projects-heading">
              <div>
                <span className="section-eyebrow">04 / MORE EXPERIMENTS</span>
                <h2>Other projects.</h2>
              </div>

              <span className="project-count">
                {String(otherProjects.length).padStart(2, '0')} PROJECTS
              </span>
            </div>

            <div className="other-projects-grid">

              {otherProjects.map((project, index) => (
                <article
                  key={project.title}
                  className="other-project-card"
                >

                  <div className="other-project-top">
                    <span className="project-index">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="project-type">
                      {project.type}
                    </span>
                  </div>

                  <div className="other-project-main">
                    <span className="project-role">
                      {project.role}
                    </span>

                    <h3>{project.title}</h3>

                    <p className="project-description">
                      {project.desc}
                    </p>
                  </div>

                  <div className="project-tech">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="other-project-footer">
                    <span>PERSONAL PROJECT</span>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                      aria-label={`${project.action}: ${project.title}`}
                    >
                      {project.action}
                      <span>↗</span>
                    </a>
                  </div>

                </article>
              ))}

            </div>

          </div>
        </section>

        {/* TECHNICAL SKILLS SECTION */}
        <section id="skills" className="wide-section skills-section">
          <div className="layout-wrapper">

            <div className="skills-heading">
              <div>
                <span className="section-eyebrow">
                  05 / TECHNICAL EXPERTISE
                </span>
                <h2>
                  My technology<br />
                  ecosystem.
                </h2>
              </div>

              <p>
                The programming languages, frameworks, platforms,
                and tools I use to develop applications and solve
                technical problems.
              </p>
            </div>

            <div className="skills-overview">
              <div>
                <span className="overview-label">TECHNOLOGY STACK</span>
                <h3>Across different areas of development.</h3>
              </div>

              <span className="overview-count">
                {String(
                  technologyGroups.reduce(
                    (total, group) => total + group.technologies.length,
                    0
                  )
                ).padStart(2, '0')} TECHNOLOGIES
              </span>
            </div>

            <div className="technology-groups">
              {technologyGroups.map((group) => (
                <article
                  className="technology-group"
                  key={group.number}
                >
                  <div className="technology-group-heading">
                    <div className="technology-group-title">
                      <span className="technology-number">
                        {group.number}
                      </span>

                      <div>
                        <h3>{group.title}</h3>
                        <p>{group.description}</p>
                      </div>
                    </div>

                    <span className="technology-total">
                      {String(group.technologies.length).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="technology-logo-grid">
                    {group.technologies.map((technology) => (
                      <div
                        className="technology-logo-card"
                        key={technology.name}
                        title={technology.name}
                      >
                        <div className="technology-logo">
                          <Icon
                            icon={
                              technology.logo === 'cplusplus'
                                ? 'simple-icons:cplusplus'
                                : `logos:${technology.logo}`
                            }
                            width="42"
                            height="42"
                          />
                        </div>

                        <span>{technology.name}</span>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="practices-section">
              <div className="practices-heading">
                <div>
                  <span className="section-eyebrow">
                    ADDITIONAL EXPERTISE
                  </span>
                  <h3>Technical practices & concepts.</h3>
                </div>

                <span className="overview-count">
                  06 AREAS
                </span>
              </div>

              <div className="practices-grid">
                {technicalPractices.map((practice) => (
                  <div
                    className="practice-card"
                    key={practice.name}
                  >
                    <div className="practice-icon">
                      <Icon
                        icon={practice.icon}
                        width="24"
                        height="24"
                      />
                    </div>

                    <span>{practice.name}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* CERTIFICATIONS SECTION */}
        <section
          id="certifications"
          className="wide-section certifications-section"
        >
          <div className="layout-wrapper">

            <motion.div
              className="certifications-heading"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
            >
              <div>
                <span className="section-eyebrow">
                  06 / PROFESSIONAL DEVELOPMENT
                </span>
                <h2>
                  Credentials that<br />
                  <span>reflect my learning.</span>
                </h2>
              </div>

              <p>
                A collection of certifications and completed learning
                programs that demonstrate my commitment to developing
                my technical knowledge and professional skills.
              </p>
            </motion.div>

            <div className="certifications-overview">
              <div>
                <span className="overview-label">
                  CERTIFICATIONS & ACHIEVEMENTS
                </span>
                <h3>Continuous learning, one milestone at a time.</h3>
              </div>

              <span className="overview-count">
                {String(certifications.length).padStart(2, '0')} CREDENTIALS
              </span>
            </div>

            <div className="certifications-grid">
              {certifications.map((cert, index) => (
                <motion.article
                  key={cert.title}
                  className="certification-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.6,
                    delay: (index % 4) * 0.08,
                  }}
                  whileHover={{ y: -6 }}
                >
                  <div className="certification-card-top">
                    <span className="certification-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="certification-date">
                      {cert.date}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="certification-image-button"
                    onClick={() =>
                      setSelectedImage({
                        src: cert.image,
                        title: cert.title,
                      })
                    }
                    aria-label={`View ${cert.title} certificate`}
                  >
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      loading="lazy"
                    />

                    <span className="certification-image-overlay">
                      VIEW CERTIFICATE ↗
                    </span>
                  </button>

                  <div className="certification-content">
                    <span className="certification-label">
                      CERTIFICATION
                    </span>

                    <h3>{cert.title}</h3>

                    <p>{cert.issuer}</p>

                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="certification-verify"
                    >
                      Verify Credential
                      <span>↗</span>
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>

          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section
          id="education"
          className="wide-section education-section"
        >
          <div className="layout-wrapper">

            <motion.div
              className="education-heading"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
            >
              <div>
                <span className="section-eyebrow">
                  07 / ACADEMIC BACKGROUND
                </span>

                <h2>
                  Where my journey<br />
                  <span>began to take shape.</span>
                </h2>
              </div>

              <p>
                My academic foundation in information technology
                shaped my interest in software development,
                problem-solving, and building practical digital
                solutions.
              </p>
            </motion.div>

            <motion.article
              className="education-card"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
            >
              <div className="education-card-top">
                <span className="education-label">
                  UNDERGRADUATE EDUCATION
                </span>

                <span className="education-period">
                  2022 — 2026
                </span>
              </div>

              <div className="education-main">
                <div className="education-logo-wrap">
                  <img
                    src="/university/ue-logo.png"
                    alt="University of the East logo"
                    className="education-logo"
                    loading="lazy"
                  />
                </div>

                <div className="education-details">
                  <span className="education-degree">
                    BACHELOR'S DEGREE
                  </span>

                  <h3>
                    Bachelor of Science in<br />
                    Information Technology
                  </h3>

                  <p className="education-school">
                    University of the East — Manila
                  </p>

                  <p className="education-description">
                    Completed an undergraduate program focused on
                    information technology, software development,
                    database management, and computing fundamentals.
                  </p>
                </div>
              </div>

              <div className="education-achievements">
                <div className="education-achievement">
                  <span className="achievement-indicator">01</span>
                  <div>
                    <span className="achievement-label">
                      ACADEMIC RECOGNITION
                    </span>
                    <h4>Dean's Lister</h4>
                  </div>
                </div>

                <div className="education-achievement">
                  <span className="achievement-indicator">02</span>
                  <div>
                    <span className="achievement-label">
                      ACADEMIC RECOGNITION
                    </span>
                    <h4>College Scholar</h4>
                  </div>
                </div>

                <div className="education-achievement graduation-achievement">
                  <span className="achievement-indicator">03</span>
                  <div>
                    <span className="achievement-label">
                      COMPLETION
                    </span>
                    <h4>June 2026</h4>
                  </div>
                </div>
              </div>
            </motion.article>

          </div>
        </section>

        {/* CONTACT SECTION */}
        <section
          id="contact"
          className="wide-section contact-section"
        >
          <div className="layout-wrapper">

            <motion.div
              className="contact-heading"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
            >
              <span className="section-eyebrow">
                08 / GET IN TOUCH
              </span>

              <h2>
                Have something<br />
                <span>in mind? Let's talk.</span>
              </h2>

              <p>
                I'm open to opportunities, collaborations, and
                conversations where I can learn, contribute, and
                grow. Feel free to reach out.
              </p>
              
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=rowellrcastro@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-email-button"
              >
                <span>Let's start a conversation</span>
                <span className="contact-button-arrow">↗</span>
              </a>
            </motion.div>

            <motion.div
              className="contact-details"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <div className="contact-detail">
                <span className="contact-detail-label">
                  EMAIL
                </span>

                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=rowellrcastro@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  rowellrcastro@gmail.com
                  <span>↗</span>
                </a>
              </div>

              <div className="contact-detail">
                <span className="contact-detail-label">
                  SOCIALS
                </span>

                <div className="contact-social-links">
                  <a
                    href="https://www.linkedin.com/in/rowell-castro-5426a5238/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn <span>↗</span>
                  </a>

                  <a
                    href="https://github.com/Macharmly"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub <span>↗</span>
                  </a>

                  <a
                    href="https://www.facebook.com/RowellR.Castro"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Facebook <span>↗</span>
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <span className="contact-detail-label">
                  BASED IN
                </span>

                <p>Manila, Philippines</p>
              </div>
            </motion.div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="layout-wrapper">

          <div className="footer-main">
            <a href="#home" className="footer-brand">
              Rowell<span>.</span>
            </a>

            <p>
              Building ideas into digital experiences.
            </p>

            <a href="#home" className="footer-back-top">
              BACK TO TOP <span>↑</span>
            </a>
          </div>

          <div className="footer-bottom">
            <p>© 2026 Rowell R. Castro. All rights reserved.</p>
            <p>Designed & developed with React + Vite.</p>
          </div>

        </div>
      </footer>

      {/* IMAGE LIGHTBOX */}
      {selectedImage && (
        <motion.div
          className="image-lightbox"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedImage.title} preview`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image preview"
          >
            ×
          </button>

          <motion.div
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <img
              src={selectedImage.src}
              alt={`${selectedImage.title} enlarged preview`}
            />

            <p>{selectedImage.title}</p>
          </motion.div>
        </motion.div>
      )}

    </div>
  )
}

export default App