import keahAiLogo from "../../Keah ai logo.png";
import estulinkLogo from "../../Es2LINK_reversed.png";
import ventureLedgerLogo from "../../venturelegder logo.webp";
import keahDatingLogo from "../../keah dating app logo.png";
import keahAiVideo from "../../Keah AI avertise.mp4";
import estulinkVideo from "../../Es2Link Avertise.mp4";
import ventureLedgerVideo from "../../VS avertise.mp4";
import keahDatingVideo from "../../Keah Dating app avertise.mp4";
import buildByJksVideo from "../../buildbyjks website.mp4";

export const company = {
  name: "JKS.₉₈₇",
  tagline: "Engineering Digital Possibilities.",
  founder: "Jerry Keah Senapo",
  location: "Monrovia, Liberia",
  phone: "+231773155259",
  whatsapp: "+231887567785",
  email: "support@buildbyjks.com",
  socials: [
    { name: "X", url: "https://x.com/jerryksenapoii" },
    { name: "LinkedIn", url: "https://linkedin.com/in/jerry-keah-senapo-333550364" },
  ],
};

export const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Process", to: "/process" },
  { label: "Contact", to: "/contact" },
];

export const services = [
  {
    number: "01",
    title: "Web Development",
    icon: "web",
    summary: "Websites, applications, and digital platforms built around the people who use them.",
    detail: "We design and build fast, accessible web experiences—from a clear company website to a more involved platform with accounts, workflows, and connected data.",
    subServices: [
      { title: "Business Website Development", description: "Present your services, business details, and contact paths in a clear, easy-to-navigate website." },
      { title: "Corporate Website Development", description: "Organize company information across a structured site that supports customers, partners, and stakeholders." },
      { title: "Portfolio Website Development", description: "Showcase selected work, capabilities, and professional information in a focused digital portfolio." },
      { title: "Web Application Development", description: "Build interactive browser-based software with purposeful workflows, user accounts, and connected data." },
      { title: "E-commerce Website Development", description: "Create an online storefront with product discovery, a considered checkout, and order workflows." },
      { title: "Landing Page Development", description: "Focus a campaign or offer on one clear message and a direct next step for visitors." },
      { title: "Custom Website Development", description: "Develop a tailored website experience when standard layouts or tools do not fit the requirements." },
      { title: "Website Redesign and Modernization", description: "Improve an existing website’s structure, usability, and technical foundations while retaining what works." },
      { title: "Website Maintenance and Updates", description: "Keep a website current with ongoing updates, fixes, and content changes." },
    ],
    examples: ["Company and product websites", "Customer portals and dashboards", "E-commerce and booking experiences"],
  },
  {
    number: "02",
    title: "AI & Intelligent Solutions",
    icon: "ai",
    summary: "Practical AI capabilities that fit your product, your data, and your users.",
    detail: "From evaluating a promising use case to integrating models into an existing workflow, we focus on useful, responsible AI—not novelty for its own sake.",
    subServices: [
      { title: "AI Assistants and Conversational Interfaces", description: "Add natural-language support that helps people find information or complete defined tasks." },
      { title: "Document and Knowledge Workflows", description: "Organize, search, and summarize business information with AI-assisted document workflows." },
      { title: "Model Integration and Intelligent Features", description: "Connect suitable AI models to an existing product and shape their role around a real use case." },
    ],
    examples: ["AI assistants and conversational interfaces", "Document and knowledge workflows", "Model integration and intelligent features"],
  },
  {
    number: "03",
    title: "Software Engineering",
    icon: "software",
    summary: "Purpose-built software and digital products, engineered for dependable use.",
    detail: "We turn product requirements into maintainable software, making considered decisions about architecture, implementation, and the details that support long-term use.",
    subServices: [
      { title: "Custom Business Applications", description: "Deliver software shaped around the specific processes and information needs of an organization." },
      { title: "Mobile and Desktop Products", description: "Build application experiences for the devices and platforms your users rely on." },
      { title: "MVPs, Prototypes, and Product Enhancements", description: "Test a product direction, establish its core capabilities, or improve an existing release." },
    ],
    examples: ["Custom business applications", "Mobile and desktop product development", "MVPs, prototypes, and product enhancements"],
  },
  {
    number: "04",
    title: "Business Technology & Automation",
    icon: "automation",
    summary: "Connected systems and automated workflows that reduce manual friction.",
    detail: "We map how work moves through your organization and identify where integrations, automation, or a more coherent system can make it simpler.",
    subServices: [
      { title: "Workflow and Process Automation", description: "Reduce repetitive handoffs by connecting routine steps into clear, dependable workflows." },
      { title: "API and Third-party Integrations", description: "Connect services and data through APIs so systems can exchange information consistently." },
      { title: "Internal Tools and Business Systems", description: "Create practical tools that help teams manage information and everyday operations." },
    ],
    examples: ["Workflow and process automation", "API and third-party integrations", "Internal tools and business systems"],
  },
  {
    number: "05",
    title: "Technology Consulting",
    icon: "consulting",
    summary: "Clear technical guidance for the decisions behind a digital initiative.",
    detail: "Get an experienced technical perspective before, during, or after a build—from choosing an approach to improving and supporting what is already in place.",
    subServices: [
      { title: "Technical Discovery and Digital Strategy", description: "Clarify the opportunity, constraints, and realistic technical options before committing to a build." },
      { title: "Architecture and Technology Advisory", description: "Evaluate system structure and technology choices against product needs and operating context." },
      { title: "Maintenance, Reviews, and Ongoing Support", description: "Get help reviewing, improving, and maintaining an existing digital solution." },
    ],
    examples: ["Technical discovery and digital strategy", "Architecture and technology advisory", "Maintenance, reviews, and ongoing support"],
  },
];

export const projects = [
  {
    name: "Keah AI",
    category: "AI & Intelligent Solutions",
    description: "An AI product walkthrough, including the Keah sign-in experience shown in the supplied demo.",
    logo: keahAiLogo,
    video: keahAiVideo,
    url: "https://keah.base44.app",
  },
  {
    name: "Es2LINK",
    category: "Web Development",
    description: "A link and QR code tool for creating customized, scannable codes and managing saved designs.",
    logo: estulinkLogo,
    video: estulinkVideo,
    url: "https://es2link.base44.app",
  },
  {
    name: "VentureLedger",
    category: "Software Engineering",
    description: "A bookkeeping product for managing multiple ventures, with individual records and consolidated performance views.",
    logo: ventureLedgerLogo,
    video: ventureLedgerVideo,
    url: "https://ventureledger.base44.app",
  },
  {
    name: "Keah Dating App",
    category: "Digital Products",
    description: "A dating product presentation, shown in its supplied Keah walkthrough.",
    logo: keahDatingLogo,
    video: keahDatingVideo,
    url: "https://my-keah.base44.app/",
  },
  {
    name: "BuildByJKS Portfolio Website",
    category: "Web Development",
    description: "Jerry Keah Senapo’s personal portfolio, showcasing interests in technology and entrepreneurship.",
    video: buildByJksVideo,
    url: "https://buildbyjks.com",
  },
];
