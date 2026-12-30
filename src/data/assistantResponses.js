import { company, projects, services } from "./site.js";

const serviceAliases = {
  "Website Maintenance and Updates": ["website maintenance", "website updates", "website upkeep"],
};

const serviceIndex = services
  .flatMap((service) => [
    { service, subService: null, terms: [service.title] },
    ...service.subServices.map((subService) => ({
      service,
      subService,
      terms: [subService.title, ...(serviceAliases[subService.title] ?? [])],
    })),
  ]);

function normalize(value) {
  return value
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function matchesAny(message, terms) {
  return terms.some((term) => message.includes(normalize(term)));
}

function projectLink(project) {
  return `[${project.name}](${project.url})`;
}

function serviceDetails(service, subService) {
  const heading = subService ? subService.title : service.title;
  const description = subService ? subService.description : service.summary;
  const subServiceList = !subService && service.subServices.length
    ? `\n\n${service.subServices.map((item) => `• ${item.title}: ${item.description}`).join("\n")}`
    : "";
  return `${heading}: ${description}${subServiceList}\n\n[Explore all services](/services) or [ask about this service](/contact?service=${encodeURIComponent(service.title)}).`;
}

export function getLocalAssistantReply(question) {
  const message = normalize(question);
  if (!message) return "Ask me about JKS.₉₈₇’s services, projects, process, or contact options.";

  if (matchesAny(message, ["price", "pricing", "cost", "budget", "how much", "fee", "quote", "estimate", "timeline", "how long", "delivery date"])) {
    return `JKS.₉₈₇ hasn’t published standard pricing or delivery timelines. Share your scope and priorities using the [project inquiry form](/contact), and the team can discuss your needs. The form prepares an email draft for you to review and send.`;
  }

  if (matchesAny(message, ["ui ux", "ux ui", "product design", "interface design"])) {
    return `UI/UX and digital product design aren’t listed as standalone service categories on the site. You can describe what you need on the [Contact page](/contact) and ask the team whether it’s a fit.`;
  }

  if (matchesAny(message, ["start a project", "start project", "project inquiry", "submit an inquiry", "request a project", "work with you", "work with jks", "hire jks"])) {
    return `To start a project conversation, use the [project inquiry form](/contact). It asks for your name, email, service, and a short project description. The form prepares an email draft for you to review and send; it does not submit automatically.`;
  }

  const matchedService = serviceIndex.find(({ terms }) => matchesAny(message, terms));
  if (matchedService) {
    return serviceDetails(matchedService.service, matchedService.subService);
  }

  if (matchesAny(message, ["service", "services", "what do you do", "what can you build", "capabilities"])) {
    const serviceList = services.map((service) => `• ${service.title} — ${service.summary}`).join("\n");
    return `JKS.₉₈₇ currently offers five service categories:\n\n${serviceList}\n\n[See all services and sub-services](/services).`;
  }

  const matchedProject = projects.find((project) => {
    const terms = [project.name];
    if (project.name === "Es2LINK") terms.push("estulink", "es2 link");
    if (project.name === "Keah Dating App") terms.push("keah dating", "dating app");
    if (project.name === "BuildByJKS Portfolio Website") terms.push("buildbyjks", "personal portfolio");
    return matchesAny(message, terms);
  });
  if (matchedProject) {
    return `${matchedProject.description}\n\nVisit ${projectLink(matchedProject)}.`;
  }

  if (matchesAny(message, ["project", "portfolio", "work", "product", "demo"])) {
    const projectList = projects.map((project) => `• ${projectLink(project)} — ${project.description}`).join("\n");
    return `Here are the projects and demonstrations on the site:\n\n${projectList}\n\n[Open the projects page](/projects).`;
  }

  if (matchesAny(message, ["process", "phases", "workflow", "how do you work", "how does a project work"])) {
    return `The JKS.₉₈₇ process has six phases: Discovery, Planning, Design, Development, Testing, and Deployment & Support. It emphasizes collaboration, clear communication, shared decisions, and quality.\n\n[Explore the process](/process).`;
  }

  if (matchesAny(message, ["contact", "email", "phone", "telephone", "whatsapp", "call", "reach", "location", "where are you", "where are you based", "located", "address"])) {
    return `You can reach JKS.₉₈₇ in ${company.location}:\n\n• [Email ${company.email}](mailto:${company.email})\n• [Call ${company.phone}](tel:${company.phone})\n• [Message on WhatsApp](https://wa.me/${company.whatsapp.replace(/\D/g, "")})\n\nOr use the [Contact page](/contact).`;
  }

  if (matchesAny(message, ["about", "founder", "jerry", "mission", "vision", "values", "who are you", "company"])) {
    return `${company.name} is an independent technology solutions company based in ${company.location}. Its founder is ${company.founder}, and its tagline is “${company.tagline}” The company’s mission is to make meaningful ideas work in the real world, guided by purpose, reliability, curiosity, and clarity.\n\n[Learn about JKS.₉₈₇](/about).`;
  }

  if (matchesAny(message, ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"])) {
    return `Hello! I’m 987, the JKS.₉₈₇ website assistant. I can help with [services](/services), [projects](/projects), the [development process](/process), or [contacting the team](/contact).`;
  }

  return `I can help with verified information about JKS.₉₈₇, its services, projects, process, and contact options. Try asking about one of those, or reach the team through the [Contact page](/contact).`;
}
