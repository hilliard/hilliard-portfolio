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
      "HTML, CSS and JavaScript",
      "React",
      "TypeScript",
      "Node.js and Express APIs",
      "SQL and Supabase",
      "Next.js",
      "Authentication",
      "Testing",
      "AI engineering basics"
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
      "HTML and CSS",
      "JavaScript",
      "Responsive design",
      "Accessible development",
      "Working with APIs",
      "Git branches and code reviews",
      "UI design",
      "React",
      "Advanced React patterns"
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
      "Generative AI APIs",
      "Prompting and structured output",
      "Open-source models with Hugging Face",
      "Embeddings and vector databases",
      "Retrieval-augmented generation (RAG)",
      "AI agents and tool calling",
      "Deploying AI apps"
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
      "AI Strategy",
      "UCCS"
    ],
    "image": "/img/Certificates/images/UCCS-AI-Certificate.zdoc(Hilliard-M.-Scott).jpg",
    "secondaryImage": "/img/UCCS-building-480.jpg",
    "pdf": "/img/Certificates/pdfs/UCCS-AI-Certificate.zdoc(Hilliard-M.-Scott).pdf",
    "summary": "Completed an eight-module University of Colorado Colorado Springs program on applying AI in business, managing its risks and leading its adoption.",
    "descriptions": [
      "Also served as an Advisory Member of the certificate program, reviewing course material and advising instructors and students."
    ],
    "skills": [
      "AI strategy for business",
      "AI's impact on jobs and industries",
      "Generative AI",
      "Bias, ethics and responsible use",
      "AI security and risk",
      "Measuring return on AI",
      "Change management and AI adoption"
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
      "Astro project setup",
      "Reusable components",
      "Slots",
      "Scoped and shared styles",
      "JSON data",
      "Markdown and frontmatter",
      "Routing",
      "Deployment"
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
      "MCP architecture",
      "Building an MCP server",
      "Defining tools",
      "Exposing resources",
      "MCP clients",
      "Transports",
      "Local and remote servers"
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
      "Tool definitions",
      "Agent loops",
      "Tool parameters",
      "Handling tool calls and failures",
      "Model memory",
      "Managing agent conversations"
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
      "Semantic page structure",
      "CSS custom properties",
      "Responsive navigation",
      "Portfolio layouts",
      "Font Awesome icons",
      "DigitalOcean deployment"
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
      "Design systems",
      "Utility classes",
      "Responsive typography",
      "CSS Grid",
      "Responsive navigation",
      "Accessible tabs",
      "Keyboard navigation",
      "Skip links",
      "The picture element"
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
      "React components",
      "useState",
      "Fetching API data",
      "Form input",
      "Rendering lists",
      "Card layouts"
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
      "Controlled components",
      "Refs and forwarding refs",
      "useReducer",
      "Custom hooks",
      "Compound components",
      "Context API"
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
      "Working from Figma designs",
      "Semantic HTML",
      "Mobile-first CSS",
      "Responsive layouts",
      "Interactive navigation",
      "Netlify deployment"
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
      "Cloudflare Workers",
      "Connecting to the OpenAI API",
      "CORS and preflight requests",
      "AI Gateway",
      "Error handling",
      "Cloudflare Pages",
      "Custom domains"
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
      "Main and cross axes",
      "justify-content and align-items",
      "Wrapping",
      "Grow, shrink and basis",
      "Item order",
      "Responsive navigation",
      "Image grids"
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
    "summary": "Prepared for front-end interviews, including common JavaScript, CSS and Git questions, and presenting work on GitHub and LinkedIn.",
    "descriptions": [],
    "skills": [
      "JavaScript interview questions",
      "CSS interview questions",
      "Git fundamentals",
      "Agile and Scrum",
      "GitHub and LinkedIn profiles",
      "Job search strategy"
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
      "Chat completions API",
      "Embeddings",
      "Splitting text into chunks",
      "Vector databases",
      "Retrieval-augmented generation (RAG)",
      "Function calling",
      "Running models locally with Ollama"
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
      "LLM API requests",
      "System messages",
      "Few-shot prompting",
      "Tokens and context windows",
      "Streaming responses",
      "Structured outputs",
      "Error handling",
      "Securing API calls on a backend"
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
      "Claude API setup",
      "Prompt engineering",
      "Text summarization",
      "Image input",
      "Error handling",
      "Cloudflare deployment"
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
      "Image generation",
      "Prompting for images",
      "Image size, quality and style",
      "Editing images",
      "Image variations",
      "GPT-4 with Vision"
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
      "Modules and decorators",
      "Controllers",
      "Services",
      "REST endpoints",
      "Exception handling",
      "Pipes for validation",
      "Guards"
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
      "Database schema design",
      "Queries and aggregates",
      "Realtime subscriptions",
      "User authentication",
      "Sessions and JWTs",
      "Row Level Security",
      "Database triggers"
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
      "React project setup",
      "Static assets",
      "Environment variables",
      "TypeScript with Vite",
      "Production builds",
      "Configuration",
      "Plugins"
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
      "Template literals",
      "Destructuring",
      "Spread and rest operators",
      "Arrow functions",
      "Modules",
      "Classes",
      "Promises and async/await",
      "Fetch"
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
      "Compound components",
      "Context API",
      "Render props",
      "Custom hooks",
      "React Router",
      "Measuring performance",
      "Code splitting",
      "Memoization"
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
      "Operators",
      "Strings",
      "Arrays",
      "Objects",
      "Functions and scope",
      "Control flow"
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
      "System prompts",
      "Context window management",
      "Summarizing context",
      "Vercel AI SDK",
      "OpenRouter"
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
      "Selections",
      "Loading and binding data",
      "Scales",
      "Axes",
      "SVG elements",
      "Bar, line and pie charts"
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
      "Routing",
      "Path and query parameters",
      "Middleware",
      "SQLite",
      "Password hashing",
      "Session authentication",
      "File uploads"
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
      "Email and Google sign-in",
      "Cloud Firestore",
      "Realtime updates",
      "Security rules",
      "Queries and filters"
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
      "JSX",
      "Components and props",
      "State",
      "Forms",
      "Conditional rendering",
      "Side effects with useEffect",
      "Working with APIs"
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
      "Variables and functions",
      "Conditionals",
      "Arrays and objects",
      "Loops",
      "DOM manipulation",
      "Event listeners",
      "Local storage",
      "Chrome extensions"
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
      "Headings and paragraphs",
      "Text formatting",
      "Lists",
      "Links and images",
      "Code blocks",
      "Tables",
      "Task lists"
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
    "summary": "Worked through freeCodeCamp's ES6 curriculum, including arrow functions, destructuring, template literals, classes and modules.",
    "descriptions": [],
    "skills": [
      "let and const",
      "Arrow functions",
      "Default, rest and spread parameters",
      "Destructuring",
      "Template literals",
      "Classes, getters and setters",
      "Import and export"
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
      "File-based routing",
      "Dynamic routes",
      "Layouts",
      "Client and server components",
      "Image and font optimization",
      "Data fetching",
      "Search parameters"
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
    "summary": "Studied server-side JavaScript with Node.js, building REST APIs with its HTTP, file system and path modules.",
    "descriptions": [],
    "skills": [
      "HTTP module",
      "REST APIs",
      "Routing",
      "Path and query parameters",
      "File system and path modules",
      "CORS",
      "Input sanitization",
      "Server-Sent Events"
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
      "Embeddings",
      "Vector databases",
      "Semantic search",
      "Splitting text into chunks",
      "Generating answers from retrieved text",
      "Error handling"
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
      "useState",
      "Components and props",
      "Click handling",
      "Game logic",
      "Move history"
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
    "summary": "Styled a React project with styled-components, including styling through props, extending styles, nesting and animations.",
    "descriptions": [],
    "skills": [
      "Styled-components setup",
      "Styling through props",
      "Extending styles",
      "Polymorphic components",
      "Conditional styles",
      "Nesting",
      "Animations"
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
      "Components",
      "Slots",
      "Templating",
      "Event handling",
      "Event dispatching",
      "Reactivity",
      "Binding"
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
      "Utility classes",
      "Sizing and spacing",
      "Typography",
      "Flexbox layouts",
      "State modifiers",
      "Responsive design"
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
      "Firebase Realtime Database",
      "Security rules",
      "Realtime updates",
      "DOM manipulation",
      "Mobile-friendly layout",
      "Web application manifest",
      "Netlify deployment"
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
      "Building with ChatGPT",
      "Debugging with AI",
      "Improving code with feedback",
      "Chrome extensions",
      "GitHub and Netlify deployment",
      "Firebase"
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
      "Custom and literal types",
      "Unions and narrowing",
      "Utility types",
      "Generics",
      "Typing React components",
      "Typing Express servers"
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
      "White space and alignment",
      "Contrast and scale",
      "Typography",
      "Color",
      "Visual hierarchy",
      "Mobile-first layouts",
      "Responsive navigation"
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
    "summary": "Learned unit testing in JavaScript with Jasmine, including organizing tests, preparing test data, spies and mocks.",
    "descriptions": [],
    "skills": [
      "Jasmine setup",
      "Structuring tests",
      "Grouping tests",
      "Setup with beforeEach",
      "Spies",
      "Mocks",
      "Matchers"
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
      "Vue components",
      "Reactivity",
      "Template syntax",
      "Event handling",
      "Conditional and list rendering",
      "Computed properties",
      "v-model bindings"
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
      "Creating assistants",
      "Threads and messages",
      "Runs",
      "Knowledge retrieval",
      "Movie chatbot project"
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
      "Breaking tasks into steps",
      "Iterating on prompts",
      "Role-based prompting",
      "Prompting with examples",
      "Generating code",
      "Edge cases and test cases",
      "Debugging",
      "Documenting code"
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
