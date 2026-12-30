import { ArrowUpRight, Compass, Eye, Lightbulb, ShieldCheck, Target } from "lucide-react";
import { company } from "../data/site.js";
import { CTASection, PageIntro } from "../components/Shared.jsx";

const values = [
  { icon: Target, title: "Purpose", text: "Build toward a real need, with a clear reason behind every technical choice." },
  { icon: ShieldCheck, title: "Reliability", text: "Care for the foundations, details, and communication that earn trust over time." },
  { icon: Lightbulb, title: "Curiosity", text: "Stay open to better approaches while keeping solutions grounded and useful." },
  { icon: Compass, title: "Clarity", text: "Make complex work easier to understand, navigate, and act on." },
];

export default function About() {
  return (
    <>
      <PageIntro label="About JKS.₉₈₇" title={<>Technology with<br /><span>direction.</span></>} lead="An independent technology solutions company bringing software engineering, practical innovation, and business understanding together." />
      <section className="section-pad about-intro">
        <div className="wrap about-intro-grid">
          <span className="eyebrow">Who we are</span>
          <div><h2>Independent by identity.<br />Collaborative by nature.</h2><p>JKS.₉₈₇ helps translate ideas and operational challenges into thoughtful digital solutions. Our work spans web development, software engineering, AI, automation, and technology consulting—connected by a focus on usefulness and quality.</p><p>We believe technology is most valuable when it supports people, serves a clear business purpose, and can evolve as needs change.</p></div>
          <div className="about-stamp"><span>JKS.₉₈₇</span><small>ENGINEERING<br />DIGITAL POSSIBILITIES</small></div>
        </div>
      </section>
      <section className="mission-section section-pad">
        <div className="wrap mission-grid">
          <article><Target size={23} /><span className="eyebrow">Our mission</span><h2>Make meaningful ideas work in the real world.</h2><p>We create and guide digital solutions that address practical needs through considered engineering and close collaboration.</p></article>
          <article><Eye size={23} /><span className="eyebrow">Our vision</span><h2>A future where technology opens more possibilities.</h2><p>We envision a world where people and organizations can use reliable, relevant technology to move forward with confidence.</p></article>
        </div>
      </section>
      <section className="section-pad values-section">
        <div className="wrap"><div className="section-heading"><div><span className="eyebrow">What guides us</span><h2>Principles behind the work.</h2></div></div>
          <div className="values-grid">{values.map(({ icon: Icon, title, text }, index) => <article key={title}><span className="mono-number">0{index + 1}</span><Icon size={21} /><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>
      <section className="section-pad approach-section">
        <div className="wrap approach-grid">
          <div><span className="eyebrow">Our approach</span><h2>Understand first.<br /><span>Engineer with intent.</span></h2></div>
          <div><p>Every engagement begins by listening: what needs to change, who it affects, and what success needs to make possible. From there, we define a practical path, work transparently, and test assumptions as the solution takes shape.</p><p>Our technology philosophy is straightforward: use the right tools for the job, make trade-offs visible, and build for the people who will rely on the result.</p></div>
        </div>
      </section>
      <section className="founder-section section-pad">
        <div className="wrap founder-card"><span className="eyebrow">Company leadership</span><div className="founder-mark">JK<span>.</span></div><div><h2>{company.founder}</h2><p className="founder-role">Founder, JKS.₉₈₇</p><p>Jerry Keah Senapo is the founder of JKS.₉₈₇, an independent technology solutions company based in Monrovia, Liberia.</p><a className="text-link" href={`https://linkedin.com/in/jerry-keah-senapo-333550364`} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={15} /></a></div></div>
      </section>
      <CTASection title="Let’s move a good idea forward." />
    </>
  );
}
