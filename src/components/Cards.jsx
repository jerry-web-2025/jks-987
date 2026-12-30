import { ArrowUpRight, Braces, Boxes, BrainCircuit, ChevronDown, Compass, Globe2, Workflow } from "lucide-react";
import { Link } from "react-router-dom";

const iconMap = {
  web: Globe2,
  ai: BrainCircuit,
  software: Braces,
  automation: Workflow,
  consulting: Compass,
};

export function ServiceCard({ service, index = 0, compact = false }) {
  const Icon = iconMap[service.icon] || Boxes;
  return (
    <article className={`service-card${compact ? " service-card-compact" : ""}`}>
      <div className="card-topline"><span className="mono-number">{service.number || String(index + 1).padStart(2, "0")}</span><Icon size={20} strokeWidth={1.6} /></div>
      <h3>{service.title}</h3>
      <p>{compact ? service.summary : service.detail}</p>
      {!compact && (
        <>
          <details className="service-expander" open={service.title === "Web Development"}>
            <summary>Explore sub-services <ChevronDown size={16} /></summary>
            <ul className="service-subservices">
              {service.subServices.map((subService) => (
                <li key={subService.title}>
                  <strong>{subService.title}</strong>
                  <p>{subService.description}</p>
                </li>
              ))}
            </ul>
          </details>
          <Link className="button button-blue service-inquiry" to={`/contact?service=${encodeURIComponent(service.title)}`}>
            Inquire about this service <ArrowUpRight size={15} />
          </Link>
        </>
      )}
      {compact && <Link className="card-link" to="/services">Explore service <ArrowUpRight size={15} /></Link>}
    </article>
  );
}

export function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <a className="project-identity" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name}`}>
        <span className="project-logo-shell">
          {project.logo
            ? <img className="project-logo" src={project.logo} alt={`${project.name} logo`} />
            : <span className="project-wordmark">BuildByJKS</span>}
        </span>
        <span className="project-identity-copy"><span className="project-category">{project.category}</span><strong>{project.name}</strong></span>
        <ArrowUpRight className="project-external-icon" size={17} />
      </a>
      <video className="project-video" controls preload="metadata" playsInline aria-label={`${project.name} demonstration video`}>
        <source src={project.video} type="video/mp4" />
        Your browser does not support HTML video.
      </video>
      <div className="project-video-label"><span>PROJECT DEMONSTRATION</span><span>MP4 · 16:9</span></div>
      <p className="project-description">{project.description}</p>
      <a className="button project-view-button" href={project.url} target="_blank" rel="noopener noreferrer">View Project <ArrowUpRight size={15} /></a>
    </article>
  );
}

export function ProcessVisual({ steps }) {
  return (
    <div className="process-flow">
      {steps.map((step, index) => (
        <article className="process-step" key={step.title}>
          <div className="process-step-head"><span className="mono-number">{String(index + 1).padStart(2, "0")}</span>{index < steps.length - 1 && <span className="process-connector" />}</div>
          <h3>{step.title}</h3>
          <p>{step.description}</p>
        </article>
      ))}
    </div>
  );
}
