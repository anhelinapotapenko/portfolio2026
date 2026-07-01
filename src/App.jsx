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

  const floatHover = {
    whileHover: {
      y: [0, -4, 3, -2, 0],
      rotate: [0, -0.4, 0.4, -0.2, 0],
      scale: [1, 1.01, 0.995, 1],
    },
    transition: {
      duration: 1.8,
      repeat: Infinity,
      ease: "easeInOut",
    },
  };

  const timelineItems = [
    {
      number: "01.",
      title: "Responsive Web Design",
      text: "Creating responsive layouts and modern user interfaces focused on accessibility, usability, and clean visual structure across desktop and mobile devices.",
      className: "item-01 right",
      variant: fadeRight,
    },
    {
      number: "02.",
      title: "Front-End Development",
      text: "Building responsive websites and UI layouts using React, HTML, CSS, and modern front-end development practices focused on accessibility, usability, and responsive design.",
      className: "item-02 left",
      variant: fadeLeft,
    },
    {
      number: "03.",
      title: "React & Motion Design",
      text: "Currently developing React portfolio projects and learning motion design with Framer Motion to create modern, interactive, and visually engaging web interfaces.",
      className: "item-03 right",
      variant: fadeRight,
    },
    {
      number: "04.",
      title: "WordPress & CMS Development",
      text: "Worked on a real TAFE library website project using WordPress, focusing on accessibility, content structure, responsive layouts, and improving the overall student user experience.",
      className: "item-04 left",
      variant: fadeLeft,
    },
    {
      number: "05.",
      title: "Team Coordination & Collaboration",
      text: "Contributed as a Team Coordinator by supporting project organisation, communication, collaboration, and workflow management within a student development team.",
      className: "item-05 left",
      variant: fadeLeft,
    },
    {
      number: "06.",
      title: "UX/UI & Accessibility",
      text: "Applying UX/UI principles, accessibility standards, typography, and responsive design practices to create intuitive and user-friendly digital experiences.",
      className: "item-06 right",
      variant: fadeRight,
    },
    {
      number: "07.",
      title: "Continuous Learning",
      text: "Continuously improving skills in React, responsive design, UI animation, WordPress, and front-end technologies through personal projects and hands-on development practice.",
      className: "item-07 left",
      variant: fadeLeft,
    },
    {
      number: "08.",
      title: "Problem Solving & Collaboration",
      text: "Working collaboratively on digital projects while improving technical, organisational, and problem-solving skills through real project experience and continuous learning.",
      className: "item-08 right",
      variant: fadeRight,
    },
  ];

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">Grad 2026</div>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open navigation menu"
        >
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
        <section className="hero" id="home">
          <motion.div
            className="hero-top"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.div className="hero-phone" {...floatHover}>
              Angelina Potapenko
            </motion.div>

            <motion.div className="hero-info" {...floatHover}>
              <span>TAFE student</span>
            </motion.div>

            <motion.div className="hero-info" {...floatHover}>
              <span>WA, Perth</span>
            </motion.div>

            <motion.div className="hero-info" {...floatHover}>
              <span>Junior Developer</span>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-center"
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 0.2 }}
          >
            <motion.div className="hero-year" whileHover={{ scale: 1.08 }}>
              (2026)
            </motion.div>

            <motion.p className="hero-text" whileHover={{ scale: 1.03 }}>
              Junior Front-End Developer • UX/UI Designer
            </motion.p>
          </motion.div>

          <div className="hero-bottom">
            <motion.h1 className="hero-title" {...floatHover}>
              <span>ANGELINA&apos;S</span>
              <span className="portfolio">PORTFOLIO</span>
            </motion.h1>
          </div>
        </section>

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
                  </p>

                  <div className="project-image small-image">
                    <img
                      src="/images/project13.png"
                      alt="Personal portfolio website screenshot"
                      loading="lazy"
                    />
                  </div>

                  <div className="project-image long-image">
                    <img
                      src="/images/project04.png"
                      alt="Portfolio website layout screenshot"
                      loading="lazy"
                    />
                  </div>

                  <div className="project-buttons">
                    <a
                      href="https://github.com/anhelinapotapenko/portfolio2026"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View portfolio code on GitHub"
                    >
                      GitHub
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
                      accessibility, and content structure for a better student
                      experience.
                    </p>

                    <div className="project-image small-image">
                      <img
                        src="/images/project12.png"
                        alt="TAFE Library website screenshot"
                        loading="lazy"
                      />
                    </div>

                    <div className="project-buttons">
                      <a
                        href="https://mytafespace.screencraft.net.au/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="View TAFE Library website live demo"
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
                      Built a responsive dashboard using Next.js 15 and React,
                      with Laravel REST API integration and CRUD functionality.
                    </p>

                    <div className="project-image small-image">
                      <img
                        src="/images/project11.png"
                        alt="Project Management Dashboard screenshot"
                        loading="lazy"
                      />
                    </div>

                    <div className="project-buttons">
                      <a
                        href="https://at3-web-app.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="View Project Management Dashboard live demo"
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
                      <strong>REST API Integration + CRUD</strong>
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

        <section className="about-section" id="about">
          <div className="about-wrapper">
            <div className="about-visual">
              <motion.img
                src="/images/image02.png"
                alt="Angelina Potapenko portrait"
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
                loading="lazy"
              />

              <motion.img
                src="/images/folder2.png"
                alt="Creative portfolio folder illustration"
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
                loading="lazy"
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

            <motion.p className="about-text" {...floatHover}>
              I&apos;m a junior web developer based in Perth, building
              responsive and user-focused websites with React, WordPress, UX/UI
              design, and modern front-end technologies.
            </motion.p>

            <motion.div
              className="about-intro"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <motion.h3
                animate={{ y: [0, -6, 0] }}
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
                d="M210 0 C210 40, 210 85, 214 130 C218 175, 210 210, 238 225 C272 243, 312 238, 325 272 C338 308, 326 358, 298 372 C266 388, 215 380, 170 396 C132 410, 112 438, 108 485 C104 535, 128 573, 170 602 C214 633, 280 635, 322 626 C356 618, 385 629, 398 663 C413 703, 415 748, 390 768 C366 787, 320 792, 292 809 C270 822, 265 849, 291 854 C320 860, 351 844, 372 855 C392 866, 398 897, 403 938 C408 983, 414 1031, 418 1080 C422 1130, 440 1160, 418 1178 C396 1195, 372 1189, 358 1178"
                fill="none"
                stroke="rgba(255,255,255,0.9)"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>

            {timelineItems.map((item) => (
              <motion.div
                key={item.number}
                className={`timeline-item ${item.className}`}
                variants={item.variant}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <span>{item.number}</span>

                <div>
                  <h4>{item.title}</h4>
                  <motion.p {...floatHover}>{item.text}</motion.p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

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

          <p className="footer-copy">
            © 2026 Angelina Potapenko • Built with React, Vite and Framer Motion
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
