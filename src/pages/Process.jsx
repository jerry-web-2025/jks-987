import { Compass, DraftingCompass, FlaskConical, Layers3, Rocket, Search, Wrench } from "lucide-react";
import { CTASection, PageIntro } from "../components/Shared.jsx";

const steps = [
  { title: "Discovery", icon: Search, phase: "Listen & understand", description: "We learn about the people, goals, constraints, and current systems behind the challenge. Together, we define what a useful outcome looks like.", output: "Shared understanding" },
  { title: "Planning", icon: Compass, phase: "Set a direction", description: "We shape the scope, priorities, and technical approach. Risks, dependencies, and decisions are made visible before they become surprises.", output: "Practical roadmap" },
  { title: "Design", icon: DraftingCompass, phase: "Make it tangible", description: "We map user journeys and shape the interface and system structure, validating the important decisions early and often.", output: "Validated direction" },
  { title: "Development", icon: Layers3, phase: "Build with intent", description: "The solution is implemented in focused increments, with readable code, clear communication, and regular opportunities to review progress.", output: "Working software" },
  { title: "Testing", icon: FlaskConical, phase: "Check the details", description: "We verify functionality, edge cases, accessibility, and performance so the experience is dependable across expected use.", output: "Release confidence" },
  { title: "Deployment & Support", icon: Rocket, phase: "Launch & improve", description: "We prepare the release, support deployment, and help maintain the solution as needs and technology continue to change.", output: "A supported launch" },
];

export default function Process() {
  return (
    <>
      <PageIntro label="Our process" title={<>From first question<br />to <span>lasting value.</span></>} lead="A collaborative, transparent way of working—structured enough to give clarity, flexible enough to meet the real work." />
      <section className="process-page section-pad">
        <div className="wrap">
          <div className="process-intro-line"><span className="eyebrow">The JKS.₉₈₇ approach</span><span className="process-flow-label"><i className="status-dot" /> SIX PHASES / ONE SHARED DIRECTION</span></div>
          <div className="process-timeline">
            {steps.map(({ title, icon: Icon, phase, description, output }, index) => (
              <article className="timeline-step" key={title}>
                <div className="timeline-axis"><span>{String(index + 1).padStart(2, "0")}</span><i /></div>
                <div className="timeline-card"><div className="timeline-head"><div><span className="eyebrow">{phase}</span><h2>{title}</h2></div><Icon size={25} strokeWidth={1.5} /></div><p>{description}</p><div className="step-output"><Wrench size={14} /><span>Outcome</span><b>{output}</b></div></div>
              </article>
            ))}
          </div>
          <div className="process-end"><span className="status-dot" /> CONTINUOUS LEARNING & IMPROVEMENT</div>
        </div>
      </section>
      <section className="process-principles section-pad"><div className="wrap"><span className="eyebrow">Throughout the process</span><div className="principle-row"><span>01 / Clear communication</span><span>02 / Shared decisions</span><span>03 / Quality at every stage</span></div></div></section>
      <CTASection title="A good process starts with a conversation." />
    </>
  );
}
