import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../data/site.js";
import { CTASection, PageIntro } from "../components/Shared.jsx";
import { ProjectCard } from "../components/Cards.jsx";

export default function Projects() {
  return (
    <>
      <PageIntro label="Projects & product demos" title={<>Ideas, made<br /><span>tangible.</span></>} lead="Explore project demonstrations and visit each live product. The videos and visual identities below are matched to their supplied project links." />
      <section className="section-pad projects-page">
        <div className="wrap">
          <div className="project-disclosure"><span className="project-status"><i /> Five project demonstrations</span><span>Select play to preview, or open a live project in a new tab.</span></div>
          <div className="project-grid project-grid-large">{projects.map((project) => <ProjectCard key={project.name} project={project} />)}</div>
        </div>
      </section>
      <section className="project-note-section"><div className="wrap project-note"><span className="eyebrow">Work with us</span><div><h2>Have a product idea of your own?</h2><p>We’d be glad to hear about it and explore what thoughtful engineering could make possible.</p></div><Link className="text-link" to="/contact">Discuss a project <ArrowUpRight size={15} /></Link></div></section>
      <CTASection />
    </>
  );
}
