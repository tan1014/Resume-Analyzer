import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Check,
  FileText,
  Sparkles,
  Target,
  Menu,
  X,
  Search,
  Download,
  Stamp,
} from "lucide-react";

import "./styles.css";

const features = [
  {
    tag: "DOC-01",
    icon: Target,
    title: "ATS Score",
    description:
      "See how closely your resume matches the requirements of a specific job posting.",
  },
  {
    tag: "DOC-02",
    icon: Search,
    title: "Missing Keywords",
    description:
      "Find the skills and terms the posting expects that your resume doesn't say yet.",
  },
  {
    tag: "DOC-03",
    icon: Sparkles,
    title: "AI Line Edits",
    description:
      "Get sentence-level suggestions that tighten your wording without losing your voice.",
  },
  {
    tag: "DOC-04",
    icon: Download,
    title: "Clean Export",
    description:
      "Generate the improved version as a properly formatted PDF or DOCX, ready to send.",
  },
];

const steps = [
  {
    mark: "IN",
    icon: FileText,
    title: "Submit",
    description:
      "Drop in your resume and paste the job description you're aiming for.",
  },
  {
    mark: "SCAN",
    icon: Search,
    title: "Review",
    description:
      "We mark up the resume the way an ATS parser and a recruiter both would.",
  },
  {
    mark: "OUT",
    icon: Stamp,
    title: "Revise",
    description:
      "Apply the fixes, close the keyword gaps, and export a version worth sending.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [score, setScore] = useState(54);
  const [marked, setMarked] = useState(false);
  const [eggFound, setEggFound] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setScore(87);
      setMarked(true);
    }, 900);

    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setMenuOpen(false);
  };

  const handleEasterEgg = () => {
    setEggFound(true);
    setTimeout(() => setEggFound(false), 2500);
  };

  return (
    <div className={`app ${eggFound ? "egg-active" : ""}`}>
      {/* NAVBAR */}

      <header className="navbar">
        <div className="navbar-inner">
          <button className="logo" onClick={() => scrollToSection("home")}>
            <span className="logo-mark">ATS</span>
            <span className="logo-word">
              Resume<strong>Analyzer</strong>
            </span>
          </button>

          <nav className={`nav-menu ${menuOpen ? "show" : ""}`}>
            <button onClick={() => scrollToSection("features")}>
              Features
            </button>
            <button onClick={() => scrollToSection("how-it-works")}>
              Process
            </button>
            <button onClick={() => scrollToSection("about")}>About</button>
            <button className="nav-button" onClick={() => scrollToSection("cta")}>
              Analyze resume
              <ArrowRight size={14} />
            </button>
          </nav>

          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        {/* HERO */}

        <section className="hero" id="home">
          <div className="hero-backdrop" aria-hidden="true">
            <svg viewBox="0 0 1400 800" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="waveA" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#ff2f7e" stopOpacity="0" />
                  <stop offset="50%" stopColor="#ff2f7e" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#ff2f7e" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="waveB" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#ff2f7e" stopOpacity="0" />
                  <stop offset="50%" stopColor="#ffb44d" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#ff2f7e" stopOpacity="0" />
                </linearGradient>
              </defs>

              <path
                className="wave wave-1"
                d="M-100,560 C250,460 420,640 700,540 C980,440 1150,600 1500,480"
                fill="none"
                stroke="url(#waveA)"
                strokeWidth="2"
              />
              <path
                className="wave wave-2"
                d="M-100,620 C280,540 460,700 760,600 C1040,510 1180,660 1500,560"
                fill="none"
                stroke="url(#waveB)"
                strokeWidth="1.4"
              />
              <path
                className="wave wave-3"
                d="M-100,500 C220,380 500,560 780,460 C1060,360 1220,520 1500,400"
                fill="none"
                stroke="url(#waveA)"
                strokeWidth="1"
              />

              <g className="wave-dots">
                {Array.from({ length: 46 }).map((_, i) => (
                  <circle
                    key={i}
                    cx={(i * 137) % 1400}
                    cy={480 + ((i * 53) % 220) - (i % 5) * 6}
                    r={i % 7 === 0 ? 2.2 : 1.1}
                  />
                ))}
              </g>
            </svg>
          </div>

          <div className="hero-content">
            <div className="hero-left">
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                Line-by-line resume review
              </div>

              <h1>
                Know your score
                <span> before the parser does.</span>
              </h1>

              <p className="hero-description">
                Paste a job description next to your resume and see exactly
                where they agree, where they don't, and what a keyword
                filter would flag before a person ever opens the file.
              </p>

              <div className="hero-buttons">
                <button
                  className="primary-button"
                  onClick={() => scrollToSection("preview")}
                >
                  Analyze my resume
                  <ArrowRight size={17} />
                </button>

                <button
                  className="secondary-button"
                  onClick={() => scrollToSection("how-it-works")}
                >
                  See the process
                </button>
              </div>
            </div>

            {/* MARKED-UP RESUME */}

            <div className="doc-wrap">
              <div className={`doc ${marked ? "is-marked" : ""}`}>
                <div className="doc-scanline" />

                <div className="doc-head">
                  <div>
                    <strong>Priya Nair</strong>
                    <span>Frontend Engineer</span>
                  </div>
                  <span className="doc-tag">resume.pdf</span>
                </div>

                <div className="doc-line long" />
                <div className="doc-line medium" />

                <p className="doc-para">
                  Built and shipped UI features using{" "}
                  <mark className="hit">React</mark> and{" "}
                  <mark className="hit">TypeScript</mark>, working closely
                  with design to ship on schedule.
                </p>

                <p className="doc-para">
                  Owned component architecture and{" "}
                  <span className="miss">unit testing</span> across two
                  product teams, with no{" "}
                  <span className="miss">CI/CD</span> ownership noted.
                </p>

                <div className="doc-line short" />
                <div className="doc-line medium" />

                <div className="stamp">
                  <div className="stamp-ring">
                    <strong>{score}</strong>
                    <span>/ 100</span>
                  </div>
                  <em>match</em>
                </div>
              </div>

              <div className="doc-legend">
                <span>
                  <i className="dot hit" /> matched keyword
                </span>
                <span>
                  <i className="dot miss" /> missing keyword
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* QUICK INFO */}

        <section className="quick-info">
          <div className="quick-item">
            <span>01</span>
            <strong>Analyze</strong>
          </div>
          <div className="quick-item">
            <span>02</span>
            <strong>Understand</strong>
          </div>
          <div className="quick-item">
            <span>03</span>
            <strong>Improve</strong>
          </div>
          <div className="quick-item">
            <span>04</span>
            <strong>Apply</strong>
          </div>
        </section>

        {/* FEATURES */}

        <section className="section" id="features">
          <div className="section-heading">
            <span className="section-label">What it checks</span>
            <h2>
              Everything a filter
              <span> looks at first.</span>
            </h2>
            <p>
              Most resumes are read by software before they're read by a
              person. These are the four things that decide whether yours
              makes it through.
            </p>
          </div>

          <div className="feature-grid">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <article
                  className="feature-card"
                  key={feature.title}
                  style={{ "--tilt": i % 2 === 0 ? "-0.6deg" : "0.6deg" }}
                >
                  <div className="feature-punch" />
                  <span className="feature-tag">{feature.tag}</span>
                  <div className="feature-icon">
                    <Icon size={19} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* HOW IT WORKS */}

        <section className="section how-section" id="how-it-works">
          <div className="section-heading centered">
            <span className="section-label">The process</span>
            <h2>
              Three steps.
              <span> No guesswork.</span>
            </h2>
            <p>
              From upload to a resume you'd actually send — here's what
              happens in between.
            </p>
          </div>

          <div className="steps">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div className="step" key={step.title}>
                  <div className="step-stamp">
                    <Icon size={18} />
                    <span>{step.mark}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  {i < steps.length - 1 && <div className="step-perf" />}
                </div>
              );
            })}
          </div>
        </section>

        {/* ABOUT */}

        <section className="about-section" id="about">
          <div className="about-texture" />

          <div className="about-content">
            <span className="section-label">The short version</span>
            <h2>
              Built to read resumes
              <span> the way software does.</span>
            </h2>

            <p className="about-main-text">
              ATS Resume Analyzer compares your resume against a real job
              description, not a generic template.
            </p>

            <p className="about-text">
              It scores the match, flags missing keywords, and suggests
              edits — the same signals a keyword filter checks before a
              recruiter ever sees the file.
            </p>

            <div className="about-points">
              <div>
                <div className="about-icon">
                  <Check size={15} />
                </div>
                <div>
                  <strong>Job-specific scoring</strong>
                  <span>Measured against the role you're applying to.</span>
                </div>
              </div>

              <div>
                <div className="about-icon">
                  <Check size={15} />
                </div>
                <div>
                  <strong>Keyword gaps</strong>
                  <span>The exact terms your resume is missing.</span>
                </div>
              </div>

              <div>
                <div className="about-icon">
                  <Check size={15} />
                </div>
                <div>
                  <strong>Rewrites, not just flags</strong>
                  <span>Concrete line edits, not a bare checklist.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PREVIEW / REPORT */}

        <section className="section preview-section" id="preview">
          <div className="preview-text">
            <span className="section-label">The report</span>
            <h2>
              One page.
              <span> Nothing buried.</span>
            </h2>
            <p>
              Your score, your gaps, and the next edit worth making —
              in the order you'd actually act on them.
            </p>

            <div className="check-items">
              <div>
                <Check size={15} />
                Matched against a real job posting
              </div>
              <div>
                <Check size={15} />
                Missing keywords, ranked by importance
              </div>
              <div>
                <Check size={15} />
                Edits you can apply in one pass
              </div>
            </div>
          </div>

          <div className="report">
            <div className="report-staple" />

            <div className="report-head">
              <div>
                <span>Report for</span>
                <strong>Frontend Engineer role</strong>
              </div>
              <span className="report-status">reviewed</span>
            </div>

            <div className="report-body">
              <div className="report-score">
                <span>Overall match</span>
                <strong>87</strong>
                <em>strong match</em>
              </div>

              <div className="report-metrics">
                <div className="metric">
                  <div>
                    <span>Keyword match</span>
                    <strong>86%</strong>
                  </div>
                  <div className="bar">
                    <i style={{ width: "86%" }} />
                  </div>
                </div>

                <div className="metric">
                  <div>
                    <span>Skills coverage</span>
                    <strong>78%</strong>
                  </div>
                  <div className="bar">
                    <i style={{ width: "78%" }} />
                  </div>
                </div>

                <div className="metric">
                  <div>
                    <span>Format &amp; parsing</span>
                    <strong>94%</strong>
                  </div>
                  <div className="bar">
                    <i style={{ width: "94%" }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="report-footer">
              <div>
                <span>Next edit</span>
                <strong>Add TypeScript, Testing, CI/CD</strong>
              </div>
              <button onClick={() => scrollToSection("cta")}>
                Fix this
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </section>

        {/* CTA */}

        <section className="cta-section" id="cta">
          <div className="cta-content">
            <div className="cta-stamp">
              <Stamp size={22} />
              <span>Ready for review</span>
            </div>

            <h2>
              Make your next application
              <span> intentional, not hopeful.</span>
            </h2>

            <p>
              Upload the resume. Paste the posting. See exactly what to
              fix before you hit send.
            </p>

            <button
              className="primary-button white-button"
              onClick={() =>
                alert("Connect this button to your real ATS analyzer flow.")
              }
            >
              Analyze my resume
              <ArrowRight size={18} />
            </button>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="footer">
        <button className="logo" onClick={() => scrollToSection("home")}>
          <span className="logo-mark">ATS</span>
          <span className="logo-word">
            Resume<strong>Analyzer</strong>
          </span>
        </button>

        <p>ATS Resume Analyzer · a product concept.</p>

        <button
          className="secret-button"
          onClick={handleEasterEgg}
          aria-label="Secret"
        >
          <Stamp size={14} />
        </button>
      </footer>

      {eggFound && (
        <div className="egg-message">
          <Stamp size={14} />
          Approved. You found it.
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
