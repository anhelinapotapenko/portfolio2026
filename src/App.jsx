import "./App.css";
import { useState } from "react";
import { motion } from "framer-motion";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0 },
  };

  const fadeLeft = {
    hidden: { opacity: 0, x: -50 },
    show: { opacity: 1, x: 0 },
  };

  const fadeRight = {
    hidden: { opacity: 0, x: 50 },
    show: { opacity: 1, x: 0 },
  };
  const bounceUp = {
    hidden: {
      opacity: 0,
      y: 120,
      scale: 0.96,
    },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 12,
        mass: 0.8,
      },
    },
  };
  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">Grad 2026</div>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        <nav className="nav desktop-nav">
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#about">About me</a>
          <a href="#contact">Contact me</a>
        </nav>

        <div className="top-right">
          <span>TAFE student</span>
        </div>
      </header>

      <div className={menuOpen ? "mobile-menu open" : "mobile-menu"}>
        <a href="#home" onClick={() => setMenuOpen(false)}>
          Home
        </a>
        <a href="#projects" onClick={() => setMenuOpen(false)}>
          Projects
        </a>
        <a href="#about" onClick={() => setMenuOpen(false)}>
          About me
        </a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>
          Contact me
        </a>
      </div>

      <main className="main-content">
        {/* HERO SECTION */}
        <section className="hero" id="home">
          <motion.div
            className="hero-top"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.div
              className="hero-phone"
              whileHover={{
                y: [0, -6, 4, -3, 0],
                rotate: [0, -2, 2, -1, 0],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              Angelina Potapenko
            </motion.div>

            <motion.div
              className="hero-info"
              whileHover={{
                y: [0, -5, 3, -2, 0],
                rotate: [0, 1.5, -1.5, 1, 0],
              }}
              transition={{
                duration: 1.7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <span>TAFE student</span>
              <span>Web Developer</span>
            </motion.div>

            <motion.div
              className="hero-info"
              whileHover={{
                y: [0, -4, 3, -2, 0],
                rotate: [0, -1.5, 1.5, -1, 0],
              }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <span>WA, Perth</span>
            </motion.div>

            <div className="hero-plus"></div>
          </motion.div>

          <motion.div
            className="hero-center"
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 0.2 }}
          >
            <motion.div
              className="hero-year"
              whileHover={{
                scale: [1, 1.08, 0.96, 1.04, 1],
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              (2026)
            </motion.div>

            <motion.p
              className="hero-text"
              whileHover={{
                scale: [1, 1.03, 0.98, 1.02, 1],
              }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              Junior Front-End Developer • WordPress Developer • UX/UI Designer
            </motion.p>
          </motion.div>

          <div className="hero-bottom">
            <motion.h1
              className="hero-title"
              whileHover={{
                y: [0, -10, 6, -4, 0],
                rotate: [0, -1, 1, -0.5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <span>ANGELINA&apos;S</span>
              <span className="portfolio">PORTFOLIO</span>
            </motion.h1>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="projects-section" id="projects">
          <div className="projects-container">
            <motion.h2
              className="main-title"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              PROJECT SECTION
            </motion.h2>

            <motion.p
              className="subtitle"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              A selection of projects focused on clean design, usability, and
              modern web development. Each project reflects my approach to
              building responsive, user-focused digital experiences.
            </motion.p>

            <div className="projects-grid">
              <motion.div
                className="project-card large-card"
                variants={fadeLeft}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
                whileHover={{ scale: 1.02 }}
              >
                <span className="card-label">PROJECTS</span>

                <div className="card-content">
                  <h3>Personal Portfolio Website</h3>
                  <p>
                    A responsive portfolio website using React, Vite, and Framer
                    Motion, with a focus on modern UI design and smooth
                    animations. The project showcases my front-end development
                    skills through interactive layouts, reusable React
                    components, responsive design, and engaging motion effects.
                    It has been designed to provide an accessible and
                    user-friendly experience across desktop, tablet, and mobile
                    devices. The project also demonstrates best practices for
                    clean code structure, performance optimization and
                    deployment using modern hosting services with support for
                    custom domains.
                  </p>
                  {/* Project Screenshot */}
                  <div className="project-image small-image">
                    <img src="/images/project13.png" alt="Portfolio Website" />
                  </div>
                  <div className="project-image long-image">
                    <img
                      src="/images/project04.png"
                      alt="TAFE Library Website"
                    />
                  </div>
                  <div className="project-buttons">
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      Live Demo
                    </a>
                  </div>
                </div>

                <div className="card-footer card-footer-large">
                  <div>
                    <span>TECHNOLOGIES</span>
                    <strong>React / Vite / CSS / Framer Motion</strong>
                  </div>
                  <div>
                    <span>FOCUS</span>
                    <strong>Responsive Design + UI/UX + Animations</strong>
                  </div>
                  <div>
                    <span>FEATURES</span>
                    <strong>Interactive Layouts + Modern UX</strong>
                  </div>
                </div>
              </motion.div>

              <div className="right-column">
                <motion.div
                  className="project-card small-card"
                  variants={fadeRight}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="card-content">
                    <h3>TAFE Library Website</h3>
                    <p>
                      WordPress project focused on improving navigation,
                      accessibility, and content structure. The website was
                      designed to support students with clear information
                      architecture and a user-friendly experience.
                    </p>
                    {/* Project Screenshot */}
                    <div className="project-image small-image">
                      <img
                        src="/images/project12.png"
                        alt="TAFE Library Website"
                      />
                    </div>
                    <br />
                    <div className="project-buttons">
                      <a
                        href="https://mytafespace.screencraft.net.au/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo
                      </a>
                    </div>
                  </div>

                  <div className="card-footer card-footer-large">
                    <div>
                      <span>LANGUAGE</span>
                      <strong>WordPress / HTML / CSS / JS</strong>
                    </div>
                    <div>
                      <span>FOCUS</span>
                      <strong>Accessibility + UX/UI + Navigation</strong>
                    </div>
                    <div>
                      <span>FEATURES</span>
                      <strong>Responsive Layout + Student Experience</strong>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  className="project-card small-card"
                  variants={fadeRight}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="card-content">
                    <h3>Project Management Dashboard</h3>
                    <p>
                      Built a responsive Project Management Dashboard using
                      Next.js 15 and React. Integrated a Laravel REST API with
                      full CRUD functionality for projects, tasks, milestones,
                      comments, and checklist items. Focused on reusable
                      components, dynamic routing, responsive design, and
                      user-friendly forms.
                    </p>
                    {/* Project Screenshot */}
                    <div className="project-image small-image">
                      <img
                        src="/images/project11.png"
                        alt="TAFE Library Website"
                      />
                    </div>
                    <div className="project-buttons">
                      <a
                        href="https://at3-web-app.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo
                      </a>
                    </div>
                  </div>

                  <div className="card-footer card-footer-large">
                    <div>
                      <span>LANGUAGE</span>
                      <strong>
                        Next.js 15 / React / JavaScript / Bulma CSS
                      </strong>
                    </div>
                    <div>
                      <span>FOCUS</span>
                      <strong>
                        REST API Integration + CRUD + Dynamic Routing
                      </strong>
                    </div>
                    <div>
                      <span>FEATURES</span>
                      <strong>Responsive UI</strong>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT ME */}
        <section className="about-section" id="about">
          <div className="about-wrapper">
            <div className="about-visual">
              <motion.img
                src="/images/image02.png"
                alt="Portrait"
                className="about-img main-img"
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                animate={{ y: [0, -10, 0] }}
                transition={{
                  opacity: { duration: 0.8 },
                  x: { duration: 0.8 },
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                }}
                viewport={{ once: true }}
              />

              <motion.img
                src="/images/folder2.png"
                alt="Work setup"
                className="about-img top-img"
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                animate={{ y: [0, 12, 0] }}
                transition={{
                  opacity: { duration: 0.8 },
                  x: { duration: 0.8 },
                  y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                }}
                viewport={{ once: true }}
              />

              <motion.h2
                className="about-title"
                initial={{ opacity: 0, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
              >
                ABOUT ME
              </motion.h2>
            </div>

            <motion.p
              className="about-text"
              whileHover={{
                y: [0, -4, 3, -2, 0],
                rotate: [0, -0.4, 0.4, -0.2, 0],
                scale: [1, 1.01, 0.995, 1],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              I&apos;m a junior web developer based in Perth, currently studying
              at TAFE and building projects that combine front-end development,
              WordPress, back-end basics, and UX/UI design. I work with HTML,
              CSS, JavaScript, PHP, Python, MySQL, Bootstrap, Tailwind CSS,
              Figma, and Adobe design tools.
            </motion.p>

            <motion.div
              className="about-intro"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              whileHover={{
                y: [0, -4, 2, -2, 0],
                scale: [1, 1.02, 1],
              }}
            >
              <motion.h3
                animate={{
                  y: [0, -6, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                Creating clean, responsive, and user-focused digital experiences
              </motion.h3>
            </motion.div>
          </div>
        </section>

        {/* TIMELINE SECTION */}
        <section className="timeline-section">
          <div className="timeline-container">
            <motion.svg
              className="timeline-line"
              viewBox="0 0 420 1250"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1.2 }}
              viewport={{ once: true }}
            >
              <path
                d="M210 0
                C210 40, 210 85, 214 130
                C218 175, 210 210, 238 225
                C272 243, 312 238, 325 272
                C338 308, 326 358, 298 372
                C266 388, 215 380, 170 396
                C132 410, 112 438, 108 485
                C104 535, 128 573, 170 602
                C214 633, 280 635, 322 626
                C356 618, 385 629, 398 663
                C413 703, 415 748, 390 768
                C366 787, 320 792, 292 809
                C270 822, 265 849, 291 854
                C320 860, 351 844, 372 855
                C392 866, 398 897, 403 938
                C408 983, 414 1031, 418 1080
                C422 1130, 440 1160, 418 1178
                C396 1195, 372 1189, 358 1178"
                fill="none"
                stroke="rgba(255,255,255,0.9)"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>

            {/* 01 */}
            <motion.div
              className="timeline-item item-01 right"
              variants={fadeRight}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span>01.</span>

              <div>
                <h4>Responsive Web Design</h4>

                <motion.p
                  whileHover={{
                    y: [0, -4, 3, -2, 0],
                    rotate: [0, -0.4, 0.4, -0.2, 0],
                    scale: [1, 1.01, 0.995, 1],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  Creating responsive layouts and modern user interfaces focused
                  on accessibility, usability, and clean visual structure across
                  desktop and mobile devices.
                </motion.p>
              </div>
            </motion.div>

            {/* 02 */}
            <motion.div
              className="timeline-item item-02 left"
              variants={fadeLeft}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span>02.</span>

              <div>
                <h4>Front-End Development</h4>

                <motion.p
                  whileHover={{
                    y: [0, -4, 3, -2, 0],
                    rotate: [0, -0.4, 0.4, -0.2, 0],
                    scale: [1, 1.01, 0.995, 1],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  Building responsive websites and UI layouts using React, HTML,
                  CSS, and modern front-end development practices focused on
                  accessibility, usability, and responsive design.
                </motion.p>
              </div>
            </motion.div>

            {/* 03 */}
            <motion.div
              className="timeline-item item-03 right"
              variants={fadeRight}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span>03.</span>

              <div>
                <h4>React & Motion Design</h4>

                <motion.p
                  whileHover={{
                    y: [0, -4, 3, -2, 0],
                    rotate: [0, -0.4, 0.4, -0.2, 0],
                    scale: [1, 1.01, 0.995, 1],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  Currently developing React portfolio projects and learning
                  motion design with Framer Motion to create modern,
                  interactive, and visually engaging web interfaces.
                </motion.p>
              </div>
            </motion.div>

            {/* 04 */}
            <motion.div
              className="timeline-item item-04 left"
              variants={fadeLeft}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span>04.</span>

              <div>
                <h4>WordPress & CMS Development</h4>

                <motion.p
                  whileHover={{
                    y: [0, -4, 3, -2, 0],
                    rotate: [0, -0.4, 0.4, -0.2, 0],
                    scale: [1, 1.01, 0.995, 1],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  Worked on a real TAFE library website project using WordPress,
                  focusing on accessibility, content structure, responsive
                  layouts, and improving the overall student user experience.
                </motion.p>
              </div>
            </motion.div>

            {/* 05 */}
            <motion.div
              className="timeline-item item-05 left"
              variants={fadeLeft}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span>05.</span>

              <div>
                <h4>Team Coordination & Collaboration</h4>

                <motion.p
                  whileHover={{
                    y: [0, -4, 3, -2, 0],
                    rotate: [0, -0.4, 0.4, -0.2, 0],
                    scale: [1, 1.01, 0.995, 1],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  Contributed as a Team Coordinator by supporting project
                  organisation, communication, collaboration, and workflow
                  management within a student development team.
                </motion.p>
              </div>
            </motion.div>

            {/* 06 */}
            <motion.div
              className="timeline-item item-06 right"
              variants={fadeRight}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span>06.</span>

              <div>
                <h4>UX/UI & Accessibility</h4>

                <motion.p
                  whileHover={{
                    y: [0, -4, 3, -2, 0],
                    rotate: [0, -0.4, 0.4, -0.2, 0],
                    scale: [1, 1.01, 0.995, 1],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  Applying UX/UI principles, accessibility standards,
                  typography, and responsive design practices to create
                  intuitive and user-friendly digital experiences.
                </motion.p>
              </div>
            </motion.div>

            {/* 07 */}
            <motion.div
              className="timeline-item item-07 left"
              variants={fadeLeft}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span>07.</span>

              <div>
                <h4>Continuous Learning</h4>

                <motion.p
                  whileHover={{
                    y: [0, -4, 3, -2, 0],
                    rotate: [0, -0.4, 0.4, -0.2, 0],
                    scale: [1, 1.01, 0.995, 1],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  Continuously improving skills in React, responsive design, UI
                  animation, WordPress, and front-end technologies through
                  personal projects and hands-on development practice.
                </motion.p>
              </div>
            </motion.div>
            <br />
            {/* 08 */}
            <motion.div
              className="timeline-item item-08 right"
              variants={fadeRight}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span>08.</span>
              <div>
                <h4>Problem Solving & Collaboration</h4>

                <motion.p
                  whileHover={{
                    y: [0, -4, 3, -2, 0],
                    rotate: [0, -0.4, 0.4, -0.2, 0],
                    scale: [1, 1.01, 0.995, 1],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  Working collaboratively on digital projects while improving
                  technical, organisational, and problem-solving skills through
                  real project experience and continuous learning.
                </motion.p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section" id="contact">
          <motion.h3
            className="contact-bottom-title"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            GET IN TOUCH WITH ME
          </motion.h3>

          <motion.div
            className="contact-card"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <div className="contact-left">
              <h2>
                Ready to grow <br />
                as a junior web developer
              </h2>

              <p>
                Seeking a Junior Front-End Developer, WordPress Developer, Web
                Developer, or Website Coordinator role. I&apos;m motivated to
                grow, contribute to real projects, and build clean, accessible,
                user-focused digital experiences.
              </p>
            </div>

            <div className="contact-right">
              <motion.a
                href="mailto:potapenkoanhelina@gmail.com"
                className="contact-pill"
                whileHover={{ scale: 1.04, x: 8 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="contact-label">Email</span>
                <span className="contact-value">
                  potapenkoanhelina@gmail.com
                </span>
              </motion.a>

              <motion.a
                href="https://www.linkedin.com/in/anhelinapotapenko"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-pill"
                whileHover={{ scale: 1.04, x: 8 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="contact-label">LinkedIn</span>
                <span className="contact-value">
                  linkedin.com/in/anhelinapotapenko
                </span>
              </motion.a>

              <motion.a
                href="https://github.com/anhelinapotapenko"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-pill"
                whileHover={{ scale: 1.04, x: 8 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="contact-label">GitHub</span>
                <span className="contact-value">
                  github.com/anhelinapotapenko
                </span>
              </motion.a>
            </div>
          </motion.div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer footer-reveal">
        <div className="footer-content">
          <p className="footer-name">
            Angelina Potapenko — Junior Web Developer
          </p>

          <nav className="footer-nav">
            <a href="#home">Home</a>
            <a href="#projects">Projects</a>
            <a href="#about">About me</a>
            <a href="#contact">Contact me</a>
          </nav>

          <p className="footer-contact">
            <a href="mailto:potapenkoanhelina@gmail.com">
              potapenkoanhelina@gmail.com
            </a>
          </p>

          <p className="footer-acknowledgement">
            I acknowledge Aboriginal and Torres Strait Islander Peoples as the
            Traditional Custodians of this land, especially the Whadjuk Noongar
            people, and pay my respects to Elders past and present.
          </p>

          <p className="footer-copy">© 2026 Angelina Potapenko</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
