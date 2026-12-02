export const projects = [
  {
    title: "Big City Diner Hawaii",
    category: "websites",
    categoryLabel: "Website rebuild",
    outcome: "Rebuilt in Elementor after a PHP 8 upgrade broke the old WPBakery theme, with SEO preservation in scope.",
    role: "WordPress rebuild",
    image: "/assets/images/big-city-diner.svg",
    alt: "Illustrative restaurant website concept, not a client screenshot",
    tags: ["WordPress", "Elementor", "SEO"],
    href: "/work/big-city-diner/",
    featured: true
  },
  {
    title: "Projective Group",
    category: "websites",
    categoryLabel: "Website redesign",
    outcome: "Redesigned the website to support clearer AI-focused positioning.",
    role: "Website redesign",
    image: "/assets/images/projective-group.svg",
    alt: "Illustrative technology company website concept, not a client screenshot",
    tags: ["Technology details not supplied"],
    href: "/work/projective-group/",
    featured: true
  },
  {
    title: "BD Bill Calculator",
    category: "tools",
    categoryLabel: "Independent tool",
    outcome: "A focused online calculator for common bill calculations in Bangladesh.",
    role: "Independent project",
    image: "/assets/images/bd-tools.svg",
    alt: "Illustrative calculator interface",
    tags: ["Technology details not supplied"],
    href: "/work/bd-tools/",
    featured: false
  },
  {
    title: "BD CGPA Calculator",
    category: "tools",
    categoryLabel: "Independent tool",
    outcome: "A practical CGPA calculator designed around familiar grading needs in Bangladesh.",
    role: "Independent project",
    image: "/assets/images/bd-tools.svg",
    alt: "Illustrative student grade calculator interface",
    tags: ["Technology details not supplied"],
    href: "/work/bd-tools/",
    featured: false
  },
  {
    title: "HealthCalcPro",
    category: "tools",
    categoryLabel: "Independent tool",
    outcome: "A collection of health calculators with a straightforward user experience.",
    role: "Independent project",
    image: "/assets/images/bd-tools.svg",
    alt: "Illustrative health calculator interface",
    tags: ["Technology details not supplied"],
    href: "/work/bd-tools/",
    featured: false
  }
];

export const services = [
  {
    number: "01",
    title: "Websites & landing pages",
    type: "Website or landing page",
    problem: "People visit your site but cannot quickly understand what you offer or what to do next.",
    deliverable: "A responsive, clear website with purposeful page structure and a practical handover.",
    timeline: "2 to 4 weeks, depending on scope"
  },
  {
    number: "02",
    title: "WordPress & CMS",
    type: "WordPress or CMS",
    problem: "Updating your website is harder than it should be, or the current setup no longer fits.",
    deliverable: "A maintainable CMS setup, reusable sections, and guidance for your editors.",
    timeline: "1 to 3 weeks, depending on scope"
  },
  {
    number: "03",
    title: "AI features & chatbots",
    type: "AI feature or chatbot",
    problem: "You have a useful AI idea but need help turning it into a focused, usable feature.",
    deliverable: "A scoped AI integration with a tested user experience and clear handover.",
    timeline: "2 to 4 weeks, depending on scope"
  },
  {
    number: "04",
    title: "Workflow automation",
    type: "Workflow automation",
    problem: "Repeated manual handoffs take time and make it easy to miss a step.",
    deliverable: "A mapped workflow connected across your tools, with testing and documentation.",
    timeline: "1 to 3 weeks, depending on scope"
  },
  {
    number: "05",
    title: "Analytics & SEO setup",
    type: "Analytics or SEO",
    problem: "You need a clearer picture of site activity and a sound measurement foundation.",
    deliverable: "A practical GA4, GTM, and Search Console setup with a measurement handover.",
    timeline: "1 to 2 weeks, depending on scope"
  }
];

export const skillGroups = [
  { title: "Web", items: ["HTML", "CSS", "JavaScript", "Responsive design", "Accessibility"] },
  { title: "CMS", items: ["WordPress", "Elementor", "WPBakery", "CMS setup"] },
  { title: "AI & Automation", items: ["AI integrations", "Chatbots", "n8n", "Make", "Zapier"] },
  { title: "Analytics & SEO", items: ["GA4", "Google Tag Manager", "Search Console", "Technical SEO"] },
  { title: "Tools", items: ["Git", "Figma", "Chrome DevTools", "VS Code"] }
];

export const engagementOptions = [
  { title: "Fixed project", description: "A defined scope, agreed deliverables, and a clear handover." },
  { title: "Ongoing support", description: "A continuing arrangement for updates, improvements, and maintenance." },
  { title: "Consultation", description: "A focused session to review a challenge and decide what to do next." }
];

export const faqs = [
  { question: "How do you approach pricing?", answer: "I first understand the goals, scope, and constraints. Then I share a clear project estimate before work begins. Pricing is based on the agreed scope, not an invented package." },
  { question: "How long does a project take?", answer: "It depends on the work, content readiness, and feedback. The service cards show initial planning ranges. I confirm a schedule after we agree on scope." },
  { question: "How do we communicate?", answer: "We agree on a primary channel and check-in rhythm at the start. I share progress and flag decisions that need your input." },
  { question: "Are revisions included?", answer: "The scope and review points are agreed before the project starts. Any additional work is discussed before it is added." },
  { question: "Can you help after launch?", answer: "Yes. We can agree on a handover, a support arrangement, or a separate follow-up scope." }
];

export const testimonials = [];

export const caseStudies = {
  "big-city-diner": {
    title: "Big City Diner Hawaii",
    category: "Website rebuild",
    summary: "A WordPress rebuild after a PHP 8 upgrade broke the old WPBakery theme.",
    context: "The existing Big City Diner Hawaii website used a WPBakery theme. A PHP 8 upgrade broke the old theme.",
    problem: "The site needed to be rebuilt after the upgrade, while preserving SEO.",
    role: "Website rebuild in Elementor.",
    approach: [
      "Rebuilt the website in Elementor.",
      "Kept SEO preservation in scope during the rebuild."
    ],
    stack: ["WordPress", "WPBakery (previous theme)", "Elementor", "SEO"],
    screenshots: [],
    screenshotNote: "The rebuild facts are available, but finished-site screenshots were not supplied.",
    result: "The website was rebuilt in Elementor after the PHP 8 upgrade broke its previous WPBakery theme. SEO preservation was part of the rebuild. Verified traffic or performance figures were not provided.",
    lesson: "Project-specific lessons were not supplied.",
    image: "/assets/images/big-city-diner.svg",
    imageAlt: "Illustrative restaurant website concept, not a screenshot of the delivered client website."
  },
  "projective-group": {
    title: "Projective Group",
    category: "Website redesign",
    summary: "A website redesign and AI-focused repositioning.",
    context: "Projective Group needed a website redesign to support an AI-focused position.",
    problem: "The website needed to make its AI focus clearer.",
    role: "Website redesign and AI-focused repositioning.",
    approach: [
      "Redesigned the website.",
      "Aligned the presentation with the AI-focused positioning."
    ],
    stack: [],
    screenshots: [],
    screenshotNote: "Project screenshots were not supplied for this version.",
    result: "A redesigned website aligned to the requested AI-focused positioning. Specific business results were not provided.",
    lesson: "Project-specific lessons were not supplied.",
    image: "/assets/images/projective-group.svg",
    imageAlt: "Illustrative technology company website concept, not a screenshot of the delivered client website."
  },
  "bd-tools": {
    title: "Independent web tools",
    category: "Independent projects",
    summary: "BD Bill Calculator, BD CGPA Calculator, and HealthCalcPro.",
    context: "A set of independent web tools built around specific everyday calculations.",
    problem: "Each tool focuses on one task: bill calculations, CGPA, or health calculations.",
    role: "Independent project development.",
    approach: [
      "Kept each calculator focused on its primary task.",
      "Built a direct interface for mobile and desktop."
    ],
    stack: [],
    screenshots: [],
    screenshotNote: "Screenshots of the live tools were not supplied for this version.",
    result: "The three tools are BD Bill Calculator, BD CGPA Calculator, and HealthCalcPro. Usage or impact figures were not provided.",
    lesson: "Project-specific lessons were not supplied.",
    image: "/assets/images/bd-tools.svg",
    imageAlt: "Illustrative calculator interface, not a screenshot of the live tools."
  }
};
