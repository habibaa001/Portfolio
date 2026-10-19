import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation, useParams } from "react-router";
import {
  FiArrowDownRight, FiArrowLeft, FiArrowRight, FiArrowUpRight, FiCheck,
  FiCode, FiDownload, FiExternalLink, FiGithub, FiMail, FiMenu, FiMessageCircle,
  FiMonitor, FiPrinter, FiSend, FiX, FiZap
} from "react-icons/fi";
import { projects, skills, timeline } from "./data.js";

const A = ({ children, href = "#", className = "", ...props }) => (
  <a href={href} className={className} {...props}>{children}</a>
);

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return <header className="header">
    <nav className="nav wrap">
      <Link to="/" className="brand" aria-label="Go to homepage">H<span>.</span></Link>
      <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <FiX/> : <FiMenu/>}</button>
      <div className={`nav-links ${open ? "nav-open" : ""}`}>
        <NavLink to="/" end>Home</NavLink>
        <a href="/#about" onClick={() => setOpen(false)}>About</a>
        <a href="/#projects" onClick={() => setOpen(false)}>Projects</a>
        <a href="/#skills" onClick={() => setOpen(false)}>Skills</a>
        <NavLink to="/resume">Resume <FiArrowUpRight/></NavLink>
        <a className="nav-cta" href="/#contact" onClick={() => setOpen(false)}>Let's talk <FiArrowUpRight/></a>
      </div>
    </nav>
  </header>;
}

function Footer() {
  const [topVisible, setTopVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setTopVisible(window.scrollY > 350);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <footer className="footer"><div className="wrap footer-inner">
    <Link to="/" className="brand">H<span>.</span></Link>
    <p>Designed with intention. Built with curiosity.</p>
    <span className="copyright">© {new Date().getFullYear()} Habiba</span>
    {topVisible && <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">↑</button>}
  </div></footer>;
}

function CodeCard() {
  return <div className="code-card">
    <div className="code-top"><div className="window-dots"><i/><i/><i/></div><span>developer.js</span><FiCode/></div>
    <div className="code-body">
      <div><span className="ln">01</span><span className="syntax-purple">const</span> developer = {'{'}</div>
      <div className="indent"><span className="ln">02</span><span className="syntax-blue">name</span>: <span className="syntax-green">"Habiba"</span>,</div>
      <div className="indent"><span className="ln">03</span><span className="syntax-blue">role</span>: <span className="syntax-green">"Web Developer"</span>,</div>
      <div className="indent"><span className="ln">04</span><span className="syntax-blue">curious</span>: <span className="syntax-orange">true</span>,</div>
      <div className="indent"><span className="ln">05</span><span className="syntax-blue">currentlyLearning</span>: [</div>
      <div className="indent2"><span className="ln">06</span><span className="syntax-green">"React"</span>, <span className="syntax-green">"TypeScript"</span></div>
      <div className="indent"><span className="ln">07</span>],</div>
      <div><span className="ln">08</span>{'}'};</div>
      <div className="code-comment"><span className="ln">09</span>// always building something new ✦</div>
    </div>
    <div className="code-bottom"><span className="live-dot"/> open to opportunities <span className="code-bottom-right">UTF-8</span></div>
    <span className="float-chip chip-one"><FiZap/> Learn · Build · Repeat</span>
    <span className="float-chip chip-two"><FiCheck/> Always improving</span>
  </div>;
}

function SectionTitle({ eyebrow, title, accent, note }) {
  return <div className="section-title"><div><p className="eyebrow">{eyebrow}</p><h2>{title} <span className="gradient-text">{accent}</span></h2></div>{note && <p className="section-note">{note}</p>}</div>;
}

function ProjectVisual({ project }) {
  if (project.id === "bazar-dor") return <div className="project-art market-art"><div className="mock-browser"><div className="mock-bar"><i/><i/><i/><span>bazar-dor.app</span></div><div className="mock-inner"><small>DAILY MARKET UPDATE</small><h3>বাজার দর</h3><div className="mock-price"><span>চাল</span><b>৳ ৭৮ <em>+৪.২%</em></b></div><div className="mock-price"><span>ডাল</span><b>৳ ১৪০ <em className="negative">−২.৫%</em></b></div><div className="mock-price"><span>তেল</span><b>৳ ১৬৫ <em>+১.১%</em></b></div></div></div></div>;
  if (project.id === "devstack-builder") return <div className="project-art stack-art"><div className="stack-preview"><div className="preview-mark">{"</>"}</div><h3>DevStack Builder</h3><p>Build your ideal tech stack.</p><div className="preview-pills"><span>React</span><span>Node.js</span><span>TypeScript</span></div></div></div>;
  return <div className="project-art poster-art"><div className="poster-preview"><small>DESIGN · BUILD · REPEAT</small><strong>MAKE IT<br/>YOUR OWN.</strong><span>✳</span></div></div>;
}

function ProjectCard({ project, featured = false }) {
  return <article className={`project-card ${featured ? "project-featured" : ""}`}>
    <Link to={`/projects/${project.id}`} className="project-visual-link" aria-label={`View ${project.title} details`}><ProjectVisual project={project}/><span className="visual-open"><FiArrowUpRight/></span></Link>
    <div className="project-copy"><p className="project-type">{project.type}</p><h3><Link to={`/projects/${project.id}`}>{project.title}</Link></h3><p className="project-description">{project.description}</p>
      <div className="tag-list">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
      <div className="project-actions"><Link to={`/projects/${project.id}`} className="text-link">View case study <FiArrowRight/></Link><a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub repository"><FiGithub/></a><a href={project.demo} target="_blank" rel="noreferrer" aria-label="Live demo"><FiExternalLink/></a></div>
    </div>
  </article>;
}

function SkillsSection() {
  const [active, setActive] = useState("All");
  const categories = ["All", "Frontend", "Backend & DB", "Tools"];
  const filtered = active === "All" ? skills : skills.filter(skill => skill.category === active);
  return <section id="skills" className="section skills-section"><div className="wrap">
    <SectionTitle eyebrow="03 / THE TOOLKIT" title="Tools of the" accent="trade." note="A growing toolkit for building thoughtful web experiences."/>
    <div className="filter-tabs" role="tablist" aria-label="Filter skills">{categories.map(cat => <button key={cat} onClick={() => setActive(cat)} className={active === cat ? "filter-active" : ""} role="tab" aria-selected={active === cat}>{cat}</button>)}</div>
    <div className="skills-grid">{filtered.map(skill => <article className="skill-item" key={skill.name}><div className={`skill-mark mark-${skill.mark.toLowerCase().replace(/[^a-z]/g, "") || "symbol"}`}>{skill.mark}</div><div><h3>{skill.name}</h3><p>{skill.level}</p></div><span className="skill-category">{skill.category}</span></article>)}</div>
  </div></section>;
}

function Timeline() {
  return <div className="timeline">{timeline.map((item, i) => <article className="timeline-item" key={item.title}><div className="timeline-marker">{String(i + 1).padStart(2, "0")}</div><div className="timeline-content"><p className="timeline-date">{item.date}</p><h3>{item.title}</h3><p className="timeline-place">{item.place}</p><p>{item.description}</p></div></article>)}</div>;
}

function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:your.email@example.com?subject=${subject}&body=${body}`;
    setStatus("Your email app should open with your message. Replace the demo email with your own address.");
  };
  return <section id="contact" className="contact-section"><div className="wrap contact-layout">
    <div className="contact-copy"><p className="eyebrow">05 / SAY HELLO</p><h2>Have a good idea?<br/><span className="gradient-text">Let's make it real.</span></h2><p className="contact-intro">I'm open to opportunities, collaboration, and conversations about building for the web.</p>
      <a className="contact-method" href="mailto:rashidhabiba944@gmail.com"><span className="contact-icon"><FiMail/></span><span><small>EMAIL ME AT</small><b>rashidhabiba944@gmail.com</b></span><FiArrowUpRight/></a>
      <a className="contact-method" href="https://github.com/habibaa001" target="_blank" rel="noreferrer"><span className="contact-icon"><FiGithub/></span><span><small>FIND ME ON</small><b>GitHub</b></span><FiArrowUpRight/></a>
    </div>
    <form className="contact-form" onSubmit={submit}><div className="form-heading"><FiMessageCircle/><div><h3>Send a message</h3><p>I'll be happy to hear from you.</p></div></div>
      <label>Your name<input required name="name" value={form.name} onChange={update} placeholder="Jane Doe"/></label>
      <label>Email address<input required type="email" name="email" value={form.email} onChange={update} placeholder="jane@example.com"/></label>
      <label>What’s on your mind?<textarea required name="message" value={form.message} onChange={update} rows="4" placeholder="Tell me a little about your idea..."/></label>
      <button className="button button-primary" type="submit">Prepare message <FiSend/></button>{status && <p className="form-status">{status}</p>}
    </form>
  </div></section>;
}

function Home() {
  useEffect(() => {
    if (window.location.hash) setTimeout(() => document.querySelector(window.location.hash)?.scrollIntoView({ behavior: "smooth" }), 100);
  }, []);
  return <>
    <main>
      <section id="home" className="hero wrap"><div className="hero-copy"><p className="eyebrow"><span className="live-dot"/> FRESHER WEB DEVELOPER <span className="eyebrow-divider">/</span> BANGLADESH</p>
        <h1>Turning curiosity<br/>into <span className="gradient-text">digital things.</span></h1>
        <p className="hero-description">Hi, I'm <strong>Habiba</strong> — an aspiring web developer who enjoys crafting clean, accessible, and responsive experiences for the web.</p>
        <div className="stack-pills hero-pills"><span>React</span><span>JavaScript</span><span>Tailwind CSS</span><span>Learning every day ↗</span></div>
        <div className="hero-buttons"><a className="button button-primary" href="#projects">Explore my work <FiArrowDownRight/></a><Link className="button button-outline" to="/resume">View resume <FiArrowUpRight/></Link></div>
        <div className="hero-socials"><a href="https://github.com/habibaa001" target="_blank" rel="noreferrer"><FiGithub/> GitHub</a><span className="social-separator"/><span><span className="live-dot"/> Open to opportunities</span></div>
      </div><div className="hero-visual"><CodeCard/><div className="hero-glow"/></div>
      <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span>↓</span></a></section>

      <section id="about" className="section about-section"><div className="wrap"><SectionTitle eyebrow="01 / A LITTLE INTRO" title="The person behind the" accent="pixels."/>
        <div className="about-grid"><p className="about-statement">I like figuring out how things work — then making them work a little better.</p><div className="about-detail"><p>I'm working toward becoming a software engineer, one project and one problem at a time. I care about the small details: clear layouts, accessible interactions, and code that's easier to understand tomorrow.</p><p>Currently, I'm strengthening my frontend skills with React and TypeScript while learning how to build complete, reliable web applications.</p><a className="text-link" href="#contact">Let's connect <FiArrowUpRight/></a></div></div>
      </div></section>

      <section id="projects" className="section projects-section"><div className="wrap"><SectionTitle eyebrow="02 / SELECTED WORK" title="A few things I've" accent="built." note="Small projects, big lessons. Explore the process behind each one."/>
        <div className="projects-grid">{projects.map((project, i) => <ProjectCard key={project.id} project={project} featured={i === 0}/>)}</div><div className="project-footnote"><span>MORE PROJECTS, MORE LEARNING.</span><span>Made with care <span className="mint">✳</span></span></div>
      </div></section>

      <SkillsSection/>

      <section className="section history-section"><div className="wrap history-layout"><div><SectionTitle eyebrow="04 / THE JOURNEY" title="Learning by" accent="doing."/><p className="history-intro">Every project is a chance to learn something new and get a little better at the craft.</p><div className="history-stats"><div><b>02<span>+</span></b><small>PROJECTS BUILT</small></div><div><b>12<span>+</span></b><small>TOOLS EXPLORED</small></div><div><b>∞</b><small>THINGS TO LEARN</small></div></div></div><Timeline/></div></section>

      <ContactSection/>
    </main>
  </>;
}

function Resume() {
  return (
    <main className="subpage wrap">
      <div className="subpage-heading">
        <div>
          <p className="eyebrow">DOCUMENT / 01</p>
          <h1>
            A simple, <span className="gradient-text">honest resume.</span>
          </h1>
          <p>ATS-friendly layout. Ready to print or save as a PDF.</p>
        </div>

        <button
          className="button button-primary print-button"
          onClick={() => window.print()}
        >
          <FiPrinter /> Print / Save PDF
        </button>
      </div>

      <article className="resume-paper">
        {/* Header */}
        <header className="resume-header">
          <div>
            <h2>Habiba</h2>
            <p>Fresher Web Developer · Bangladesh</p>
          </div>

          <div className="resume-contact">
            <span>rashidhabiba944@gmail.com</span>
            <span>github.com/habibaa001</span>
        </div>
        </header>

        {/* Professional Summary */}
        <section className="resume-block">
          <h3>Professional Summary</h3>
          <p>
            A motivated Computer Science and Engineering student and fresher
            web developer with knowledge of HTML, CSS, JavaScript, and React.
            Interested in building responsive web interfaces, solving
            problems, and continuously improving technical and creative skills.
          </p>
        </section>

        {/* Technical Skills */}
        <section className="resume-block">
          <h3>Technical Skills</h3>
          <p>
            <b>Programming Languages:</b> C, C++, JavaScript (ES6+),Java
          </p>
          <p>
            <b>Frontend Development:</b> HTML5, CSS3, React, TypeScript Basics,
            Tailwind CSS
          </p>
          <p>
            <b>Backend & Data:</b> REST APIs, JSON, Node.js Basics
          </p>
          <p>
            <b>Development Tools:</b> Git, GitHub, VS Code, Vite, Vercel
          </p>
        </section>

        {/* Selected Projects */}
        <section className="resume-block">
          <h3>Selected Projects</h3>

          {projects.map((p) => (
            <div className="resume-project" key={p.id}>
              <div>
                <b>{p.title}</b>
                <span>{p.stack.join(" · ")}</span>
              </div>
              <p>{p.description}</p>
            </div>
          ))}
        </section>

        {/* Academic Qualifications */}
        <section className="resume-block">
          <h3>Academic Qualifications</h3>

          <div className="resume-project">
            <div>
              <b>Secondary School Certificate (SSC)</b>
              <span>
                Dhaka Shiksha Board Laboratory School & College, Dhaka · 2020
              </span>
            </div>
            <p>GPA: 5.00 out of 5.00</p>
          </div>

          <div className="resume-project">
            <div>
              <b>Higher Secondary Certificate (HSC)</b>
              <span>BCIC College, Dhaka · 2022</span>
            </div>
            <p>GPA: 5.00 out of 5.00</p>
          </div>

          <div className="resume-project">
            <div>
              <b>
                Bachelor of Science in Computer Science and Engineering
                (B.Sc. in CSE)
              </b>
              <span>
                Bangladesh University of Business and Technology (BUBT) ·
                Currently Pursuing
              </span>
            </div>
            <p>Current CGPA: 3.57</p>
          </div>
        </section>

        {/* Work Experience */}
        <section className="resume-block">
          <h3>Work Experience</h3>

          <div className="resume-project">
            <div>
              <b>Logo Design Contest Participant</b>
              <span>Freelancer.com</span>
            </div>
            <p>
              Participated in various logo design contests, applying creative
              thinking and visual design skills to develop logo concepts.
            </p>
          </div>
        </section>

        {/* Other Qualifications */}
        <section className="resume-block">
          <h3>Other Qualifications</h3>
          <p>
            <b>Graphic Design Tools:</b> Adobe Illustrator, Adobe Photoshop,
            Canva
          </p>
          <p>
            <b>Productivity Tools:</b> Microsoft Office Suite, Google Workspace
          </p>
        </section>

        {/* Learning & Development */}
        <section className="resume-block">
          <h3>Learning & Development</h3>
          <p>
            Continuously developing skills in responsive web design,
            component-based development, API integration, version control,
            and deployment workflows through hands-on projects.
          </p>
        </section>
      </article>

    </main>
  );
}

function ProjectDetails() {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);
  if (!project) return <main className="wrap not-found"><p className="eyebrow">404 / NOT FOUND</p><h1>Project not found.</h1><Link className="button button-primary" to="/">Back home <FiArrowRight/></Link></main>;
  return <main className="subpage wrap project-detail"><Link to="/#projects" className="back-link"><FiArrowLeft/> Back to all projects</Link><p className="eyebrow">CASE STUDY / {project.number}</p><h1>{project.title}<span className="gradient-text">.</span></h1><p className="detail-lead">{project.longDescription}</p>
    <div className="detail-actions"><a className="button button-primary" href={project.demo} target="_blank" rel="noreferrer">Live demo <FiExternalLink/></a><a className="button button-outline" href={project.github} target="_blank" rel="noreferrer"><FiGithub/> Source code</a></div>
    <div className="detail-art"><ProjectVisual project={project}/></div>
    <div className="detail-grid"><section className="detail-block"><p className="eyebrow">01 / THE CHALLENGE</p><h2>What needed solving?</h2><p>{project.challenge}</p></section><section className="detail-block"><p className="eyebrow">02 / THE APPROACH</p><h2>How I approached it.</h2><p>{project.solution}</p></section></div>
    <section className="detail-block"><p className="eyebrow">03 / BUILT WITH</p><h2>The toolkit.</h2><div className="tag-list detail-tags">{project.stack.map(s => <span key={s}>{s}</span>)}</div></section>
    <section className="detail-block roadmap"><p className="eyebrow">04 / WHAT'S NEXT</p><h2>Room to grow.</h2><ul>{project.roadmap.map(item => <li key={item}><FiArrowUpRight/>{item}</li>)}</ul></section>
  </main>;
}

function ScrollToTop() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const timer = setTimeout(() => document.querySelector(location.hash)?.scrollIntoView({ behavior: "smooth" }), 80);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname, location.hash]);
  return null;
}

export default function App() {
  return <><ScrollToTop/><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/resume" element={<Resume/>}/><Route path="/projects/:id" element={<ProjectDetails/>}/><Route path="*" element={<main className="wrap not-found"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>This page wandered off.</h1><Link to="/" className="button button-primary">Back home <FiArrowRight/></Link></main>}/></Routes><Footer/></>;
}