export const projects = [
  {
    slug: "american-green-solutions",
    title: "American Green Solutions",
    category: "websites",
    categoryLabel: "Website",
    cardLine: "A corporate website for a company that monitors and analyzes solar and battery storage portfolios.",
    image: "/assets/images/projects/01-american-green-solutions.png",
    imageBase: "/assets/images/projects/01-american-green-solutions",
    alt: "American Green Solutions website for solar and battery storage monitoring.",
    liveUrl: "https://amgsol.com/",
    tags: ["Corporate website", "Renewable energy"],
    overview: "American Green Solutions provides round-the-clock monitoring, engineering diagnostics, and performance analytics for solar and battery storage assets. The website explains these services to asset owners and operators and guides them to request a demo.",
    whatItDoes: [
      "Explains operational intelligence with a clear hero message.",
      "Connects visitors to Home, Services with a dropdown, Platform, Careers, About, and Insights.",
      "Uses service navigation, repeated Request a Demo calls to action, and a floating assistant button.",
      "Pairs a green visual identity with an editorial serif headline and a solar-site landscape image."
    ],
    role: "[CONFIRM: design, development, SEO, content]",
    stack: ["[CONFIRM]"]
  },
  {
    slug: "libsys-inc",
    title: "Libsys Inc",
    category: "websites",
    categoryLabel: "Website",
    cardLine: "A corporate website for an enterprise IT solutions and staffing company.",
    image: "/assets/images/projects/02-libsys-inc.png",
    imageBase: "/assets/images/projects/02-libsys-inc",
    alt: "Libsys Inc website for enterprise IT solutions and staffing.",
    liveUrl: "https://libsysinc.com/",
    tags: ["Corporate website", "Enterprise IT and staffing"],
    overview: "Libsys Inc offers AI, ERP, and BI solutions and strategic staffing, serving industries such as banking, insurance, healthcare, retail, energy, and telecom. The site presents these services and industries clearly for enterprise buyers and job seekers.",
    whatItDoes: [
      "Organizes Services, Solutions, Industries, Technologies, Careers, and About Us in the top navigation.",
      "Introduces IT innovation and excellence with a full-width hero slider.",
      "Includes social links, an Enroll Now call to action, and a chat widget."
    ],
    role: "[CONFIRM]",
    stack: ["JavaScript app", "[CONFIRM: specific technologies]"]
  },
  {
    slug: "bd-bill-calculator",
    title: "BD Bill Calculator",
    category: "tools",
    categoryLabel: "Tool",
    cardLine: "A free appliance-based electricity bill calculator for Bangladeshi households.",
    image: "/assets/images/projects/03-bd-bill-calculator.png",
    imageBase: "/assets/images/projects/03-bd-bill-calculator",
    alt: "BD Bill Calculator interface for estimating household electricity costs in Bangladesh.",
    liveUrl: "https://bdbillcalculator.netlify.app/",
    tags: ["Web tool", "Utilities", "Bangladesh"],
    overview: "Users add appliances with wattage, daily hours, and monthly days, then see monthly kWh, estimated cost, and a bill breakdown. It supports unit rates for BPDB, DESCO, DPDC, and WZPDCL.",
    whatItDoes: [
      "Provides a quick-add list of common appliances and a BPDB slab breakdown.",
      "Shows a chart view, export options, and saving tips.",
      "Includes an FAQ, Blog, Energy Tips, About, and Contact pages.",
      "Offers a light and dark theme toggle.",
      "Bill amounts are estimates based on the rates entered."
    ],
    role: "Built end to end",
    stack: ["HTML", "CSS", "JavaScript [CONFIRM]"]
  },
  {
    slug: "bd-cgpa-calculator",
    title: "BD CGPA Calculator",
    category: "tools",
    categoryLabel: "Tool",
    cardLine: "A free CGPA and semester GPA calculator for Bangladeshi university students.",
    image: "/assets/images/projects/04-bd-cgpa-calculator.png",
    imageBase: "/assets/images/projects/04-bd-cgpa-calculator",
    alt: "BD CGPA Calculator interface for semester GPA and overall CGPA.",
    liveUrl: "https://bdcgpacalculator.netlify.app/",
    tags: ["Web tool", "Education", "Bangladesh"],
    overview: "Students calculate semester GPA or overall CGPA using the UGC grading scale, a university preset, or a custom scale. No sign-up is needed and data stays in the browser.",
    whatItDoes: [
      "Includes semester and overall calculators with letter grade, percentage, or GPA input.",
      "Supports university presets including DU, BUET, NSU, BRAC, IUB, RUET, AUST, and IUT.",
      "Imports spreadsheet data in bulk and helps plan grades toward a target.",
      "Supports scenario comparison, export, print, and copy.",
      "Explains the CGPA formula with a worked example."
    ],
    role: "Built end to end",
    stack: ["[CONFIRM]"]
  },
  {
    slug: "health-calculator-pro",
    title: "Health Calculator Pro",
    category: "tools",
    categoryLabel: "Tool",
    cardLine: "A suite of six health calculators with unit converters and educational guides.",
    image: "/assets/images/projects/05-health-calculator-pro.png",
    imageBase: "/assets/images/projects/05-health-calculator-pro",
    alt: "Health Calculator Pro interface with health and fitness calculators.",
    liveUrl: "https://healthcalcpro.netlify.app/",
    tags: ["Web tool", "Health and fitness"],
    overview: "BMI, ideal weight, calorie needs, body fat, waist-to-hip ratio, and macro calculators in one mobile-friendly site, with height and weight unit conversion, a BMI category chart, and health articles.",
    whatItDoes: [
      "Accepts multiple units such as ft/in, cm, m, kg, lb, and stone.",
      "Shows BMI categories, an ideal weight range, and a daily calorie estimate.",
      "Includes a BMI tracker and educational blog guides.",
      "States that results are general information, not medical advice."
    ],
    role: "Built end to end",
    stack: ["[CONFIRM]"]
  }
];

export const services = [
  {
    number: "01",
    title: "Websites and landing pages",
    type: "Website or landing page",
    problem: "Help visitors understand what you offer and what to do next.",
    deliverable: "A responsive website with clear page structure and a practical handover."
  },
  {
    number: "02",
    title: "WordPress and CMS",
    type: "WordPress or CMS",
    problem: "Make your site easier to update and maintain.",
    deliverable: "A useful CMS setup, reusable sections, and guidance for editors."
  },
  {
    number: "03",
    title: "AI chatbots and features",
    type: "AI feature or chatbot",
    problem: "Turn a useful AI idea into a focused feature.",
    deliverable: "A scoped integration with a tested user experience and clear handover."
  },
  {
    number: "04",
    title: "Workflow automation",
    type: "Workflow automation",
    problem: "Reduce repeated handoffs and make everyday processes easier to follow.",
    deliverable: "A mapped workflow connected across your tools, with testing and notes."
  },
  {
    number: "05",
    title: "Analytics and SEO",
    type: "Analytics or SEO",
    problem: "Set up a clearer way to understand site activity and search visibility.",
    deliverable: "Practical analytics and SEO setup, with a measurement handover."
  }
];

export const skillGroups = [
  { title: "Web", items: ["JavaScript", "HTML", "CSS", "Responsive design"] },
  { title: "CMS", items: ["WordPress", "Elementor"] },
  { title: "AI and automation", items: ["AI features", "n8n", "Make", "Zapier"] },
  { title: "Analytics and SEO", items: ["GA4", "GTM", "Search Console"] }
];

export const faqs = [
  { question: "How do you approach pricing?", answer: "[CONFIRM: describe how you scope and price work.]" },
  { question: "How long does a project take?", answer: "[CONFIRM: share a typical timeline or explain how you estimate one.]" },
  { question: "How do we communicate?", answer: "[CONFIRM: name your preferred communication channels and response pattern.]" },
  { question: "How many revisions are included?", answer: "[CONFIRM: explain your revision process.]" },
  { question: "Can you help after launch?", answer: "[CONFIRM: describe available post-launch support.]" }
];
