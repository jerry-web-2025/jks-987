import { Link, NavLink } from "react-router-dom";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { company, navigation } from "../data/site.js";

const companyLogo = `${import.meta.env.BASE_URL}jks-987-logo.png`;

export function BrandLogo({ footer = false }) {
  return (
    <Link className={`brand-logo${footer ? " brand-logo-footer" : ""}`} to="/" aria-label="JKS.987 home">
      <img src={companyLogo} alt="JKS.987" />
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner wrap">
        <BrandLogo />
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav${open ? " is-open" : ""}`} aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} onClick={() => setOpen(false)}>{item.label}</NavLink>
          ))}
          <Link className="nav-cta" to="/contact" onClick={() => setOpen(false)}>
            Start a project <ArrowUpRight size={15} />
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <BrandLogo footer />
            <p>Engineering digital possibilities.<br />Technology solutions built with intent.</p>
            <span className="footer-location"><span className="status-dot" /> Monrovia, Liberia</span>
          </div>
          <div className="footer-links">
            <div><span className="eyebrow">Explore</span>{navigation.slice(1, 5).map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}</div>
            <div><span className="eyebrow">Connect</span>
              <a href={`mailto:${company.email}`}>Email us <ArrowUpRight size={13} /></a>
              <a href={`https://wa.me/${company.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={13} /></a>
              {company.socials.map((social) => <a key={social.name} href={social.url} target="_blank" rel="noreferrer">{social.name} <ArrowUpRight size={13} /></a>)}
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} JKS.₉₈₇. All rights reserved.</span>
          <span>Independent technology solutions company</span>
          <a href="#top" className="back-top">Back to top <ArrowDownRight size={14} /></a>
        </div>
      </div>
    </footer>
  );
}

export function PageIntro({ label, title, lead }) {
  return (
    <section className="page-intro">
      <div className="wrap">
        <span className="eyebrow">{label}</span>
        <h1>{title}</h1>
        {lead && <p className="page-lead">{lead}</p>}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, text, action }) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
      </div>
      {text && <p>{text}</p>}
      {action && <Link className="text-link" to={action.to}>{action.label} <ArrowRight size={16} /></Link>}
    </div>
  );
}

export function CTASection({ title = "Have a challenge worth solving?", text = "Tell us what you’re working on. We’ll help you find a thoughtful way forward." }) {
  return (
    <section className="cta-section">
      <div className="wrap cta-inner">
        <div><span className="eyebrow">Let’s build with purpose</span><h2>{title}</h2><p>{text}</p></div>
        <Link className="button button-light" to="/contact">Start a project <ArrowUpRight size={16} /></Link>
      </div>
    </section>
  );
}
