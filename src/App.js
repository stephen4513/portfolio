import React from 'react';
import SignalDiagram from './SignalDiagram';
import {
  CanExample,
  EccExample,
  FlashExample,
  MatrixExample,
  RecipeExample,
  WearableExample,
} from './ProjectExamples';
import './App.css';

const email = 'stephen.monahan4513@gmail.com';
const github = 'https://github.com/stephen4513';
const linkedin = 'https://www.linkedin.com/in/stephen-monahan-90580b264/';

const projects = [
  {
    name: 'SPI flash test bench',
    tools: 'STM32 / C / Python',
    exampleLabel: 'Run a flash test',
    Example: FlashExample,
    description:
      'I built a bench that automates erase, program, and readback on SPI NOR flash. An STM32 handles the flash operations, and a Python runner sweeps clock settings and logs timing and mismatches.',
    detail:
      'I added seeded test patterns and checks for page boundaries, then injected communication faults to test timeout recovery and failure reporting.',
  },
  {
    name: 'ECC-protected SRAM controller',
    tools: 'Verilog / Python',
    exampleLabel: 'Flip memory bits',
    Example: EccExample,
    description:
      'I implemented a 32-bit SRAM controller that corrects single-bit errors and reports double-bit errors. I wrote a separate Python reference model and used it to check the RTL across fault, reset, and address-boundary cases.',
  },
  {
    name: 'Distributed vehicle control',
    tools: 'STM32 / FreeRTOS / CAN',
    exampleLabel: 'Drop a CAN heartbeat',
    Example: CanExample,
    description:
      'I built a control system across four STM32 nodes that share state, position, and battery data over CAN. The nodes use heartbeats to detect failures and elect a new leader.',
  },
  {
    name: 'Wearable sensor capstone',
    tools: 'Sensor firmware / UART',
    exampleLabel: 'Compare pulse readings',
    Example: WearableExample,
    description:
      'On a five-person capstone team, I wrote heart-rate acquisition firmware and integrated it with a live dashboard over UART. I debugged inconsistent readings and checked the results against a Garmin wearable.',
  },
  {
    name: 'Multithreaded matrix multiplication',
    tools: 'C / Linux / pthreads',
    exampleLabel: 'Split rows across threads',
    Example: MatrixExample,
    description:
      'I split matrix multiplication across four POSIX threads and measured a 3.2–3.4× speedup over the serial version across three matrix sizes. The implementation passed all 22 tests.',
  },
  {
    name: 'Foodies',
    tools: 'Next.js / Firebase / Stripe',
    exampleLabel: 'Try a sample checkout',
    Example: RecipeExample,
    description:
      'I built a storefront for a culinary creator to sell digital recipes. Stripe Checkout handles payment, and a webhook unlocks the purchased recipe.',
  },
];

function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title">Selected work</h2>
        <a className="text-link" href={github}>Find me on GitHub</a>
      </div>
      <div className="project-list">
        {projects.map(({ name, tools, description, detail, exampleLabel, Example }) => (
          <article className="project" key={name}>
            <div className="project-heading">
              <h3>{name}</h3>
              <p className="mono project-tools">{tools}</p>
            </div>
            <div className="project-copy">
              <p>{description}</p>
              {detail && <p>{detail}</p>}
              <details className="project-example">
                <summary>{exampleLabel}</summary>
                <div className="example-panel">
                  <Example />
                </div>
              </details>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="section-heading">
        <h2 id="experience-title">Experience</h2>
      </div>
      <article className="experience">
        <p className="mono experience-dates">Oct 2023 – May 2026</p>
        <div className="experience-copy">
          <h3>Rutgers CAIT Rail Safety Group</h3>
          <p className="experience-role">Researcher, then Supervisor</p>
          <ul>
            <li>Deployed a solar-powered monitoring system for Amtrak with a Raspberry Pi, LTE modem, and IP camera. I automated GPS logging and diagnosed power failures in the field.</li>
            <li>Used computer vision to count platform crowds for NJ Transit and led the MTA’s Blue Light video study, adapting the analysis for low light and obstructed views.</li>
            <li>Supervised six undergraduate researchers and coordinated data annotation and validation.</li>
          </ul>
        </div>
      </article>
      <article className="experience">
        <p className="mono experience-dates">Jul 2023 – Sep 2023</p>
        <div className="experience-copy">
          <h3>Headstarter.ai</h3>
          <p className="experience-role">Software Engineer Fellow</p>
          <p>Built five applications using Python and JavaScript, with retrieval-augmented generation and vector search.</p>
        </div>
      </article>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="section-heading">
        <h2 id="about-title">Education &amp; tools</h2>
      </div>
      <div className="about-grid">
        <div className="education">
          <div>
            <h3>Cornell University</h3>
            <p>M.Eng. in Electrical and Computer Engineering</p>
            <p className="mono education-meta">Expected May 2027 · Merit Scholarship</p>
          </div>
          <div>
            <h3>Rutgers University–New Brunswick</h3>
            <p>B.S. in Electrical and Computer Engineering</p>
            <p className="mono education-meta">May 2026 · Summa Cum Laude</p>
          </div>
        </div>
        <dl id="skills" className="skills">
          <div>
            <dt>Languages</dt>
            <dd>C, C++, Python, Verilog, MATLAB, JavaScript</dd>
          </div>
          <div>
            <dt>Embedded</dt>
            <dd>STM32, ESP32, FreeRTOS, CAN, SPI, UART, I²C</dd>
          </div>
          <div>
            <dt>Systems</dt>
            <dd>Linux, Raspberry Pi, POSIX threads, Git, CPU profiling</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <div className="container header-inner">
          <a className="wordmark" href="#top" aria-label="Stephen Monahan, back to top">
            <span className="monogram" aria-hidden="true">SM</span>
            <span className="wordmark-name">Stephen Monahan</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#projects">Work</a>
            <a href="#experience">Experience</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="main" className="container" tabIndex={-1}>
        <section id="introduction" className="intro" aria-labelledby="intro-title">
          <div>
            <p className="mono intro-focus">Embedded systems &amp; hardware validation</p>
            <h1 id="intro-title">Stephen <br />Monahan<span aria-hidden="true">.</span></h1>
            <p className="intro-copy">
              I’m a Cornell ECE master’s student. I write firmware, build test tools, and debug systems on the bench and in the field.
            </p>
            <div className="intro-links">
              <a className="primary-link" href="#projects">See my work</a>
              <a className="text-link" href="#contact">Get in touch</a>
            </div>
          </div>
          <SignalDiagram />
        </section>

        <Projects />
        <Experience />
        <About />
      </main>

      <footer id="contact" className="site-footer">
        <div className="container footer-inner">
          <div>
            <h2>Get in touch</h2>
            <a className="text-link email" href={`mailto:${email}`}>{email}</a>
          </div>
          <div className="social-links">
            <a className="text-link" href={linkedin}>LinkedIn</a>
            <a className="text-link" href={github}>GitHub</a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
