import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Footer, Header } from "./components/Shared.jsx";
import AssistantWidget from "./components/AssistantWidget.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import Projects from "./pages/Projects.jsx";
import Process from "./pages/Process.jsx";
import Contact from "./pages/Contact.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    const pageTitles = {
      "/": "JKS.₉₈₇ — Engineering Digital Possibilities",
      "/about": "About — JKS.₉₈₇",
      "/services": "Technology Services — JKS.₉₈₇",
      "/projects": "Projects — JKS.₉₈₇",
      "/process": "Our Process — JKS.₉₈₇",
      "/contact": "Contact — JKS.₉₈₇",
    };
    const pageDescriptions = {
      "/": "JKS.₉₈₇ is an independent technology solutions company engineering digital possibilities through software, AI, automation, and technology consulting.",
      "/about": "Learn about JKS.₉₈₇, an independent technology solutions company based in Monrovia, Liberia.",
      "/services": "Explore web development, AI, software engineering, business technology and automation, and technology consulting from JKS.₉₈₇.",
      "/projects": "Review potential project entries from JKS.₉₈₇. Project scope and delivery status have not been confirmed.",
      "/process": "Discover the six-phase development process JKS.₉₈₇ uses to turn challenges into supported digital solutions.",
      "/contact": "Contact JKS.₉₈₇ in Monrovia, Liberia to discuss software engineering, AI, automation, web development, or technology consulting.",
    };
    document.title = pageTitles[pathname] || pageTitles["/"];
    const description = pageDescriptions[pathname] || pageDescriptions["/"];
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
  }, [pathname]);
  return null;
}

function RevealOnScroll() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      return;
    }

    const elements = document.querySelectorAll(
      "main .page-intro .wrap, main .section-pad > .wrap, main .service-card, main .project-card, main .timeline-step",
    );
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -32px 0px" });

    elements.forEach((element) => {
      element.classList.add("scroll-reveal");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <RevealOnScroll />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/process" element={<Process />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <AssistantWidget />
    </>
  );
}
