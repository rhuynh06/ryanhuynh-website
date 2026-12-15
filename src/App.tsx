import { useEffect, useState } from 'react';
import './App.css';
import { SchoolHistory } from './components/SchoolHistory';

import ContactPanel, { ContactFooter } from './components/ContactPanel';
import { ExperienceCard } from './components/ExperienceCard';
import { LiveTyping } from './components/LiveTyping';
import { ProjectGallery } from './components/ProjectGallery';
import { CertificateCard } from './components/CertificateCard';
import { Tag } from './components/Tag';
import { relatedCoursework } from './data/coursework';
import { experiences } from './data/experiences';
import { certifications } from './data/certifications';
import { languages, frameworks, tools } from "./data/skills";
import { StatsModal } from './components/StatsModal';
import SkillsModal from './components/SkillsModal';

const byIssuer = new Map<string, typeof certifications>();
for (const certificate of [...certifications].sort((a, b) =>
  (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0)
)) {
  const group = byIssuer.get(certificate.issuer) ?? [];
  group.push(certificate);
  byIssuer.set(certificate.issuer, group);
}

function App() {
  const [showStats, setShowStats] = useState(false);

  const introPhrases = [
    "learning PyTorch and Playwright.",
    "building tools for AI agents.",
    "exploring how search engines rank results.",
    "working on housing for interns."
  ];

  const navLinks = [
    { href: "#about", label: "About Me" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#certificates", label: "Certificates" },
  ];

  useEffect(() => {
    if (showStats) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showStats]);

  return (
    <>
    <main className="site-shell" id="top">
      <section className="hero-section" data-aos="fade-up">
        <div className="hero-copy">
          <p className="eyebrow">Computer science · intelligent systems</p>
          <h1>Ryan Huynh</h1>
          <h2>
            I'm <LiveTyping phrases={introPhrases} />
          </h2>
          <p className="hero-summary">I'm a computer science student at UC Irvine and a former software engineering intern at IBM.</p>

          <nav className="hero-nav" aria-label="Primary navigation">
            {navLinks.map(({ href, label }, index) => (
              <a key={href} href={href} className={index === 0 ? "nav-link nav-link-primary" : "nav-link"}>
                {label}
              </a>
            ))}
          </nav>
          <ContactPanel />
        </div>

        <div className="hero-portrait-wrap">
         <button
            onClick={() => setShowStats(true)}
            className="hero-portrait-button"
            aria-label="Show stats"
          >
            <img
              src="/pfp.png"
              alt="Ryan's profile photo"
              className="hero-portrait"
            />
          </button>
          <blockquote className="portrait-note">
            “First make the change easy, then make the easy change.”
            <footer>— Kent Beck</footer>
          </blockquote>
        </div>
      </section>

      {/* Info */}
      <section
        id="about"
        className="content-section about-section"
      >
        <div className="section-heading">
          <p className="eyebrow">01 / the person behind the projects</p>
          <h2>About me</h2>
        </div>
        <div className="about-grid">
          <div className="about-copy">
            <p>
              Hey, I'm Ryan! I study computer science at <strong>UC Irvine</strong> with a specialization in Intelligent Systems. I graduate in June 2027.
              <SchoolHistory />
            </p>
            <p>
              Lately I've been building a search engine that explains its rankings, training agents to find diamonds in Minecraft, and writing a Minesweeper solver. I'm also working on a housing platform for interns.
            </p>
            <p>
              I mostly work with TypeScript, Python, and React. I'm still learning PyTorch and Playwright and sharpening my data analysis skills with pandas.
            </p>
            <p>
              I'm a former triathlete and also competed in water polo, wrestling, and swimming. These days, I recharge with family, time outdoors, and trips to new places.
              If you're building something interesting or just want to talk tech, <a href="#get-in-touch">reach out!</a>
            </p>
          </div>

          <div className="skills-panel">
            <SkillsModal />
            <div className="skill-group">
              <p>Languages</p>
              <div className="tag-list">
                {languages.map((language, i) => (
                  <Tag key={i} {...language} />
                ))}
              </div>
            </div>

            <div className="skill-group">
              <p>Frameworks & libraries</p>
              <div className="tag-list">
                {frameworks.map((framework, i) => (
                  <Tag key={i} {...framework} />
                ))}
              </div>
            </div>

            <div className="skill-group">
              <p>Tools & services</p>
              <div className="tag-list">
                {tools.map((tool, i) => (
                  <Tag key={i} {...tool} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        className="content-section"
      >
        <div className="section-heading">
          <p className="eyebrow">02 / where I have been</p>
          <h2>Experience</h2>
        </div>
        <div className="card-grid experience-grid">
          {experiences.map((experience, index) => (
            <ExperienceCard key={index} {...experience} />
          ))}
        </div>

        <details className="disclosure">
          <summary>Related coursework <span>{relatedCoursework.length}</span></summary>
          <div className="tag-list">
            {relatedCoursework.map(({ title, code, link }) => (
              <Tag key={code} name={title} level="blue" code={code} url={link} />
            ))}
          </div>
        </details>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="content-section"
      >
        <div className="section-heading">
          <p className="eyebrow">03 / selected work</p>
          <h2>Projects</h2>
        </div>
        <ProjectGallery />
      </section>

      {/* Certificates */}
      <section
        id="certificates"
        className="content-section"
      >
        <div className="section-heading">
          <p className="eyebrow">04 / things I have completed</p>
          <h2>Certifications</h2>
        </div>
        {Array.from(byIssuer, ([issuer, items]) => (
          <details className="disclosure" key={issuer}>
            <summary>{issuer} <span>{items.length}</span></summary>
            <div className="card-grid certificate-grid">
              {items.map(cert => <CertificateCard key={cert.title} {...cert} />)}
            </div>
          </details>
        ))}
      </section>

      {showStats && <StatsModal onClose={() => setShowStats(false)} />}
    </main>
    <ContactFooter />
    </>
  );
}

export default App;
