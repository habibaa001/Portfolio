export const projects = [
  {
    id: "bazar-dor",
    number: "01",
    title: "Bazar Dor",
    type: "Market price tracker",
    description: "A responsive market-price dashboard that helps people explore essential product prices and compare everyday costs.",
    longDescription: "Bazar Dor is a market-price tracking web application concept focused on making essential product information easy to scan. The interface groups products by category and highlights price changes in a clear, accessible way.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    color: "mint",
    challenge: "Presenting lots of product information without overwhelming the user, while keeping category navigation clear on smaller screens.",
    solution: "Used reusable product cards, category-based navigation, responsive layouts, and concise price-change indicators.",
    roadmap: ["Add market-by-market price comparison", "Improve loading and empty states", "Add saved products and price alerts"],
    demo: "https://bazar-dor-7htd.vercel.app/",
    github: "https://github.com/habibaa001/bazar-dor"
  },
  {
    id: "devstack-builder",
    number: "02",
    title: "DevStack Builder",
    type: "Technology organizer",
    description: "A small React app for browsing technologies and building a personal developer stack.",
    longDescription: "DevStack Builder lets users explore a list of technologies, review quick details, and collect the tools they want to learn or use in a project.",
    stack: ["React", "JavaScript", "CSS", "JSON"],
    color: "purple",
    challenge: "Keeping the selected stack synchronized with the technology list and giving clear feedback when an item is added or removed.",
    solution: "Managed the stack with React state and created reusable technology cards with clear action states.",
    roadmap: ["Add stack persistence", "Add search and category filters", "Export a stack as Markdown"],
    demo: "https://dev-stack-builder-by-habiba.netlify.app/",
    github: "https://github.com/habibaa001/Dev-Stack-Builder-Website"
  }
];

export const skills = [
  { name: "HTML5", category: "Frontend", level: "Comfortable", mark: "5" },
  { name: "CSS3", category: "Frontend", level: "Comfortable", mark: "✳" },
  { name: "JavaScript", category: "Frontend", level: "Learning & building", mark: "JS" },
  { name: "React", category: "Frontend", level: "Learning & building", mark: "⚛" },
  { name: "TypeScript", category: "Frontend", level: "Learning", mark: "TS" },
  { name: "Tailwind CSS", category: "Frontend", level: "Learning & building", mark: "TW" },
  { name: "Node.js", category: "Backend & DB", level: "Basics", mark: "N" },
  { name: "REST APIs", category: "Backend & DB", level: "Basics", mark: "API" },
  { name: "Git & GitHub", category: "Tools", level: "Comfortable", mark: "GH" },
  { name: "VS Code", category: "Tools", level: "Daily tool", mark: "⌘" },
  { name: "Vite", category: "Tools", level: "Using", mark: "V" },
  { name: "Vercel", category: "Tools", level: "Basics", mark: "▲" }
];

export const timeline = [
  { date: "2024 — Present", title: "Computer Science & Engineering", place: "Bangladesh University of Business and Technology", description: "Building foundations in programming." },
  { date: "2026", title: "Frontend Development Practice", place: "Personal projects", description: "Practicing HTML, CSS, JavaScript, React, TypeScript, and responsive web design through projects." },
  { date: "Ongoing", title: "Learning by building", place: "Self-directed learning", description: "Improving code quality, exploring new tools, and learning how to ship complete web experiences." }
];