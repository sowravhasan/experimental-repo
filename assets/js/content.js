export const projects = [
  {
    title: "Big City Diner Hawaii",
    category: "websites",
    categoryLabel: "Website rebuild",
    description: "Rebuilt the restaurant site in Elementor after a PHP 8 upgrade broke its WPBakery theme, with SEO preservation in scope.",
    image: "/assets/images/big-city-diner.svg",
    alt: "Illustrated preview of a restaurant website with a warm menu layout",
    tags: ["WordPress", "Elementor", "SEO"],
    href: "/work/big-city-diner/",
    featured: true
  },
  {
    title: "Projective Group",
    category: "websites",
    categoryLabel: "Website redesign",
    description: "A website redesign and clearer AI-focused positioning for a business working in technology.",
    image: "/assets/images/projective-group.svg",
    alt: "Illustrated preview of a modern technology company website",
    tags: ["Web design", "WordPress", "AI"],
    href: "/work/projective-group/",
    featured: true
  },
  {
    title: "BD Bill Calculator",
    category: "tools",
    categoryLabel: "Independent tool",
    description: "A focused online calculator for common bill calculations in Bangladesh.",
    image: "/assets/images/bd-tools.svg",
    alt: "Illustrated preview of a simple bill calculator interface",
    tags: ["JavaScript", "Web tool", "UX"],
    href: "/work/bd-tools/",
    featured: false
  },
  {
    title: "BD CGPA Calculator",
    category: "tools",
    categoryLabel: "Independent tool",
    description: "A practical CGPA calculator designed around familiar grading needs in Bangladesh.",
    image: "/assets/images/bd-tools.svg",
    alt: "Illustrated preview of a student grade calculator interface",
    tags: ["JavaScript", "Web tool", "Education"],
    href: "/work/bd-tools/",
    featured: false
  },
  {
    title: "HealthCalcPro",
    category: "tools",
    categoryLabel: "Independent tool",
    description: "A collection of accessible health calculators with a straightforward user experience.",
    image: "/assets/images/bd-tools.svg",
    alt: "Illustrated preview of a clean health calculator interface",
    tags: ["Web tool", "JavaScript", "Health"],
    href: "/work/bd-tools/",
    featured: false
  },
  {
    title: "[PLACEHOLDER] AI workflow demo",
    category: "ai",
    categoryLabel: "AI & automation",
    description: "Add a real chatbot or automation project here, including its purpose and verified outcome.",
    image: "/assets/images/automation-demo.svg",
    alt: "Illustrated preview of a chatbot connected to a workflow",
    tags: ["[PLACEHOLDER]", "Automation"],
    href: "/work/automation-demo/",
    featured: false
  }
];

export const services = [
  {
    number: "01",
    title: "Websites & landing pages",
    description: "A clear, fast website built around what your visitors need to do.",
    deliverable: "You get: responsive pages, thoughtful structure, and a clean handover."
  },
  {
    number: "02",
    title: "WordPress & CMS",
    description: "A flexible site your team can update without wrestling with the layout.",
    deliverable: "You get: a stable CMS setup, reusable sections, and editor guidance."
  },
  {
    number: "03",
    title: "AI features & chatbots",
    description: "Useful AI features connected to real tasks, with clear boundaries.",
    deliverable: "You get: a scoped integration, a tested experience, and documentation."
  },
  {
    number: "04",
    title: "Workflow automation",
    description: "Connect repetitive work across the tools your business already uses.",
    deliverable: "You get: a mapped workflow, reliable automations, and a handover."
  },
  {
    number: "05",
    title: "Analytics & SEO setup",
    description: "Set up the foundations to understand traffic and make your site easier to find.",
    deliverable: "You get: GA4, GTM, Search Console, and a clear measurement setup."
  }
];

export const skillGroups = [
  { title: "Web", items: ["HTML", "CSS", "JavaScript", "Responsive design", "Accessibility"] },
  { title: "CMS", items: ["WordPress", "Elementor", "WPBakery", "CMS setup"] },
  { title: "AI & Automation", items: ["AI integrations", "Chatbots", "n8n", "Make", "Zapier"] },
  { title: "Analytics & SEO", items: ["GA4", "Google Tag Manager", "Search Console", "Technical SEO"] },
  { title: "Tools", items: ["Git", "Figma", "Chrome DevTools", "VS Code"] }
];

export const testimonials = [];

export const caseStudies = {
  "big-city-diner": {
    title: "Big City Diner Hawaii",
    category: "Website rebuild",
    summary: "A WordPress rebuild after a PHP upgrade disrupted the previous theme.",
    challenge: "A PHP 8 upgrade broke the existing WPBakery theme, making the website difficult to maintain. The rebuild needed to restore a usable site while keeping search visibility in mind.",
    role: "Website rebuild and WordPress implementation.",
    approach: [
      "Reviewed the existing site structure and identified the key pages and content to preserve.",
      "Rebuilt the site in Elementor to give the team a more manageable editing experience.",
      "Kept SEO preservation in scope while moving the existing content into the new build."
    ],
    stack: ["WordPress", "Elementor", "PHP 8 compatibility", "SEO"],
    result: "The website was rebuilt in Elementor after the previous theme stopped working with the PHP upgrade. No numerical performance or traffic outcome is claimed here.",
    lesson: "A platform or theme change is also a chance to check what content and search structure should carry forward.",
    image: "/assets/images/big-city-diner.svg",
    imageAlt: "Illustrated restaurant website preview; representative visual, not a live site screenshot.",
    screenshots: []
  },
  "projective-group": {
    title: "Projective Group",
    category: "Website redesign",
    summary: "A website redesign to support a clearer AI-focused position.",
    challenge: "The project called for a redesigned website and a clearer way to present an AI-focused business position.",
    role: "Website redesign and web development.",
    approach: [
      "Worked from the project goal of making the AI focus easier to understand.",
      "Reshaped the website presentation around that positioning.",
      "Built the updated experience for clear navigation across device sizes."
    ],
    stack: ["Web design", "WordPress", "Responsive front end"],
    result: "A redesigned website aligned to the requested AI-focused positioning. Specific business results were not provided.",
    lesson: "Positioning is only useful when the website makes it clear to a first-time visitor.",
    image: "/assets/images/projective-group.svg",
    imageAlt: "Illustrated preview of a technology company website; representative visual, not a live site screenshot.",
    screenshots: []
  },
  "bd-tools": {
    title: "BD Bill Calculator, BD CGPA Calculator & HealthCalcPro",
    category: "Independent web tools",
    summary: "A set of practical web tools built around specific everyday calculations.",
    challenge: "Each tool focuses on a simple user need: calculating a bill, checking CGPA, or using a health calculator.",
    role: "Independent product design and development.",
    approach: [
      "Kept each calculator focused on its primary task.",
      "Designed direct interfaces that work on mobile and desktop.",
      "Built the tools as a growing group of independent web projects."
    ],
    stack: ["HTML", "CSS", "JavaScript", "Responsive design"],
    result: "Three independent tools: BD Bill Calculator, BD CGPA Calculator, and HealthCalcPro. Usage or impact figures are not claimed.",
    lesson: "Small tools are better when the input, calculation, and result are easy to understand.",
    image: "/assets/images/bd-tools.svg",
    imageAlt: "Illustrated preview of a calculator interface; representative visual, not a live site screenshot.",
    screenshots: []
  },
  "automation-demo": {
    title: "[PLACEHOLDER] AI workflow demo",
    category: "AI & automation",
    summary: "[PLACEHOLDER] Add a real project summary.",
    challenge: "[PLACEHOLDER] Describe the problem this chatbot or automation addressed.",
    role: "[PLACEHOLDER] State your role and what you built.",
    approach: [
      "[PLACEHOLDER] Explain the steps you took.",
      "[PLACEHOLDER] Add relevant constraints, testing, or integrations."
    ],
    stack: ["[PLACEHOLDER: tools and technologies]"],
    result: "[PLACEHOLDER] Add only a verified outcome. Do not estimate impact.",
    lesson: "[PLACEHOLDER] Add a lesson from the project.",
    image: "/assets/images/automation-demo.svg",
    imageAlt: "Illustrated preview of a chatbot and workflow; placeholder visual.",
    screenshots: []
  }
};

export const notes = {
  "choosing-a-cms": {
    title: "Choosing a CMS that fits the way your team works",
    category: "Web",
    date: "[PLACEHOLDER: publication date]",
    intro: "[STARTER TEMPLATE] The best CMS is the one your team can maintain with confidence. Start by listing who will update the site, what they will change, and how often.",
    sections: [
      ["Start with the editors", "List the people who will publish and update content. Consider their comfort with the tools and the approval process they need."],
      ["Map the content", "Write down the pages, posts, and repeated content types you expect to manage. The structure should fit real publishing work."],
      ["Test the everyday tasks", "Before choosing, test a typical update. Add a page, change a link, and preview the result on a phone."]
    ]
  },
  "automation-first-steps": {
    title: "A practical first step toward better workflow automation",
    category: "Automation",
    date: "[PLACEHOLDER: publication date]",
    intro: "[STARTER TEMPLATE] Automation is most useful when it removes a specific, repeated task. Start by understanding the process before connecting tools.",
    sections: [
      ["Write down the current process", "Capture the trigger, each handoff, the tools involved, and what happens when something goes wrong."],
      ["Choose a small, safe task", "Begin with a repeatable task where errors are easy to spot and a person can review the result."],
      ["Test the exceptions", "Try incomplete information, duplicate inputs, and service interruptions before relying on an automation."]
    ]
  }
};
