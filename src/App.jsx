import { useState } from 'react'

function App() {
  const [theme, setTheme] = useState('light')
  const [selectedImage, setSelectedImage] = useState(null)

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
      'Postman',
      'AJAX',
    ],
  }

  const featuredProjects = projects.filter(
    (project) => project.featured
  )

  const otherProjects = projects.filter(
    (project) => !project.featured
  )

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

      {/* =====================================================
          NAVIGATION
          ===================================================== */}

      <nav className="navbar">
        <div className="layout-wrapper nav-content">

          <button
            className="logo"
            onClick={() => scrollToSection('home')}
            aria-label="Go to homepage"
          >
            ROWELL<span className="highlight">.</span>CASTRO
          </button>

          <div className="nav-right">

            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${
                theme === 'dark' ? 'light' : 'dark'
              } mode`}
            >
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </button>

          </div>
        </div>
      </nav>


      <main>

        {/* =====================================================
            HERO
            ===================================================== */}

        <section
          id="home"
          className="layout-wrapper hero"
        >
          <p className="overline">
            FULL-STACK DEVELOPER
          </p>

          <h1>
            Rowell R. <span className="highlight">Castro</span>
          </h1>

          <div className="hero-footer">

            <p className="hero-subtext">
              BS Information Technology graduate from the
              <b> University of the East</b>, focused on
              building modern web applications, backend systems,
              and reliable database-driven solutions.
            </p>

            <div className="hero-btns">

              <button
                className="btn-primary"
                onClick={() => scrollToSection('projects')}
              >
                View My Work
              </button>

              <a
                href="/Rowell Castro - Resume (DEV).pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Resume ↗
              </a>

            </div>

          </div>
        </section>


        {/* =====================================================
            ABOUT
            ===================================================== */}

        <section
          id="about"
          className="wide-section"
        >

          <div className="layout-wrapper">

            <div className="section-title">
              <h2>01. What I Do</h2>
              <div className="title-line" />
            </div>

            <div className="info-split">

              <div className="bio-text">

                <h2>
                  Building with purpose.
                </h2>

                <p>
                  I build{' '}
                  <b>
                    full-stack web applications
                  </b>{' '}
                  with a focus on clean interfaces,
                  reliable backend systems, and
                  structured relational databases.
                </p>

                <br />

                <p>
                  My experience also includes{' '}
                  <b>
                    quality assurance and data validation
                  </b>
                  , giving me strong attention to
                  accuracy, consistency, edge cases,
                  and system reliability.
                </p>

              </div>


              <div className="glass-card">

                <h3>
                  Technical Focus
                </h3>

                <div className="tags">

                  <span>Full-Stack Development</span>
                  <span>React</span>
                  <span>Backend</span>
                  <span>MySQL</span>
                  <span>REST APIs</span>
                  <span>QA</span>
                  <span>Data Validation</span>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            EXPERIENCE
            ===================================================== */}

        <section
          id="experience"
          className="wide-section"
        >

          <div className="layout-wrapper">

            <div className="section-title">

              <h2>
                02. Experience
              </h2>

              <div className="title-line" />

            </div>


            <div className="experience-card glass-card">

              <div className="experience-header">

                <div>

                  <span className="experience-label">
                    PROFESSIONAL EXPERIENCE
                  </span>

                  <h3>
                    Procurement and Supply Institute of Asia
                  </h3>

                  <p className="experience-role">
                    Solutions Intern
                  </p>

                </div>

                <div className="experience-date">
                  Dec 2025 — Mar 2026
                  <br />
                  Makati, Philippines
                </div>

              </div>


              <div className="experience-content">

                <div className="experience-point">
                  <span>01</span>

                  <p>
                    Managed and maintained procurement-related
                    hospital data, performing accurate data
                    entry, record updates, and data preparation
                    to keep information complete and reliable.
                  </p>

                </div>


                <div className="experience-point">
                  <span>02</span>

                  <p>
                    Conducted quality assurance checks on SKU
                    records before production, identifying and
                    correcting duplicate entries, missing
                    information, inconsistencies, and formatting
                    issues.
                  </p>

                </div>


                <div className="experience-point">
                  <span>03</span>

                  <p>
                    Cross-checked encoded data against source
                    documents and existing records to reduce
                    data-entry errors and maintain data integrity.
                  </p>

                </div>


                <div className="experience-point">
                  <span>04</span>

                  <p>
                    Validated and prepared procurement and SKU
                    data for production while ensuring records
                    met accuracy and consistency requirements.
                  </p>

                </div>

              </div>


              <div className="tags">

                <span>Quality Assurance</span>
                <span>Data Validation</span>
                <span>Data Integrity</span>
                <span>SKU Management</span>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            FEATURED PROJECTS
            ===================================================== */}

        <section
          id="projects"
          className="wide-section"
        >
          <div className="layout-wrapper">

            <div className="section-title">
              <h2>
                03. Featured Projects
              </h2>

              <div className="title-line" />
            </div>


            <div className="responsive-grid grid-4">

              {featuredProjects.map(
                (project, index) => (

                  <div
                    key={project.title}
                    className="project-card featured-project"
                    role="button"
                    tabIndex={0}
                    onClick={() => openProject(project.url)}
                    onKeyDown={(event) => {
                      if (
                        event.key === 'Enter' ||
                        event.key === ' '
                      ) {
                        event.preventDefault()
                        openProject(project.url)
                      }
                    }}
                  >
                    <span className="card-index">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="project-type">
                      {project.type}
                    </span>

                    <h3>
                      {project.title}
                    </h3>

                    <p className="project-role">
                      {project.role}
                    </p>

                    <p>
                      {project.desc}
                    </p>

                    {/* PROJECT THUMBNAIL */}
                    {project.image && (
                      <button
                        type="button"
                        className="project-thumbnail"
                        onClick={(event) => {
                          event.stopPropagation()

                          setSelectedImage({
                            src: project.image,
                            title: project.title,
                          })
                        }}
                        aria-label={`Expand ${project.title} screenshot`}
                      >
                        <img
                          src={project.image}
                          alt={`${project.title} screenshot`}
                        />

                        <span className="thumbnail-expand">
                          ⤢
                        </span>
                      </button>
                    )}

                    {/* TECHNOLOGIES */}
                    <div className="tags">
                      {project.tech.map((tech) => (
                        <span key={tech}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-action">
                      {project.action} ↗
                    </div>
                  </div>

                )
              )}

            </div>

          </div>
        </section>


        {/* =====================================================
            OTHER PROJECTS
            ===================================================== */}

        <section className="wide-section">

          <div className="layout-wrapper">

            <div className="section-title">

              <h2>
                04. Other Projects
              </h2>

              <div className="title-line" />

            </div>


            <div className="responsive-grid grid-4">

              {otherProjects.map(
                (project, index) => (

                  <div
                    key={project.title}
                    className="project-card"
                    role="button"
                    tabIndex={0}
                    onClick={() =>
                      openProject(project.url)
                    }
                    onKeyDown={(event) => {

                      if (
                        event.key === 'Enter' ||
                        event.key === ' '
                      ) {
                        event.preventDefault()

                        openProject(project.url)
                      }

                    }}
                  >

                    <span className="card-index">
                      {String(index + 1).padStart(
                        2,
                        '0'
                      )}
                    </span>

                    <span className="project-type">
                      {project.type}
                    </span>

                    <h3>
                      {project.title}
                    </h3>

                    <p>
                      {project.desc}
                    </p>

                    <div className="tags">

                      {project.tech.map(
                        (tech) => (
                          <span key={tech}>
                            {tech}
                          </span>
                        )
                      )}

                    </div>

                    <div className="project-action">
                      {project.action} ↗
                    </div>

                  </div>

                )
              )}

            </div>

          </div>

        </section>


        {/* =====================================================
            TECHNICAL SKILLS
            ===================================================== */}

        <section
          id="skills"
          className="wide-section"
        >

          <div className="layout-wrapper">

            <div className="section-title">

              <h2>
                05. Technical Skills
              </h2>

              <div className="title-line" />

            </div>


            <div className="responsive-grid grid-4">

              {Object.entries(skills).map(
                ([category, items], index) => (

                  <div
                    key={category}
                    className="glass-card"
                  >

                    <span className="card-index">
                      {String(index + 1).padStart(
                        2,
                        '0'
                      )}
                    </span>

                    <h3>
                      {category}
                    </h3>

                    <div className="tags">

                      {items.map(
                        (skill) => (
                          <span key={skill}>
                            {skill}
                          </span>
                        )
                      )}

                    </div>

                  </div>

                )
              )}

            </div>

          </div>

        </section>


        {/* =====================================================
            CERTIFICATIONS
            ===================================================== */}

        <section
          id="certifications"
          className="wide-section"
        >

          <div className="layout-wrapper">

            <div className="section-title">

              <h2>
                06. Certifications
              </h2>

              <div className="title-line" />

            </div>


            <div className="responsive-grid grid-4">

              {certifications.map(
                (cert, index) => (

                  <div
                    key={cert.title}
                    className="project-card cert-card"
                  >

                    <span className="card-index">
                      {String(index + 1).padStart(
                        2,
                        '0'
                      )}
                    </span>


                    <h3>
                      {cert.title}
                    </h3>


                    <p className="cert-issuer">
                      {cert.issuer} • {cert.date}
                    </p>


                    {/* CERTIFICATE THUMBNAIL */}

                    <button
                      type="button"
                      className="cert-thumbnail"
                      onClick={() =>
                        setSelectedImage({
                          src: cert.image,
                          title: cert.title
                        })
                      }
                      aria-label={`View ${cert.title}`}
                    >

                      <img
                        src={cert.image}
                        alt={`${cert.title} certificate`}
                      />

                      <span className="thumbnail-expand">
                        ↗
                      </span>

                    </button>


                    {/* VERIFY */}

                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-text"
                    >
                      Verify Certificate ↗
                    </a>

                  </div>

                )
              )}

            </div>

          </div>

        </section>


        {/* =====================================================
            EDUCATION
            ===================================================== */}

        <section
          id="education"
          className="wide-section"
        >
          <div className="layout-wrapper">

            <div className="section-title">

              <h2>
                07. Education
              </h2>

              <div className="title-line" />

            </div>


            <div className="education-card glass-card">

              <div className="education-school">

                <img
                  src="/university/ue-logo.png"
                  alt="University of the East logo"
                  className="education-logo"
                />

                <div className="education-school-info">

                  <span className="education-label">
                    BACHELOR'S DEGREE
                  </span>

                  <h3>
                    University of the East — Manila
                  </h3>

                  <p>
                    Bachelor of Science in Information Technology
                  </p>

                </div>

              </div>


              <div className="education-meta">

                <strong>
                  June 2026
                </strong>

                <div className="tags">

                  <span>
                    Dean's List
                  </span>

                  <span>
                    College Scholar
                  </span>

                </div>

              </div>

            </div>

          </div>
        </section>


        {/* =====================================================
            CONTACT
            ===================================================== */}

        <section
          id="contact"
          className="wide-section contact-section"
        >

          <div className="layout-wrapper">

            <div className="section-title">

              <h2>
                08. Let's Connect
              </h2>

              <div className="title-line" />

            </div>


            <div className="contact-grid">

              <div className="contact-item">

                <h4>
                  Email
                </h4>

                <a href="mailto:rowellrcastro@gmail.com">

                  <p>
                    rowellrcastro@gmail.com
                  </p>

                </a>

              </div>


              <div className="contact-item">

                <h4>
                  Socials
                </h4>

                <div className="social-links">

                  <a
                    href="https://www.linkedin.com/in/rowell-castro-5426a5238/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn ↗
                  </a>

                  <a
                    href="https://github.com/Macharmly"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub ↗
                  </a>

                  <a
                    href="https://www.facebook.com/RowellR.Castro"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Facebook ↗
                  </a>

                </div>

              </div>


              <div className="contact-item">

                <h4>
                  Location
                </h4>

                <p>
                  Manila, Philippines
                </p>

              </div>

            </div>

          </div>

        </section>

      </main>


      {/* =====================================================
          FOOTER
          ===================================================== */}

      <footer className="layout-wrapper footer">

        <p>
          © 2026 Rowell R. Castro
        </p>

        <p>
          Built with React + Vite
        </p>

      </footer>

      {/* =====================================================
          IMAGE LIGHTBOX
          ===================================================== */}

      {selectedImage && (
        <div
          className="image-lightbox"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedImage.title} preview`}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image preview"
          >
            ×
          </button>

          <div
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage.src}
              alt={`${selectedImage.title} enlarged screenshot`}
            />

            <p>
              {selectedImage.title}
            </p>
          </div>
        </div>
      )}

    </div>
  )
}

export default App