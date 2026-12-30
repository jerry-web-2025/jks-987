import { useEffect, useState } from "react";
import { ArrowUpRight, Mail, MapPin, Phone, Send } from "lucide-react";
import { useLocation } from "react-router-dom";
import { company, services } from "../data/site.js";
import { PageIntro } from "../components/Shared.jsx";

const initialForm = { name: "", email: "", organization: "", service: "", budget: "", timeline: "", description: "" };

function createInquiryMailto(form) {
  const subject = `Project inquiry: ${form.service}`;
  const body = [
    "Hello JKS.₉₈₇ team,",
    "",
    "I would like to discuss a project.",
    "",
    `Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
    `Organization: ${form.organization.trim() || "Not provided"}`,
    `Service: ${form.service || "Not provided"}`,
    `Budget range: ${form.budget || "Not provided"}`,
    `Expected project timeline: ${form.timeline || "Not provided"}`,
    "",
    "Project description:",
    form.description.trim() || "Not provided",
    "",
    "Thank you.",
  ].join("\r\n");
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function Contact() {
  const { search } = useLocation();
  const requestedService = new URLSearchParams(search).get("service");
  const [form, setForm] = useState(() => ({
    ...initialForm,
    service: services.some((service) => service.title === requestedService) ? requestedService : "",
  }));
  const [feedback, setFeedback] = useState("");
  const [errors, setErrors] = useState({});
  const [draftUrl, setDraftUrl] = useState("");

  useEffect(() => {
    if (services.some((service) => service.title === requestedService)) {
      setForm((current) => ({ ...current, service: requestedService }));
    }
  }, [requestedService]);

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setFeedback("");
    setDraftUrl("");
  }

  function submit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = "Enter a valid email address.";
    if (!form.service) nextErrors.service = "Choose a service to help us route your inquiry.";
    if (form.description.trim().length < 20) nextErrors.description = "Please share at least 20 characters about the project.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setFeedback("Please review the highlighted fields.");
      return;
    }

    const mailtoUrl = createInquiryMailto(form);
    setDraftUrl(mailtoUrl);
    setFeedback("Your browser was asked to open your email app. If no draft appears, configure a default email app and use the link below to retry. Nothing is sent until you send the draft.");
    window.location.href = mailtoUrl;
  }

  function openEmailDraft() {
    window.location.href = createInquiryMailto(form);
  }

  return (
    <>
      <PageIntro label="Contact" title={<>Let’s talk about<br /><span>what you’re building.</span></>} lead="Have a project, a technical question, or an idea you’re exploring? Get in touch—we’ll take it from there." />
      <section className="contact-section section-pad">
        <div className="wrap contact-layout">
          <aside className="contact-aside">
            <span className="eyebrow">Reach the team</span><h2>Start with a conversation.</h2><p>Share a little about what you need. We’ll respond through the contact channel that works best for you.</p>
            <div className="contact-methods">
              <a href={`mailto:${company.email}`}><span className="contact-icon"><Mail size={18} /></span><span><small>Email</small><b>{company.email}</b></span><ArrowUpRight size={15} /></a>
              <a href={`tel:${company.phone}`}><span className="contact-icon"><Phone size={18} /></span><span><small>Telephone</small><b>{company.phone}</b></span><ArrowUpRight size={15} /></a>
              <a href={`https://wa.me/${company.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer"><span className="contact-icon whatsapp-icon">W</span><span><small>WhatsApp</small><b>{company.whatsapp}</b></span><ArrowUpRight size={15} /></a>
              <div className="contact-location"><MapPin size={17} /><span><small>Location</small><b>{company.location}</b></span></div>
            </div>
            <div className="contact-socials"><span className="eyebrow">Follow</span>{company.socials.map((social) => <a key={social.name} href={social.url} target="_blank" rel="noreferrer">{social.name} <ArrowUpRight size={13} /></a>)}</div>
          </aside>
          <div className="contact-form-wrap">
            <div className="form-heading"><span className="eyebrow">Project inquiry</span><p>Fields marked <span aria-hidden="true">*</span> are required.</p></div>
            <form onSubmit={submit} noValidate>
              <div className="form-row">
                <label>Name <span>*</span><input name="name" autoComplete="name" required value={form.name} onChange={update} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />{errors.name && <small className="field-error" id="name-error">{errors.name}</small>}</label>
                <label>Email <span>*</span><input name="email" type="email" autoComplete="email" required value={form.email} onChange={update} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />{errors.email && <small className="field-error" id="email-error">{errors.email}</small>}</label>
              </div>
              <label>Organization <small className="optional">(optional)</small><input name="organization" autoComplete="organization" value={form.organization} onChange={update} /></label>
              <div className="form-row">
                <label>Service <span>*</span><select name="service" required value={form.service} onChange={update} aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? "service-error" : undefined}><option value="">Select a service</option>{services.map((service) => <option key={service.number} value={service.title}>{service.title}</option>)}</select>{errors.service && <small className="field-error" id="service-error">{errors.service}</small>}</label>
                <label>Budget range <small className="optional">(optional)</small><select name="budget" value={form.budget} onChange={update}><option value="">Select a range</option><option>Under $1,000</option><option>$1,000 – $5,000</option><option>$5,000 – $15,000</option><option>$15,000+</option><option>Not sure yet</option></select></label>
              </div>
              <label>Expected Project Timeline <small className="optional">(optional)</small><select name="timeline" value={form.timeline} onChange={update}><option value="">Select a timeline</option><option>As soon as possible</option><option>Within 1–2 weeks</option><option>Within 2–4 weeks</option><option>Within 1–2 months</option><option>Within 2–3 months</option><option>More than 3 months</option><option>Flexible / Not sure yet</option></select></label>
              <label>Tell us about your project <span>*</span><textarea name="description" required rows="5" placeholder="What are you looking to build, improve, or explore?" value={form.description} onChange={update} aria-invalid={Boolean(errors.description)} aria-describedby={errors.description ? "description-error" : undefined} />{errors.description && <small className="field-error" id="description-error">{errors.description}</small>}</label>
              <div className="form-submit-row"><button className="button button-blue" type="submit">Prepare email inquiry <Send size={15} /></button><button className="button email-draft-button" type="button" onClick={openEmailDraft}>Opens a draft in your email app.</button></div>
              <p className={`form-feedback${Object.keys(errors).length ? " has-error" : ""}`} role="status" aria-live="polite">{feedback}{draftUrl && <> <a href={draftUrl}>Try opening the email draft again</a></>}</p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
