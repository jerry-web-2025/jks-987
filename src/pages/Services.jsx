import { Link } from "react-router-dom";
import { services } from "../data/site.js";
import { CTASection, PageIntro } from "../components/Shared.jsx";
import { ServiceCard } from "../components/Cards.jsx";

export default function Services() {
  return (
    <>
      <PageIntro label="Our services" title={<>Capabilities for<br /><span>what’s next.</span></>} lead="From the first technical question to the finished product and beyond, we help build and support technology that serves a purpose." />
      <section className="services-page section-pad">
        <div className="wrap">
          <div className="services-page-note"><span className="eyebrow">Five connected disciplines</span><p>Choose a focused service or bring us a broader challenge. We’ll help identify the right starting point.</p></div>
          <div className="services-detail-grid">{services.map((service, index) => <ServiceCard key={service.number} service={service} index={index} />)}</div>
        </div>
      </section>
      <section className="service-engagement"><div className="wrap service-engagement-inner"><span className="eyebrow">Not sure where to start?</span><p>Tell us what you want to improve or create. We can help clarify the scope and identify a practical next step.</p><Link className="button button-blue" to="/contact">Talk through your idea <span aria-hidden="true">↗</span></Link></div></section>
      <CTASection title="Let’s find the right solution." />
    </>
  );
}
