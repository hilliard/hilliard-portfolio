import { findWithNeighbours } from './collection.ts';

export const certificationCategories = [
  { id: 'all', label: 'All Recent Certifications' },
  { id: 'ai-ml', label: 'AI & Machine Learning' },
  { id: 'fullstack', label: 'Fullstack & Frameworks' },
  { id: 'frontend', label: 'Frontend & UI' },
  { id: 'backend', label: 'Backend & Cloud' },
  { id: 'languages-tools', label: 'Languages & Tools' },
] as const;

interface CertificationEntry {
  id: string;
  slug: string;
  title: string;
  provider: string;
  /** Completion date printed on the certificate, as YYYY-MM-DD. */
  completed: string;
  category: Exclude<(typeof certificationCategories)[number]['id'], 'all'>;
  tags: string[];
  image: string;
  secondaryImage?: string;
  pdf?: string;
  summary: string;
  /** Further paragraphs for the detail page, shown below the summary. Do not repeat the summary. */
  descriptions: string[];
  skills: string[];
  /** Featured certifications all appear on the home page. */
  featured?: boolean;
}

// To add a certification, add an entry here. Order here is display order;
// counts, years, labels and links are all worked out below.
const entries: CertificationEntry[] = [
  {
    "id": "01",
    "slug": "the-fullstack-developer-path",
    "title": "The Fullstack Developer Path",
    "provider": "Scrimba",
    "completed": "2025-07-26",
    "category": "fullstack",
    "tags": [
      "Fullstack"
    ],
    "image": "/img/Certificates/images/The-Fullstack-Developer-Path-certificate.jpg",
    "secondaryImage": "/img/fullstack-1-3096.jpg",
    "pdf": "/img/Certificates/pdfs/The-Fullstack-Developer-Path-certificate.pdf",
    "summary": "Completed a 108-hour path covering front-end and back-end development, databases, APIs, authentication and deployment.",
    "descriptions": [],
    "skills": [
      "Front-end fundamentals",
      "HTML, CSS, JavaScript",
      "Modern frameworks",
      "Back-end development",
      "Server-side languages",
      "Database design and management",
      "API development",
      "Authentication and security",
      "Deployment and scaling",
      "Full application architecture"
    ],
    "featured": true
  },
  {
    "id": "02",
    "slug": "the-front-end-developer-career-path",
    "title": "The Front-End Developer Career Path",
    "provider": "Scrimba",
    "completed": "2025-04-21",
    "category": "fullstack",
    "tags": [
      "Fullstack"
    ],
    "image": "/img/Certificates/images/The-Front-End-Developer-Career-Path-certificate.jpg",
    "secondaryImage": "/img/front-end-1-3096.jpg",
    "pdf": "/img/Certificates/pdfs/The-Front-End-Developer-Career-Path-certificate.pdf",
    "summary": "Completed an 81-hour career path in HTML, CSS, JavaScript and React, along with the professional practices of front-end development.",
    "descriptions": [],
    "skills": [
      "HTML fundamentals",
      "CSS and responsive design",
      "JavaScript mastery",
      "React and components",
      "State management",
      "API integration",
      "Testing and debugging",
      "Performance optimization",
      "Career development",
      "Building professional portfolio"
    ],
    "featured": true
  },
  {
    "id": "03",
    "slug": "the-ai-engineering-path",
    "title": "The AI Engineering Path",
    "provider": "Scrimba",
    "completed": "2025-05-08",
    "category": "ai-ml",
    "tags": [
      "AI / ML",
      "AI Agents"
    ],
    "image": "/img/Certificates/images/The-AI-Engineering-Path-certificate.jpg",
    "secondaryImage": "/img/reflections/ai_engineering_path_ref.jpg",
    "pdf": "/img/Certificates/pdfs/The-AI-Engineering-Path-certificate.pdf",
    "summary": "Completed an 11-hour path on building generative AI-powered applications and adding AI features to web products.",
    "descriptions": [],
    "skills": [
      "Machine learning fundamentals",
      "Supervised learning algorithms",
      "Unsupervised learning",
      "Deep learning basics",
      "Neural networks",
      "Computer vision",
      "Natural language processing",
      "Model evaluation and optimization",
      "Deployment and production",
      "Building AI applications"
    ],
    "featured": true
  },
  {
    "id": "50",
    "slug": "uccs-strategic-ai-program",
    "title": "Strategic Artificial Intelligence Program",
    "provider": "UCCS Executive Education",
    "completed": "2024-08-28",
    "category": "ai-ml",
    "tags": [
      "AI / ML",
      "UCCS"
    ],
    "image": "/img/Certificates/images/UCCS-AI-Certificate.zdoc(Hilliard-M.-Scott).jpg",
    "secondaryImage": "/img/UCCS-building-480.jpg",
    "pdf": "/img/Certificates/pdfs/UCCS-AI-Certificate.zdoc(Hilliard-M.-Scott).pdf",
    "summary": "University of Colorado Colorado Springs Executive Education program covering neural network architectures, machine learning algorithms, and real-world AI system design.",
    "descriptions": [
      "Completed the Strategic Artificial Intelligence Program through UCCS Executive Education, and was recognized as an Advisory Member of the certificate program."
    ],
    "skills": [
      "Neural network architectures",
      "Machine learning algorithms",
      "Natural language processing",
      "Reinforcement learning",
      "AI system design"
    ],
    "featured": true
  },
  {
    "id": "04",
    "slug": "intro-to-astro",
    "title": "Intro to Astro",
    "provider": "Scrimba",
    "completed": "2025-10-17",
    "category": "fullstack",
    "tags": [
      "Fullstack",
      "Astro"
    ],
    "image": "/img/Certificates/images/Intro-to-Astro-certificate.jpg",
    "secondaryImage": "/img/Outer-Space-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Intro-to-Astro-certificate.pdf",
    "summary": "Studied Astro for building fast, content-focused websites, including components, routing and content. This portfolio is built with it.",
    "descriptions": [],
    "skills": [
      "Astro fundamentals",
      "Component patterns",
      "Static site generation",
      "Dynamic routing",
      "Data fetching and APIs",
      "Markdown integration",
      "CSS and styling",
      "Deployment strategies",
      "Performance optimization",
      "Island architecture"
    ],
    "featured": true
  },
  {
    "id": "05",
    "slug": "intro-to-model-context-protocol-mcp",
    "title": "Intro to Model Context Protocol MCP",
    "provider": "Scrimba",
    "completed": "2025-10-17",
    "category": "ai-ml",
    "tags": [
      "AI / ML",
      "MCP"
    ],
    "image": "/img/Certificates/images/Intro-To-Model-Context-Protocol-(MCP)-certificate.jpg",
    "secondaryImage": "/img/mcp-1-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Intro-To-Model-Context-Protocol (MCP)-certificate.pdf",
    "summary": "Studied the Model Context Protocol, the standard for connecting AI models to external tools and data, including how MCP servers and clients work together.",
    "descriptions": [],
    "skills": [
      "MCP architecture and concepts",
      "Protocol specification",
      "Building MCP servers",
      "Building MCP clients",
      "Tool definition and exposure",
      "Resource management",
      "Error handling",
      "Integration with AI models",
      "Security considerations",
      "Real-world MCP applications"
    ],
    "featured": true
  },
  {
    "id": "06",
    "slug": "learn-ai-agents",
    "title": "Learn AI Agents",
    "provider": "Scrimba",
    "completed": "2025-10-17",
    "category": "ai-ml",
    "tags": [
      "AI / ML",
      "AI Agents"
    ],
    "image": "/img/Certificates/images/Learn-AI-Agents-certificate.jpg",
    "secondaryImage": "/img/ai-agent-1-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-AI-Agents-certificate.pdf",
    "summary": "Learned to build LLM-powered agents that reason through a task, choose tools and take actions.",
    "descriptions": [],
    "skills": [
      "Agent fundamentals",
      "Agent architectures",
      "Decision-making systems",
      "Reinforcement learning",
      "Planning algorithms",
      "Knowledge representation",
      "Multi-agent systems",
      "Agent communication",
      "Real-world applications",
      "Building autonomous systems"
    ],
    "featured": true
  },
  {
    "id": "07",
    "slug": "build-dev-portfolio",
    "title": "Build And Deploy Your Portfolio",
    "provider": "Scrimba",
    "completed": "2025-10-17",
    "category": "fullstack",
    "tags": [
      "Fullstack"
    ],
    "image": "/img/Certificates/images/Build-Developer-Portfolio-certificate.jpg",
    "secondaryImage": "/img/Technical-Advising-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Build-Developer-Portfolio-certificate.pdf",
    "summary": "Built a responsive developer portfolio with HTML and CSS, then deployed it to a DigitalOcean server.",
    "descriptions": [],
    "skills": [
      "Understand how to set up a basic HTML structure for a webpage.",
      "Implement custom properties and general styles using CSS.",
      "Build an intro section with clear text formatting and structure.",
      "Design the services section with appropriate layout and design elements.",
      "Create a portfolio layout with images and project details.",
      "Incorporate Font Awesome icons for social media links.",
      "Set up a responsive navigation system with hamburger menu functionality.",
      "Understand the basics of deploying a website using DigitalOcean Droplets.",
      "Upload website files via FTP to a cloud server for hosting"
    ],
    "featured": false
  },
  {
    "id": "08",
    "slug": "build-multipage-website",
    "title": "Build Multipage Website",
    "provider": "Scrimba",
    "completed": "2025-05-30",
    "category": "fullstack",
    "tags": [
      "Fullstack"
    ],
    "image": "/img/Certificates/images/Build-Multipage-Web-App-certificate.jpg",
    "secondaryImage": "/img/3D-Architect-draw-480.jpg",
    "pdf": "/img/Certificates/pdfs/Build-Multipage-Web-App-certificate.pdf",
    "summary": "Built a responsive, multi-page website from professional Figma designs using HTML, CSS and JavaScript, including a reusable design system, accessible tabs and keyboard navigation.",
    "descriptions": [],
    "skills": [
      "Creating design systems",
      "CSS resets",
      "Utility classes",
      "Using color",
      "Responsive typography",
      "Adding spacing",
      "Effective buttons",
      "Underline indicators",
      "Dot indicators",
      "Number indicators",
      "Grid containers",
      "Responsiveness",
      "Adding background images",
      "Navigation",
      "Open/close buttons",
      "Accessibility tweaks",
      "Skip to content",
      "Alignment",
      "The picture element",
      "Keyboard navigation",
      "Tabs",
      "Refactoring"
    ],
    "featured": false
  },
  {
    "id": "09",
    "slug": "build-react-project-build-a-movie-search-project",
    "title": "Build a React Project: Movie Search App",
    "provider": "Scrimba",
    "completed": "2024-10-08",
    "category": "frontend",
    "tags": [
      "Frontend",
      "React"
    ],
    "image": "/img/Certificates/images/Build-React-Project-Build-A-Movie-Search-Project-certificate.jpg",
    "secondaryImage": "/img/UCCS-classroom-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Build-React-Project-Build-A-Movie-Search-Project-certificate.pdf",
    "summary": "Built a movie search app in React that takes user input, fetches results from an API and displays them.",
    "descriptions": [],
    "skills": [
      "React fundamentals and hooks",
      "Working with REST APIs",
      "State management with useState",
      "Form handling and validation",
      "Component composition",
      "Conditional rendering",
      "Event handling",
      "Styling React components",
      "Fetching and displaying data",
      "Building a complete project from scratch"
    ],
    "featured": false
  },
  {
    "id": "10",
    "slug": "build-reusable-react-components",
    "title": "Build Reusable React Components",
    "provider": "Scrimba",
    "completed": "2025-05-19",
    "category": "frontend",
    "tags": [
      "Frontend",
      "React"
    ],
    "image": "/img/Certificates/images/Build-Reusable-React-Components-certificate.jpg",
    "secondaryImage": "/img/Storage-Tape-Drive-Blue-Library-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Build-Reusable-React-Components-certificate.pdf",
    "summary": "Practiced designing flexible React components that can be shared across projects, using composition, context and custom hooks.",
    "descriptions": [],
    "skills": [
      "Component composition patterns",
      "Prop drilling and prop management",
      "State lifting and context",
      "Render props pattern",
      "Higher-order components",
      "Custom hooks creation",
      "Component testing strategies",
      "Performance optimization",
      "Reusability best practices",
      "Real-world component design"
    ],
    "featured": false
  },
  {
    "id": "11",
    "slug": "build-websites-with-figma-html-css-and-javascript",
    "title": "Build Websites with Figma, HTML, and CSS",
    "provider": "Scrimba",
    "completed": "2025-04-21",
    "category": "frontend",
    "tags": [
      "Frontend"
    ],
    "image": "/img/Certificates/images/Build-Websites-with-Figma,-HTML,-CSS,-and-JavaScript-certificate.jpg",
    "secondaryImage": "/img/Rebit-cloud-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Build-Websites-with-Figma,-HTML,-CSS,-and-JavaScript-certificate.pdf",
    "summary": "Turned Figma designs into responsive websites with semantic HTML and CSS, working from the design specifications.",
    "descriptions": [],
    "skills": [
      "Figma basics for developers",
      "Reading and understanding design specs",
      "Semantic HTML structure",
      "CSS layout techniques",
      "Responsive design implementation",
      "Interactive elements with JavaScript",
      "Typography and color implementation",
      "Animation and transitions",
      "Cross-browser compatibility",
      "Professional workflow and collaboration"
    ],
    "featured": false
  },
  {
    "id": "12",
    "slug": "deploy-ai-apps-with-cloudflare",
    "title": "Deploy AI apps with Cloudflare",
    "provider": "Scrimba",
    "completed": "2025-10-17",
    "category": "ai-ml",
    "tags": [
      "AI / ML",
      "AI Agents"
    ],
    "image": "/img/Certificates/images/Deploy-AI-apps-with-Cloudflare-certificate.jpg",
    "secondaryImage": "/img/Enterprise-center-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Deploy-AI-apps-with-Cloudflare-certificate.pdf",
    "summary": "Learned to deploy AI applications on Cloudflare, using Workers to run code close to users.",
    "descriptions": [],
    "skills": [
      "Cloudflare Workers introduction",
      "Edge computing fundamentals",
      "AI model integration with Cloudflare",
      "Deployment best practices",
      "Performance optimization",
      "Monitoring and logging",
      "Security and authentication",
      "Cost optimization strategies",
      "Scaling AI applications",
      "Real-world deployment scenarios"
    ],
    "featured": false
  },
  {
    "id": "13",
    "slug": "flexbox-learn-css-flexbox",
    "title": "Learn Flexbox",
    "provider": "Scrimba",
    "completed": "2025-10-17",
    "category": "frontend",
    "tags": [
      "Frontend"
    ],
    "image": "/img/Certificates/images/Flexbox-TuLearn-CSS-Flexbox-certificate.jpg",
    "secondaryImage": "/img/Outer-Space-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Flexbox-TuLearn-CSS-Flexbox-certificate.pdf",
    "summary": "Worked through CSS Flexbox in depth, including alignment, wrapping, and growing and shrinking items in responsive layouts.",
    "descriptions": [],
    "skills": [
      "Flexbox container properties",
      "Flex item properties",
      "Alignment and justification",
      "Flex directions and wrapping",
      "Growing and shrinking items",
      "Ordering elements",
      "Responsive layouts with Flexbox",
      "Common patterns and solutions",
      "Combining with CSS Grid",
      "Best practices and performance"
    ],
    "featured": false
  },
  {
    "id": "14",
    "slug": "front-end-developer-interview-tips",
    "title": "Front-End Developer Interview Tips",
    "provider": "Scrimba",
    "completed": "2025-04-16",
    "category": "languages-tools",
    "tags": [
      "Tools & Langs"
    ],
    "image": "/img/Certificates/images/Front-End-Developer-Interview-Tips.jpg",
    "secondaryImage": "/img/Technical-Advising-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Front-End-Developer-Interview-Tips.pdf",
    "summary": "Prepared for front-end technical interviews, including common questions, coding challenges and explaining solutions clearly.",
    "descriptions": [],
    "skills": [
      "Common interview questions",
      "JavaScript coding challenges",
      "HTML and CSS deep dives",
      "React and framework questions",
      "Behavioral interview tips",
      "Problem-solving strategies",
      "Portfolio projects to showcase",
      "Salary negotiation tips",
      "Remote interview best practices",
      "Post-interview follow-up"
    ],
    "featured": false
  },
  {
    "id": "15",
    "slug": "intro-mistral-ai",
    "title": "Intro to Mistral AI",
    "provider": "Scrimba",
    "completed": "2025-08-27",
    "category": "ai-ml",
    "tags": [
      "AI / ML",
      "AI Agents"
    ],
    "image": "/img/Certificates/images/Intro-To-Mistral-AI.jpg",
    "secondaryImage": "/img/ai-1-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Intro-Mistral-AI.pdf",
    "summary": "Learned to build applications with Mistral AI's language models through its API, in a course created by Mistral AI and Scrimba.",
    "descriptions": [],
    "skills": [
      "Mistral AI basics",
      "API authentication and setup",
      "Making API requests",
      "Model parameters and options",
      "Token management",
      "Streaming responses",
      "Function calling",
      "Error handling",
      "Scrimba integration",
      "Production deployment"
    ],
    "featured": false
  },
  {
    "id": "16",
    "slug": "intro-to-ai-engineering",
    "title": "Intro to AI Engineering",
    "provider": "Scrimba",
    "completed": "2025-10-17",
    "category": "ai-ml",
    "tags": [
      "AI / ML",
      "AI Agents"
    ],
    "image": "/img/Certificates/images/Intro-to-AI-Engineering-certificate.jpg",
    "secondaryImage": "/img/ai-engineering-1-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Intro-to-AI-Engineering-certificate.pdf",
    "summary": "Learned the foundations of AI engineering by building web apps powered by large language models.",
    "descriptions": [],
    "skills": [
      "AI and machine learning basics",
      "Neural networks fundamentals",
      "Supervised and unsupervised learning",
      "Data preprocessing techniques",
      "Model training and evaluation",
      "Popular AI frameworks",
      "Natural language processing basics",
      "Computer vision introduction",
      "Ethics in AI",
      "Real-world AI applications"
    ],
    "featured": false
  },
  {
    "id": "17",
    "slug": "intro-to-claude-ai",
    "title": "Intro to Claude AI",
    "provider": "Scrimba",
    "completed": "2024-10-07",
    "category": "ai-ml",
    "tags": [
      "AI / ML",
      "AI Agents"
    ],
    "image": "/img/Certificates/images/Intro-To-Claude-AI-certificate.jpg",
    "secondaryImage": "/img/claude-ai-1-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Intro-To-Claude-AI-certificate.pdf",
    "summary": "Learned to work with Anthropic's Claude models through the API, including writing prompts and handling responses in an application.",
    "descriptions": [],
    "skills": [
      "Claude API basics",
      "Prompt engineering with Claude",
      "API authentication and setup",
      "Making API requests",
      "Context and token management",
      "Claude model capabilities",
      "Error handling and retry logic",
      "Real-time applications",
      "Integration patterns",
      "Best practices and optimization"
    ],
    "featured": false
  },
  {
    "id": "18",
    "slug": "intro-to-dall-e",
    "title": "Intro to Dall-E",
    "provider": "Scrimba",
    "completed": "2025-08-28",
    "category": "ai-ml",
    "tags": [
      "AI / ML"
    ],
    "image": "/img/Certificates/images/Intro-To-Dall-E-certificate.jpg",
    "secondaryImage": "/img/claude-ai-2-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Intro-To-Dall-E-certificate.pdf",
    "summary": "Used OpenAI's DALL-E and GPT-4 Vision APIs to create, edit and analyze images.",
    "descriptions": [],
    "skills": [
      "Dall-E API basics",
      "Authentication and setup",
      "Image generation API",
      "Prompt engineering for images",
      "Image editing and variations",
      "API integration",
      "Error handling",
      "Cost optimization",
      "Real-world applications",
      "Advanced techniques"
    ],
    "featured": false
  },
  {
    "id": "19",
    "slug": "intro-to-nestjs",
    "title": "Intro to NestJS",
    "provider": "Scrimba",
    "completed": "2025-10-30",
    "category": "backend",
    "tags": [
      "Backend & APIs"
    ],
    "image": "/img/Certificates/images/Intro-To-NestJS-certificate.jpg",
    "secondaryImage": "/img/nest-js-1-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Intro-To-NestJS-certificate.pdf",
    "summary": "Studied NestJS for structured server-side TypeScript, including modules, controllers, services and dependency injection.",
    "descriptions": [],
    "skills": [
      "NestJS project setup",
      "Controllers and routing",
      "Services and providers",
      "Modules and dependency injection",
      "Database integration",
      "Authentication and authorization",
      "Error handling",
      "Middleware and guards",
      "Testing strategies",
      "Deployment options"
    ],
    "featured": false
  },
  {
    "id": "20",
    "slug": "intro-to-supabase",
    "title": "Intro to Supabase",
    "provider": "Scrimba",
    "completed": "2025-05-18",
    "category": "backend",
    "tags": [
      "Backend & APIs",
      "Supabase"
    ],
    "image": "/img/Certificates/images/Intro-to-Supabase-certificate.jpg",
    "secondaryImage": "/img/database-1-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Intro-to-Supabase-certificate.pdf",
    "summary": "Studied Supabase as an application backend, including its PostgreSQL database, user authentication and real-time updates.",
    "descriptions": [],
    "skills": [
      "Supabase project setup",
      "Authentication and user management",
      "PostgreSQL database operations",
      "Real-time subscriptions",
      "File storage with Supabase",
      "Edge functions",
      "Security and policies",
      "API integration",
      "Performance optimization",
      "Deploying with Supabase"
    ],
    "featured": false
  },
  {
    "id": "22",
    "slug": "intro-to-vite",
    "title": "Intro to Vite",
    "provider": "Scrimba",
    "completed": "2025-04-21",
    "category": "languages-tools",
    "tags": [
      "Tools & Langs"
    ],
    "image": "/img/Certificates/images/Intro-to-Vite-certificate.jpg",
    "secondaryImage": "/img/vite-1-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Intro-to-Vite-certificate.pdf",
    "summary": "Studied Vite as a front-end build tool, including project setup, hot module replacement and production builds.",
    "descriptions": [],
    "skills": [
      "Vite project setup",
      "Hot module replacement HMR",
      "ES modules support",
      "Vue and React integration",
      "CSS preprocessing",
      "Static asset handling",
      "Build optimization",
      "Environment variables",
      "Plugin system",
      "Advanced configuration"
    ],
    "featured": false
  },
  {
    "id": "23",
    "slug": "introduction-to-es6-plus",
    "title": "Introduction to ES6+",
    "provider": "Scrimba",
    "completed": "2025-09-12",
    "category": "languages-tools",
    "tags": [
      "Tools & Langs"
    ],
    "image": "/img/Certificates/images/Introduction-to-ES6+-certificate.jpg",
    "secondaryImage": "/img/javascript-2-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Introduction-to-ES6+-certificate.pdf",
    "summary": "Covered the modern JavaScript features introduced from ES6 onward, including arrow functions, destructuring, modules and promises.",
    "descriptions": [],
    "skills": [
      "Arrow functions and this binding",
      "Destructuring assignment",
      "Template literals",
      "Classes and inheritance",
      "Promises and async/await",
      "Modules and imports",
      "Spread and rest operators",
      "Array and object methods",
      "Map, Set, and WeakMap",
      "Generators and iterators"
    ],
    "featured": false
  },
  {
    "id": "24",
    "slug": "learn-advanced-react",
    "title": "Learn Advanced React",
    "provider": "Scrimba",
    "completed": "2025-10-17",
    "category": "frontend",
    "tags": [
      "Frontend",
      "React"
    ],
    "image": "/img/Certificates/images/Learn-Advanced-React-certificate.jpg",
    "secondaryImage": "/img/javascript-1-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-Advanced-React-certification.pdf",
    "summary": "Completed a 13-hour advanced React course covering reusable component patterns, custom hooks, routing and performance.",
    "descriptions": [],
    "skills": [
      "Advanced hooks patterns",
      "Context API optimization",
      "State management solutions",
      "Performance profiling",
      "Code splitting and lazy loading",
      "Render optimization",
      "Error boundaries",
      "Concurrent features",
      "Advanced component patterns",
      "Testing advanced components"
    ],
    "featured": false
  },
  {
    "id": "25",
    "slug": "learn-basic-javascript",
    "title": "Learn Basic JavaScript",
    "provider": "Scrimba",
    "completed": "2025-10-17",
    "category": "languages-tools",
    "tags": [
      "Tools & Langs"
    ],
    "image": "/img/Certificates/images/Learn-Basic-JavaScript-certificate.jpg",
    "secondaryImage": "/img/javascript-1-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-Basic-JavaScript-certificate.pdf",
    "summary": "Covered the core of JavaScript: variables, data types, functions, control flow, arrays and objects.",
    "descriptions": [],
    "skills": [
      "Variables and data types",
      "Operators and expressions",
      "Control flow if/else and loops",
      "Functions and scope",
      "Arrays and objects",
      "DOM manipulation",
      "Event handling",
      "Debugging techniques",
      "Common patterns",
      "Best practices"
    ],
    "featured": false
  },
  {
    "id": "26",
    "slug": "learn-context-engineering",
    "title": "Learn Context Engineering",
    "provider": "Scrimba",
    "completed": "2026-01-15",
    "category": "ai-ml",
    "tags": [
      "AI / ML"
    ],
    "image": "/img/Certificates/images/Learn-Context-Engineering-certificate.jpg",
    "secondaryImage": "/img/reflections/context_engineering_ref.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-Context-Engineering-certificate.pdf",
    "summary": "Studied how to give AI models the right context, including structuring instructions and managing a limited context window.",
    "descriptions": [],
    "skills": [
      "Context fundamentals",
      "Prompt structure and design",
      "Token management",
      "Context window optimization",
      "Few-shot learning",
      "Role-playing and personas",
      "Chain-of-thought prompting",
      "Error correction strategies",
      "Testing and iteration",
      "Advanced techniques"
    ],
    "featured": true
  },
  {
    "id": "27",
    "slug": "learn-d3.js",
    "title": "Learn D3.js",
    "provider": "Scrimba",
    "completed": "2025-09-04",
    "category": "languages-tools",
    "tags": [
      "Tools & Langs",
      "D3.js"
    ],
    "image": "/img/Certificates/images/Learn-D3.js-certificate.jpg",
    "secondaryImage": "/img/d3-1-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-D3.js-certificate.pdf",
    "summary": "Learned to build data visualizations for the web with D3.js, using data joins, scales, axes and SVG.",
    "descriptions": [],
    "skills": [
      "D3.js fundamentals",
      "Selections and bindings",
      "Data joins",
      "Scales and axes",
      "Transitions and animations",
      "SVG and canvas",
      "Layout algorithms",
      "Interactive visualizations",
      "Performance optimization",
      "Advanced techniques"
    ],
    "featured": false
  },
  {
    "id": "28",
    "slug": "learn-express.js",
    "title": "Learn Express.js",
    "provider": "Scrimba",
    "completed": "2025-05-14",
    "category": "backend",
    "tags": [
      "Backend & APIs",
      "Node.js"
    ],
    "image": "/img/Certificates/images/Learn-Express.js-certificate.jpg",
    "secondaryImage": "/img/express-js-1-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-Express.js-certificate.pdf",
    "summary": "Studied Express.js for building web servers and REST APIs in Node.js, including routing, middleware and error handling.",
    "descriptions": [],
    "skills": [
      "Express.js fundamentals",
      "Routing and HTTP methods",
      "Middleware and request handling",
      "Template engines",
      "Static file serving",
      "RESTful API design",
      "Database integration",
      "Authentication",
      "Error handling",
      "Deployment"
    ],
    "featured": false
  },
  {
    "id": "29",
    "slug": "learn-firebase",
    "title": "Learn Firebase",
    "provider": "Scrimba",
    "completed": "2025-10-17",
    "category": "backend",
    "tags": [
      "Backend & APIs",
      "Firebase"
    ],
    "image": "/img/Certificates/images/Learn-Firebase-certificate.jpg",
    "secondaryImage": "/img/reflections/firebase_ref.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-Firebase-certificate.pdf",
    "summary": "Built web apps on Firebase with HTML, CSS and JavaScript, using its hosted authentication and database services.",
    "descriptions": [],
    "skills": [
      "Firebase project setup",
      "Realtime Database operations",
      "Firestore collections and documents",
      "User authentication",
      "Security rules",
      "File storage",
      "Cloud Functions",
      "Hosting and deployment",
      "Analytics and monitoring",
      "Scalability and optimization"
    ],
    "featured": false
  },
  {
    "id": "30",
    "slug": "learn-interactive-react",
    "title": "Learn Interactive React",
    "provider": "Scrimba",
    "completed": "2025-10-17",
    "category": "frontend",
    "tags": [
      "Frontend",
      "React"
    ],
    "image": "/img/Certificates/images/Learn-Interactive-React-certificate.jpg",
    "secondaryImage": "/img/javascript-1-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-Interactive-React-certificate.pdf",
    "summary": "Completed a 15-hour modern React course covering components, props, state, forms and side effects.",
    "descriptions": [],
    "skills": [
      "Event handling in React",
      "Form handling and validation",
      "State management strategies",
      "Controlled components",
      "User input processing",
      "Real-time updates",
      "Animations and transitions",
      "Gesture handling",
      "Accessibility for interactivity",
      "Performance optimization"
    ],
    "featured": false
  },
  {
    "id": "31",
    "slug": "learn-javascript",
    "title": "Learn JavaScript",
    "provider": "Scrimba",
    "completed": "2025-04-25",
    "category": "languages-tools",
    "tags": [
      "Tools & Langs"
    ],
    "image": "/img/Certificates/images/Learn-JavaScript-certificate.jpg",
    "secondaryImage": "/img/javascript-2-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-JavaScript-certificate.pdf",
    "summary": "Completed a 9-hour JavaScript course, building interactive browser projects from the fundamentals up.",
    "descriptions": [],
    "skills": [
      "Closures and scope chains",
      "Prototypes and inheritance",
      "Event loop and timing",
      "Promises and async/await",
      "Higher-order functions",
      "Design patterns",
      "Error handling",
      "Performance optimization",
      "Memory management",
      "Best practices"
    ],
    "featured": false
  },
  {
    "id": "32",
    "slug": "learn-markdown",
    "title": "Learn Markdown",
    "provider": "Scrimba",
    "completed": "2026-01-13",
    "category": "languages-tools",
    "tags": [
      "Tools & Langs"
    ],
    "image": "/img/Certificates/images/Learn-Markdown-certificate.jpg",
    "secondaryImage": "/img/reflections/markdown_ref.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-Markdown-certificate.pdf",
    "summary": "Covered Markdown essentials, including headings, lists, links, images, tables and code blocks, while starting a blog.",
    "descriptions": [],
    "skills": [
      "Markdown basics",
      "Headings and hierarchy",
      "Text formatting",
      "Lists and indentation",
      "Links and images",
      "Code blocks",
      "Tables and alignment",
      "Extensions and variants",
      "Best practices",
      "Tools and editors"
    ],
    "featured": false
  },
  {
    "id": "33",
    "slug": "learn-modern-javascript",
    "title": "Learn Modern JavaScript",
    "provider": "Scrimba",
    "completed": "2025-09-15",
    "category": "languages-tools",
    "tags": [
      "Tools & Langs"
    ],
    "image": "/img/Certificates/images/Learn-Modern-JavaScript-certificate.jpg",
    "secondaryImage": "/img/javascript-1-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-Modern-JavaScript-certificate.pdf",
    "summary": "Updated core JavaScript skills with current language features and development practices.",
    "descriptions": [],
    "skills": [
      "ES6 modules and bundlers",
      "Build tools and task runners",
      "Package management",
      "Testing frameworks",
      "Linting and formatting",
      "Development environment setup",
      "Performance monitoring",
      "Security best practices",
      "Framework ecosystem",
      "Continuous integration"
    ],
    "featured": false
  },
  {
    "id": "34",
    "slug": "learn-next.js",
    "title": "Learn Next.js",
    "provider": "Scrimba",
    "completed": "2025-05-13",
    "category": "fullstack",
    "tags": [
      "Fullstack",
      "Next.js"
    ],
    "image": "/img/Certificates/images/Learn-Next.js-certificate.jpg",
    "secondaryImage": "/img/reflections/nextjs_ref.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-Next.js-certificate.pdf",
    "summary": "Studied Next.js for full-stack React applications, including file-based routing, server rendering and data fetching.",
    "descriptions": [],
    "skills": [
      "Next.js project setup",
      "File-based routing",
      "Server-side rendering SSR",
      "Static site generation SSG",
      "Incremental static regeneration",
      "API routes",
      "Data fetching patterns",
      "Image optimization",
      "Deployment strategies",
      "Performance optimization"
    ],
    "featured": false
  },
  {
    "id": "35",
    "slug": "learn-node.js",
    "title": "Learn Node.js",
    "provider": "Scrimba",
    "completed": "2025-05-11",
    "category": "backend",
    "tags": [
      "Backend & APIs",
      "Node.js"
    ],
    "image": "/img/Certificates/images/Learn-Node.js-certificate.jpg",
    "secondaryImage": "/img/express-js-1-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-Node.js-certificate.pdf",
    "summary": "Studied server-side JavaScript with Node.js, including core modules, the file system, streams and HTTP servers.",
    "descriptions": [],
    "skills": [
      "Node.js fundamentals",
      "Core modules and APIs",
      "File system operations",
      "Streams and buffers",
      "Event emitters",
      "Asynchronous programming",
      "Error handling",
      "Process management",
      "Package management",
      "Performance and optimization"
    ],
    "featured": false
  },
  {
    "id": "36",
    "slug": "learn-rag",
    "title": "Learn RAG",
    "provider": "Scrimba",
    "completed": "2025-10-17",
    "category": "ai-ml",
    "tags": [
      "AI / ML"
    ],
    "image": "/img/Certificates/images/Learn-RAG-certificate.jpg",
    "secondaryImage": "/img/reflections/rag_system_ref.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-RAG-certificate.pdf",
    "summary": "Studied retrieval-augmented generation, using embeddings and vector search to ground AI answers in real source material.",
    "descriptions": [],
    "skills": [
      "RAG fundamentals",
      "Vector embeddings",
      "Vector databases",
      "Semantic search",
      "Retrieval strategies",
      "Prompt augmentation",
      "Ranking and reranking",
      "Evaluation metrics",
      "Integration patterns",
      "Advanced RAG techniques"
    ],
    "featured": false
  },
  {
    "id": "37",
    "slug": "learn-react-hooks-by-building-tic-tac-toe",
    "title": "Learn React Hooks by building Tic Tac Toe",
    "provider": "Scrimba",
    "completed": "2025-09-10",
    "category": "frontend",
    "tags": [
      "Frontend",
      "React"
    ],
    "image": "/img/Certificates/images/Learn-React-Hooks-certificate.jpg",
    "secondaryImage": "/img/reflections/react_hooks_ref.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-React-Hooks-certificate.pdf",
    "summary": "Built a Tic Tac Toe game in React, using hooks to manage game state and turns.",
    "descriptions": [],
    "skills": [
      "useState hook",
      "useEffect hook",
      "useContext hook",
      "Custom hooks creation",
      "useReducer hook",
      "useCallback and useMemo",
      "useRef hook",
      "Game logic implementation",
      "State management patterns",
      "Performance optimization"
    ],
    "featured": false
  },
  {
    "id": "38",
    "slug": "learn-react-styled-components",
    "title": "Learn React Styled Components",
    "provider": "Scrimba",
    "completed": "2025-09-04",
    "category": "frontend",
    "tags": [
      "Frontend",
      "React"
    ],
    "image": "/img/Certificates/images/Learn-React-Styled-Components-certificate.jpg",
    "secondaryImage": "/img/reflections/ui_design_ref.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-React-Styled-Components-certificate.pdf",
    "summary": "Styled a React project with styled-components, including dynamic styles, shared themes and reusable styled elements.",
    "descriptions": [],
    "skills": [
      "Styled-components basics",
      "Component styling",
      "Dynamic styling",
      "Props and styling",
      "Theming support",
      "Global styles",
      "Extending styles",
      "Animation with styled-components",
      "Performance optimization",
      "Best practices"
    ],
    "featured": false
  },
  {
    "id": "39",
    "slug": "learn-svelte-js",
    "title": "Learn Svelte JS",
    "provider": "Scrimba",
    "completed": "2025-10-17",
    "category": "frontend",
    "tags": [
      "Frontend",
      "Svelte"
    ],
    "image": "/img/Certificates/images/Learn-Svelte-JS-certificate-.jpg",
    "secondaryImage": "/img/reflections/svelte_js_ref.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-Svelte-JS-certificate-.pdf",
    "summary": "Learned Svelte by building a chatbot, using reactive state, components and event handling.",
    "descriptions": [],
    "skills": [
      "Svelte basics",
      "Reactive variables",
      "Component state",
      "Event handling",
      "Conditional rendering",
      "Loops and iteration",
      "Props and communication",
      "Lifecycle methods",
      "Animation and transitions",
      "Building complete applications"
    ],
    "featured": false
  },
  {
    "id": "40",
    "slug": "learn-tailwind-css",
    "title": "Learn Tailwind CSS",
    "provider": "Scrimba",
    "completed": "2025-06-17",
    "category": "ai-ml",
    "tags": [
      "AI / ML",
      "AI Agents",
      "Tailwind CSS"
    ],
    "image": "/img/Certificates/images/Learn-Tailwind-CSS-certificate.jpg",
    "secondaryImage": "/img/reflections/tailwind_css_ref.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-Tailwind-CSS-certificate.pdf",
    "summary": "Learned Tailwind CSS's utility-first approach to building and customizing responsive interfaces. This portfolio is styled with it.",
    "descriptions": [],
    "skills": [
      "Tailwind CSS basics",
      "Utility-first approach",
      "Responsive design",
      "Color systems",
      "Spacing and sizing",
      "Typography utilities",
      "Layout components",
      "Customization",
      "Optimization techniques",
      "Building with Tailwind"
    ],
    "featured": false
  },
  {
    "id": "41",
    "slug": "learn-to-build-a-mobile-app-with-firebase",
    "title": "Learn To Build A Mobile App with Firebase",
    "provider": "Scrimba",
    "completed": "2025-10-17",
    "category": "fullstack",
    "tags": [
      "Fullstack",
      "Firebase"
    ],
    "image": "/img/Certificates/images/Learn-To-Build-A-Mobile-App-with-Firebase-certificate.jpg",
    "secondaryImage": "/img/reflections/firebase_ref.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-To-Build-A-Mobile-App-with-Firebase-certificate.pdf",
    "summary": "Built a mobile web app backed by Firebase, with data that stays in sync in real time.",
    "descriptions": [],
    "skills": [
      "Firebase setup and configuration",
      "Authentication methods",
      "Cloud Firestore fundamentals",
      "Real-time data synchronization",
      "Cloud Storage integration",
      "Security rules",
      "Hosting and deployment",
      "Functions and triggers",
      "Performance optimization",
      "Building complete mobile apps"
    ],
    "featured": false
  },
  {
    "id": "42",
    "slug": "learn-to-code-with-ai",
    "title": "Learn to Code with AI",
    "provider": "Scrimba",
    "completed": "2025-09-01",
    "category": "ai-ml",
    "tags": [
      "AI / ML",
      "AI Agents"
    ],
    "image": "/img/Certificates/images/Learn-to-Code-with-AI-certificate.jpg",
    "secondaryImage": "/img/ai-agent-1-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-to-Code-with-AI-certificate.pdf",
    "summary": "Learned to use AI assistants such as ChatGPT as a coding partner for generating, understanding and debugging code.",
    "descriptions": [],
    "skills": [
      "AI tools overview",
      "Effective prompting techniques",
      "Code generation with AI",
      "Debugging with AI assistance",
      "Learning with AI tutors",
      "AI for documentation",
      "Collaborative development with AI",
      "Ethical AI usage",
      "Limitations and best practices",
      "Building with AI-assisted development"
    ],
    "featured": false
  },
  {
    "id": "43",
    "slug": "learn-typescript",
    "title": "Learn TypeScript",
    "provider": "Scrimba",
    "completed": "2025-09-17",
    "category": "languages-tools",
    "tags": [
      "Tools & Langs",
      "TypeScript"
    ],
    "image": "/img/Certificates/images/Learn-TypeScript-certificate.jpg",
    "secondaryImage": "/img/typescript-1-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-TypeScript-certificate.pdf",
    "summary": "Learned to use TypeScript to catch errors before code runs, including type annotations, custom types, unions and generics.",
    "descriptions": [],
    "skills": [
      "TypeScript basics",
      "Type annotations",
      "Interfaces and types",
      "Generics",
      "Classes and inheritance",
      "Enums and unions",
      "Decorators",
      "Module system",
      "Advanced type patterns",
      "Building with TypeScript"
    ],
    "featured": true
  },
  {
    "id": "44",
    "slug": "learn-ui-design",
    "title": "Learn UI Design",
    "provider": "Scrimba",
    "completed": "2025-06-05",
    "category": "frontend",
    "tags": [
      "Frontend"
    ],
    "image": "/img/Certificates/images/Learn-UI-Design-certificate.jpg",
    "secondaryImage": "/img/reflections/ui_design_ref.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-UI-Design-certificate.pdf",
    "summary": "Completed an 8-hour UI design course applying color, typography, spacing and layout principles in HTML and CSS.",
    "descriptions": [],
    "skills": [
      "Design fundamentals",
      "Color theory and palettes",
      "Typography in UI",
      "Layout and grids",
      "Component design",
      "Accessibility in design",
      "Design systems",
      "Prototyping",
      "User feedback and iteration",
      "Building design portfolios"
    ],
    "featured": false
  },
  {
    "id": "45",
    "slug": "learn-unit-testing",
    "title": "Learn Unit Testing",
    "provider": "Scrimba",
    "completed": "2025-08-28",
    "category": "languages-tools",
    "tags": [
      "Tools & Langs",
      "Unit Testing"
    ],
    "image": "/img/Certificates/images/Learn-Unit-Testing-certificate.jpg",
    "secondaryImage": "/img/reflections/unit_testing_ref.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-Unit-Testing-certificate.pdf",
    "summary": "Learned to write unit tests alongside code, covering test-driven development and choosing what to test.",
    "descriptions": [],
    "skills": [
      "Unit testing fundamentals",
      "Test frameworks and tools",
      "Writing effective tests",
      "Mocking and stubbing",
      "Test-driven development",
      "Code coverage",
      "Async testing",
      "Integration testing",
      "Testing best practices",
      "Continuous integration testing"
    ],
    "featured": false
  },
  {
    "id": "46",
    "slug": "learn-vue",
    "title": "Learn Vue",
    "provider": "Scrimba",
    "completed": "2025-10-17",
    "category": "frontend",
    "tags": [
      "Frontend",
      "Vue"
    ],
    "image": "/img/Certificates/images/Learn-Vue-certificate.jpg",
    "secondaryImage": "/img/reflections/vue_js_ref.jpg",
    "pdf": "/img/Certificates/pdfs/Learn-Vue-certificate.pdf",
    "summary": "Studied Vue.js for building user interfaces, including reactive data, components, events and conditional rendering.",
    "descriptions": [],
    "skills": [
      "Vue basics and setup",
      "Reactive data binding",
      "Components and composition",
      "Event handling",
      "Form handling",
      "Conditional rendering",
      "List rendering",
      "Lifecycle hooks",
      "Vuex state management",
      "Building complete applications"
    ],
    "featured": false
  },
  {
    "id": "48",
    "slug": "openai-s-assistants-api",
    "title": "OpenAI's Assistants API",
    "provider": "Scrimba",
    "completed": "2025-09-10",
    "category": "ai-ml",
    "tags": [
      "AI / ML",
      "AI Agents"
    ],
    "image": "/img/Certificates/images/Free-OpenAI's-Assistants-API-certificate.jpg",
    "secondaryImage": "/img/ai-1-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Free-OpenAI's-Assistants-API-certificate.pdf",
    "summary": "Learned to build AI assistants with OpenAI's Assistants API, including managing conversations and retrieving information from files.",
    "descriptions": [],
    "skills": [
      "Assistants API basics",
      "Creating and managing assistants",
      "Thread and message management",
      "Function calling capabilities",
      "Retrieval and knowledge bases",
      "Building conversational interfaces",
      "Error handling and edge cases",
      "Integration with applications",
      "Performance optimization",
      "Real-world use cases"
    ],
    "featured": false
  },
  {
    "id": "49",
    "slug": "prompt-engineering-for-web-developers",
    "title": "Prompt Engineering For Web Developers",
    "provider": "Scrimba",
    "completed": "2025-09-03",
    "category": "ai-ml",
    "tags": [
      "AI / ML"
    ],
    "image": "/img/Certificates/images/Prompt-Engineering-For-Web-Developers-certificate.jpg",
    "secondaryImage": "/img/claude-ai-1-3096.jpg",
    "pdf": "/img/Certificates/pdfs/Prompt-Engineering-For-Web-Developers-certificate.pdf",
    "summary": "Learned to write prompts that produce useful results in web development, from generating code to debugging and documentation.",
    "descriptions": [],
    "skills": [
      "Prompt engineering fundamentals",
      "Crafting effective prompts",
      "Code generation techniques",
      "Debugging with AI",
      "Architectural guidance from AI",
      "Testing with AI assistance",
      "Documentation generation",
      "Performance optimization prompts",
      "Security and best practices",
      "Advanced prompt patterns"
    ],
    "featured": false
  }
];

export type Certification = CertificationEntry & { categoryLabel: string; path: string };

export const certifications: Certification[] = entries.map((entry) => ({
  ...entry,
  categoryLabel: certificationCategories.find((category) => category.id === entry.category)!.label,
  path: `/certifications/${entry.slug}`,
}));

export const featuredCertifications = certifications.filter((cert) => cert.featured);

const years = certifications.map((cert) => cert.completed.slice(0, 4)).sort();

/** The span of completion years, e.g. "2024–2026". */
export const certificationYears = [...new Set([years[0], years[years.length - 1]])].join('–');

// Addresses of removed entries, so existing links still land somewhere useful.
const retiredSlugs: Record<string, string> = {
  learnmarkdown: 'learn-markdown',
  'intro-to-typescript': 'learn-typescript',
};

export function findCertification(slug: string | undefined) {
  return findWithNeighbours(certifications, retiredSlugs[slug ?? ''] ?? slug);
}
