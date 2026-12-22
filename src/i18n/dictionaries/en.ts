// English copy. `pt.ts` must have exactly the same shape (enforced by the `Dictionary` type).
// Placeholders like {n} are filled with `format()` from src/i18n/config.ts.

const en = {
  meta: {
    title: "Vital Camilo — Software Developer",
    description:
      "Software developer in Porto building fast web and mobile products with TypeScript, Node.js, React, React Native and Vue.",
    ogTagline: "TypeScript · Node.js · React · React Native · Vue",
    notFoundTitle: "Page not found",
  },
  common: {
    skipToContent: "Skip to content",
    present: "Present",
    now: "Now",
    current: "Current",
    units: { yr: "yr", yrs: "yrs", mo: "mo" },
  },
  profile: {
    role: "Software Developer",
    focus: "Front-end & Mobile",
    headline: ["Interfaces", "built to ship."],
    intro:
      "Developer crafting fast, resilient web and mobile products with TypeScript, Node.js, React, React Native and Vue — from the first requirement to the App Store release.",
    summary: [
      "I build dynamic, responsive web and mobile applications with TypeScript and modern frameworks — React, React Native, Vue and Next.js — backed by Node.js services when the product needs them.",
      "My work spans the full software lifecycle: requirements analysis and documentation, architecture, production deployments, testing and incident support. I care about state that stays predictable, data that is validated at the edges, and code that is covered by automated tests long before it reaches a user.",
    ],
    languages: { pt: "Portuguese", en: "English" },
    levels: { native: "Native", advanced: "Advanced", intermediate: "Intermediate" },
    degree: "Bachelor's Degree in Information Systems",
  },
  nav: {
    labels: {
      about: "About",
      learning: "Learning",
      journey: "Journey",
      stack: "Stack",
      work: "Work",
      contact: "Contact",
    },
    primary: "Primary",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    talk: "Let's talk",
    switchLanguage: "Ler em português",
    switchLanguageShort: "PT",
    localTime: "Local time in Porto",
  },
  hero: {
    available: "Open to new opportunities",
    booked: "Currently booked",
    explore: "Explore my journey",
    viewCv: "View CV",
    meta: { based: "Based in", experience: "Experience", focus: "Focus", currently: "Currently" },
    yearsValue: "{n}+ years",
    compiled: "// ✓ compiled — ready to ship",
  },
  about: {
    label: "About",
    title: ["Engineer by trade.", "Product-minded", "by instinct."],
    lead: ["I turn complex requirements into ", "fast, accessible interfaces", " — on the web and in your pocket."],
    education: "Education",
    languages: "Languages",
    stats: {
      years: "Years shipping production software",
      companies: "Companies across consulting, finance & industry",
      countries: "Countries — Brazil → Portugal",
      stores: "App stores owned end-to-end",
    },
    principles: {
      ship: {
        title: "Ship end-to-end",
        body: "From requirements to Play Store and App Store releases — I own features through production and beyond.",
      },
      state: {
        title: "Predictable state",
        body: "Redux Toolkit, TanStack Query and Zod keep data flowing, cached and validated at every boundary.",
      },
      tested: {
        title: "Tested by default",
        body: "Jest and Vitest suites are part of the feature, not an afterthought — quality that scales with the team.",
      },
    },
  },
  learning: {
    label: "Currently learning",
    title: ["Always studying,", "always shipping."],
    aside: "What I'm studying right now — self-directed learning, outside of client work.",
    inProgress: "In progress",
    completed: "Completed",
    since: "Since {year}",
    course: "Course",
    progress: "{n}% complete",
    completedTitle: "Recently completed",
    skillsLabel: "Skills",
    skills: {
      "agent-assisted-dev": "AI agent-assisted development with Claude Code",
      "subagent-orchestration": "Subagent orchestration and parallel task execution",
      "hooks-automation": "Development workflow automation with hooks",
      "mcp-integration": "Integrating external tools and data via MCP (Model Context Protocol)",
      "ai-code-review": "AI-assisted code review across front-end, back-end and infrastructure",
      "cloud-agents": "Remote session management and running agents in the cloud",
      "git-docker": "Git and Docker workflows",
    },
    field: "AI Engineering",
    description:
      "Expanding from front-end into AI engineering — learning to build with LLMs, Claude Code and autonomous coding agents.",
  },
  journey: {
    label: "Career journey",
    title: ["From Brazil to Porto,", "one release at a time."],
    aside:
      "Four teams, two continents and a stack that converged on TypeScript, Node.js and React — on the web and in your pocket.",
    graduated: "Graduated",
    roles: {
      korber: {
        title: "Software Developer",
        location: "Porto, Portugal",
        highlights: [
          "Develop new features across web and mobile applications with Vue, React and Next.js on a Vite toolchain.",
          "Implement data-fetching and state management with TanStack Query, Redux and Redux Toolkit.",
          "Own the mobile application lifecycle, including releases to the Google Play Store and Apple App Store.",
          "Build back-end services with Node.js.",
          "Deploy to production and testing environments, run system tests and provide incident support.",
        ],
      },
      celfocus: {
        title: "Software Developer",
        location: "Portugal",
        highlights: [
          "Developed web and mobile systems with TypeScript, React, React Native and Node.js.",
          "Built component systems styled with styled-components.",
          "Deployed to production and testing environments, performed system tests and provided incident support.",
        ],
      },
      natixis: {
        title: "Software Developer",
        location: "Portugal",
        highlights: [
          "Developed applications with React, Angular 9, Redux and Node.js.",
          "Conducted requirements analysis and provided incident support.",
        ],
      },
      logique: {
        title: "Software Developer",
        location: "Brazil",
        highlights: [
          "Developed systems with Node.js, Angular 6 and Oracle.",
          "Conducted requirements analysis and provided incident support.",
        ],
      },
    },
  },
  stack: {
    label: "Toolkit",
    title: ["A typed, tested,", "production-grade stack."],
    aside: "The tools I reach for to take a product from a blank repo to the store listing.",
    core: "Core stack",
    notes: {
      typed: "Typed end to end",
      services: "Services & tooling",
      web: "Web interfaces",
      mobile: "iOS & Android",
      fullstack: "Full-stack React",
    },
    groups: {
      languages: "Languages & Runtime",
      frameworks: "Frameworks",
      state: "State & Data",
      styling: "Styling",
      testing: "Testing",
      tools: "Tools & DB",
    },
  },
  work: {
    label: "Selected work",
    title: ["Portfolio", "in the making."],
    aside: "Case studies are being written up now. Want a walkthrough before they land?",
    askMe: "Ask me directly",
    status: { live: "Live", "in-progress": "In progress", planned: "Coming soon" },
    viewCaseStudy: "Read case study →",
    visit: "Visit project ↗",
    comingSoon: "Case study coming soon",
    back: "← Back to all work",
    projects: {
      prosa: {
        title: "Prosa",
        summary:
          "Real-time chat app for iOS and Android — contacts, conversations and images, secured by Firebase rules tested in the emulator.",
        imageAlt: 'Prosa sign-in screen: app logo, email and password fields and a "Sign in" button.',
      },
      "cross-platform": {
        title: "Cross-platform app",
        summary: "A deep-dive into a cross-platform product: architecture, state strategy and release pipeline.",
      },
      "type-safe-web": {
        title: "Type-safe web app",
        summary: "Design-system driven web app with type-safe data contracts end to end.",
      },
      "testing-playbook": {
        title: "Testing playbook",
        summary: "Performance and testing playbook — from flaky to fully covered with Vitest.",
      },
    },
    // Case-study write-ups, keyed by project slug. Add one and set `caseStudy: true` in profile.ts.
    caseStudies: {} as Partial<Record<string, { intro: string; sections: { heading: string; body: string[] }[] }>>,
  },
  contact: {
    label: "Contact",
    title: ["Let's build", "something sharp."],
    sub: "Open to front-end and mobile roles, freelance collaborations and ambitious product teams. Drop me a line — I would love to hear what you are building.",
    copy: "Click to copy",
    copied: "Copied to clipboard ✓",
    linkedin: "LinkedIn",
    resume: "Résumé",
    viewCv: "View & print CV",
    form: {
      title: "Or send a message",
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send message",
      sending: "Sending…",
      success: "Thanks! Your message is on its way — I'll reply soon.",
      errors: {
        name: "Please tell me your name.",
        email: "Please enter a valid email.",
        message: "Please write at least 10 characters.",
        generic: "Something went wrong. Please email me directly.",
      },
    },
  },
  footer: { backToTop: "Back to top ↑" },
  palette: {
    open: "Open command menu",
    hint: "⌘K",
    placeholder: "Type a command or search…",
    empty: "No results.",
    groups: { navigate: "Go to", actions: "Actions" },
    copyEmail: "Copy email address",
    emailCopied: "Email copied ✓",
    viewCv: "View CV",
    linkedin: "Open LinkedIn",
    switchLanguage: "Mudar para Português",
  },
  cv: {
    title: "Curriculum Vitae",
    print: "Print / Save as PDF",
    back: "← Back to site",
    summary: "Summary",
    experience: "Experience",
    skills: "Skills",
    education: "Education",
    languages: "Languages",
    learning: "Currently learning",
  },
  notFound: {
    title: "This page took a wrong turn.",
    body: "The page you are looking for doesn't exist or has moved.",
    home: "Back to home",
  },
};

export type Dictionary = typeof en;
export default en;
