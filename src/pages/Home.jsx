import { ArrowDown, ArrowRight, ArrowUpRight, Cpu, Database, Layers3, ScanLine } from "lucide-react";
import { Link } from "react-router-dom";
import { projects, services } from "../data/site.js";
import { CTASection, SectionHeading } from "../components/Shared.jsx";
import { ProjectCard, ServiceCard } from "../components/Cards.jsx";

function TechnicalVisual() {
  return (
    <div className="hero-visual" aria-label="Abstract technical systems visualization">
      <div className="visual-top"><span><i className="status-dot" /> SYSTEMS / 001</span><span>JKS—987</span></div>
      <div className="visual-grid" />
      <div className="visual-orbit orbit-one"><span /></div>
      <div className="visual-orbit orbit-two"><span /></div>
      <div className="visual-core"><div className="core-inner"><Cpu size={37} strokeWidth={1.1} /></div></div>
      <div className="visual-label label-a"><ScanLine size={14} /> INTELLIGENT SYSTEMS</div>
      <div className="visual-label label-b"><Database size={14} /> CONNECTED DATA</div>
      <div className="visual-label label-c"><Layers3 size={14} /> DIGITAL PRODUCTS</div>
      <span className="visual-index">00<span> / </span>01</span>
      <div className="visual-coordinates">6.3004° N&nbsp; 10.7969° W<br />MONROVIA / LR</div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero-section" id="top">
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="status-dot" /> INDEPENDENT TECHNOLOGY SOLUTIONS</div>
            <h1>Engineering<br /><span>digital</span> possibilities.</h1>
            <p className="hero-lead">We build thoughtful software, intelligent systems, and digital experiences that help ideas move forward.</p>
            <div className="hero-actions">
              <Link className="button button-blue" to="/services">Explore our services <ArrowRight size={16} /></Link>
              <Link className="button button-outline" to="/contact">Start a project <ArrowUpRight size={16} /></Link>
            </div>
            <div className="hero-note"><span className="mono-number">01—06</span><span>Software engineering<br />with purpose.</span></div>
          </div>
          <TechnicalVisual />
        </div>
        <a className="scroll-cue" href="#intro"><span>Scroll to explore</span><ArrowDown size={14} /></a>
      </section>

      <section className="intro-section section-pad" id="intro">
        <div className="wrap intro-grid">
          <span className="eyebrow">A technology partner</span>
          <div><h2>Good technology should make the next step <span>clearer.</span></h2><p>JKS.₉₈₇ is an independent technology solutions company based in Monrovia, Liberia. We partner with people and organizations to turn real needs into reliable digital products and systems.</p><Link className="text-link" to="/about">Get to know us <ArrowRight size={16} /></Link></div>
          <span className="intro-index">JKS<br />/ 987</span>
        </div>
      </section>

      <section className="section-pad services-preview">
        <div className="wrap">
          <SectionHeading eyebrow="What we do" title="Technology, from idea to impact." text="A connected set of capabilities for building, improving, and supporting digital work." action={{ to: "/services", label: "View all services" }} />
          <div className="service-grid">{services.map((service, index) => <ServiceCard key={service.number} service={service} index={index} compact />)}</div>
        </div>
      </section>

      <section className="section-pad projects-preview">
        <div className="wrap">
          <SectionHeading eyebrow="Projects & demos" title="Products, in focus." text="Watch walkthroughs of selected digital products and open each live project to explore further." action={{ to: "/projects", label: "Explore projects" }} />
          <div className="project-grid">{projects.slice(0, 3).map((project) => <ProjectCard key={project.name} project={project} />)}</div>
        </div>
      </section>

      <section className="section-pad why-section">
        <div className="wrap why-grid">
          <div className="why-heading"><span className="eyebrow">Why JKS.₉₈₇</span><h2>Built around the problem, not the hype.</h2><p>We bring a considered engineering mindset to the details that make technology genuinely useful.</p></div>
          <div className="why-points">
            <article><span className="mono-number">01</span><div><h3>Business-minded</h3><p>We start with your goals and constraints, then shape technology around what matters.</p></div></article>
            <article><span className="mono-number">02</span><div><h3>Thoughtfully engineered</h3><p>Clear decisions, dependable foundations, and software made to be understood and improved.</p></div></article>
            <article><span className="mono-number">03</span><div><h3>Collaborative by design</h3><p>Open communication keeps the work aligned, practical, and moving in the right direction.</p></div></article>
          </div>
        </div>
      </section>

      <section className="section-pad home-process">
        <div className="wrap">
          <SectionHeading eyebrow="How we work" title="A clear path from question to solution." action={{ to: "/process", label: "Our process" }} />
          <div className="mini-process">
            {["Discover", "Plan", "Design", "Develop", "Test", "Support"].map((item, index) => <div key={item}><span>{String(index + 1).padStart(2, "0")}</span><b>{item}</b>{index < 5 && <i />}</div>)}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
