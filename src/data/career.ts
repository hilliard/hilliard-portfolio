import { findWithNeighbours } from './collection.ts';

export const careerDomains = [
  { id: 'all', label: 'All Experience' },
  { id: 'cloud-ai-web', label: 'Cloud, AI & Web Architecture' },
  { id: 'enterprise-storage', label: 'Enterprise Storage & Hardware' },
  { id: 'aerospace-specialized', label: 'Aerospace & Mission-Critical' },
  { id: 'athletics-music-community', label: 'Athletics, Coaching & Music' },
] as const;

interface CareerEntry {
  id: string;
  slug: string;
  title: string;
  role: string;
  company: string;
  location?: string;
  /** Years as shown to visitors, e.g. "1996–2000" or "2006–Present". */
  period?: string;
  domain: Exclude<(typeof careerDomains)[number]['id'], 'all'>;
  tags: string[];
  image: string;
  heroImage?: string;
  patent?: {
    number: string;
    title: string;
    year: string;
    image?: string;
  };
  summary: string;
  contentTitle: string;
  content: string[];
  achievements?: string[];
  /** Featured jobs all appear on the home page. */
  featured?: boolean;
  coFounded?: boolean;
}

// To add a job, add an entry here. Order here is display order;
// counts, labels and links are all worked out below.
const entries: CareerEntry[] = [
  // 1. GoldTending
  {
    id: "01",
    slug: "goldtending",
    title: "GoldTending Incorporated",
    role: "Founder & Chief Technical Advisor",
    company: "GoldTending Incorporated",
    location: "Westminster, CO",
    period: "2006–Present",
    domain: "cloud-ai-web",
    tags: ["AI Architecture", "System Design", "Cloud Systems", "Astro", "Fullstack", "Leadership"],
    image: "/img/Gold-Question-480.jpg",
    heroImage: "/img/Technical-Advising-3096.jpg",
    summary: "Founded GoldTending Incorporated with a philosophy to think differently, build resilient software and hardware systems, and add immense value wherever technology meets real-world challenges.",
    contentTitle: "Thinking Differently, Building Resilient Technology",
    content: [
      "GoldTending Incorporated was established as the crucible for my software engineering philosophy, specialized technical advising, and advanced architecture initiatives.",
      "My mission through GoldTending is to bridge the gap between deep hardware fundamentals and modern cloud/AI systems. We design architectures that prioritize reliability, clean abstractions, high testability, and real-world efficiency.",
      "Whether architecting full-stack web applications, orchestrating AI model integrations, or advising growing engineering teams, GoldTending represents a commitment to craftsmanship, integrity, and relentless problem-solving."
    ],
    achievements: [
      "Architected and deployed full-stack web and cloud platforms utilizing modern TypeScript, Astro, and edge infrastructure.",
      "Developed context-aware AI agent workflows and Model Context Protocol (MCP) integrations for automated workflows.",
      "Delivered strategic advisory on hardware-software co-design, reliability engineering, and QA automation."
    ],
    featured: true
  },

  // 2. Trimble (SketchUp)
  {
    id: "02",
    slug: "sketchup",
    title: "SketchUp (Trimble)",
    role: "Sr. QA Engineer & Team Lead",
    company: "SketchUp (Trimble)",
    location: "Boulder, CO",
    period: "2017–2024",
    domain: "cloud-ai-web",
    tags: ["SketchUp", "Ruby API", "3D Graphics", "Test Automation", "Agile Leadership"],
    image: "/img/SketchUp-tablet-480.jpg",
    heroImage: "/img/SketchUp-extensibility-3096.jpg",
    summary: "Led QA and extensibility test engineering for SketchUp at Trimble, the world's most widely used 3D modeling tool, overseeing Ruby API integrations and 3D web platforms.",
    contentTitle: "Scaling 3D Extensibility & Developer Ecosystems",
    content: [
      "Led the Extensibility and QA engineering efforts for SketchUp at Trimble, ensuring that third-party developers, architects, and designers had a rock-solid platform for 3D modeling extensions.",
      "Managed test automation frameworks for the SketchUp Ruby API, 3D Warehouse, and cross-platform desktop/web engines.",
      "Bridged communication between core C++ rendering engineers, product designers, and global developer partners to improve release quality for users worldwide."
    ],
    achievements: [
      "Architected automated API testing matrices for the SketchUp Ruby Extensibility platform.",
      "Led agile QA sprints that reduced regressions and improved release quality across desktop and web applications.",
      "Collaborated on 3D geometry engine validation and cloud-connected collaboration tools."
    ],
    featured: true
  },

  // 3. World Bank
  {
    id: "03",
    slug: "worldbank",
    title: "World Bank — Nile Basin Initiative",
    role: "System Architect & Database Consultant",
    company: "World Bank",
    location: "Addis Ababa, Ethiopia",
    period: "2011–2014",
    domain: "aerospace-specialized",
    tags: ["World Bank", "System Architecture", "Hydrological Modeling", "Databases", "International"],
    image: "/img/Me-In-Ethiopia-480.jpg",
    heroImage: "/img/Nile-River-Pictures-Blue-3096.jpg",
    summary: "Served as lead system architect and database consultant in Addis Ababa, Ethiopia, for the World Bank's Nile Basin Decision Support System (DSS), managing trans-boundary water resource analytics across 10 nations.",
    contentTitle: "Trans-boundary Water Resource Decision Support for 10 Nations",
    content: [
      "Deployed to Addis Ababa, Ethiopia, to architect the core database and analytical systems for the Nile Basin Initiative Decision Support System (DSS), funded by the World Bank.",
      "The Nile Basin DSS is a multi-criteria spatial decision support platform used by 10 riparian countries to model river basin hydrology, optimize dam operations, evaluate agricultural irrigation impact, and foster international cooperation.",
      "Architected high-reliability relational data models, GIS integration schemas, and simulation data pipelines to improve the accuracy of cross-border hydrological planning."
    ],
    achievements: [
      "Architected the multi-tiered database infrastructure for international hydrological simulation models.",
      "Collaborated with international government representatives, scientists, and environmental engineers across Africa and Europe.",
      "Ensured rigorous data integrity and high availability for mission-critical environmental forecasting."
    ],
    featured: true
  },

  // 4. ClickBank
  {
    id: "04",
    slug: "clickbank",
    title: "ClickBank E-Commerce",
    role: "QA Manager / Team Lead (Agile)",
    company: "ClickBank",
    location: "Broomfield, CO",
    period: "2013–2017",
    domain: "cloud-ai-web",
    tags: ["E-Commerce", "High-Volume FinTech", "Agile QA", "PCI Compliance", "CI/CD"],
    image: "/img/Data-Center-numbers-480.jpg",
    heroImage: "/img/Enterprise-center-3096.jpg",
    summary: "Led Agile QA teams managing high-volume payment processing, fraud prevention pipelines, and transactional e-commerce infrastructure.",
    contentTitle: "High-Throughput FinTech & Mission-Critical Transaction Quality",
    content: [
      "Managed the Quality Assurance team at ClickBank, overseeing quality for a high-volume e-commerce and affiliate marketing platform.",
      "Championed Agile testing methodologies, CI/CD pipeline integration, and automated regression testing across complex billing engines, payment gateways, and fraud detection algorithms.",
      "Improved the performance and quality of the payment platform, with a focus on data security and PCI-DSS requirements."
    ],
    achievements: [
      "Transformed QA processes into a high-velocity automated Agile testing organization.",
      "Improved product quality through automated integration testing.",
      "Improved the performance and reliability of payment processing."
    ],
    featured: true
  },

  // 5. Rebit
  {
    id: "05",
    slug: "rebit",
    title: "Rebit Incorporated",
    role: "Director IT / QA, Co-Founder",
    coFounded: true,
    company: "Rebit Incorporated",
    location: "Longmont, CO",
    period: "2007–2013",
    domain: "enterprise-storage",
    tags: ["Cloud Backup", "Continuous Data Protection", "Co-Founder", "Disaster Recovery"],
    image: "/img/Rebit-storage-480.jpg",
    heroImage: "/img/Rebit-cloud-3096.jpg",
    summary: "Co-founded Rebit to deliver revolutionary zero-click continuous data protection (CDP) and cloud backup software for consumers and enterprises.",
    contentTitle: "Zero-Configuration Continuous Data Protection & Cloud Backup",
    content: [
      "Co-founded Rebit Inc. to solve the epidemic of unbacked-up data. We invented 'ridiculously simple' continuous data protection software that automatically backs up every change in real time.",
      "Directed both the IT enterprise backbone and QA engineering organizations, orchestrating comprehensive disk driver testing, snapshot recovery testing, and cloud synchronization.",
      "Built multi-terabyte virtualized test farms simulating millions of real-world file system modifications and hard drive failures."
    ],
    achievements: [
      "Built the entire IT data center and QA testing infrastructure from ground up.",
      "Helped develop and validate continuous backup technology used in products from HP, Sony, Dell, Seagate, Carbonite and others.",
      "Supported successful product launches distributed globally in major retail stores and online."
    ],
    featured: true
  },

  // 6. Benchmark
  {
    id: "06",
    slug: "benchmark",
    title: "Benchmark Tape Systems",
    role: "Director IT / Software Configuration Management, Co-Founder",
    coFounded: true,
    company: "Benchmark Tape Systems",
    location: "Boulder, CO",
    period: "2000–2004",
    domain: "enterprise-storage",
    tags: ["DLT Tape", "Software Configuration Management", "IT Leadership", "Manufacturing", "Enterprise Storage"],
    image: "/img/Storage-DLT-Tape-Drive-480.jpg",
    heroImage: "/img/Storage-Tape-Drive-Blue-Library-3096.jpg",
    summary: "Co-founded Benchmark Tape Systems to produce high-value DLT tape automation and backup drives for enterprise IT infrastructures.",
    contentTitle: "Enterprise DLT Tape Automation & Software Configuration Management",
    content: [
      "Co-founded Benchmark Tape Systems, designing and manufacturing enterprise-class Digital Linear Tape (DLT) automation systems.",
      "Led Software Configuration Management (SCM) and corporate IT architecture, integrating enterprise ERPs, automated robotic test cells, and international assembly lines.",
      "Helped bring reliable tape drives to market at a much lower cost than comparable products."
    ],
    achievements: [
      "Architected end-to-end IT and ERP data systems connecting US engineering with offshore manufacturing.",
      "Co-founded a high-growth storage venture that became a major player in enterprise tape backup.",
      "Delivered high-throughput automated drive diagnostic stations for manufacturing quality control."
    ]
  },

  // 7. DataSonix (US Patent 1999)
  {
    id: "07",
    slug: "datasonix",
    title: "DataSonix Incorporated",
    role: "Director IT / QA, Co-Founder",
    coFounded: true,
    company: "DataSonix Incorporated",
    location: "Boulder, CO",
    period: "1996–2000",
    domain: "enterprise-storage",
    tags: ["US Patent Holder", "Hardware Engineering", "Firmware", "Quality Assurance", "SCSI"],
    image: "/img/Hscott-Patent-Certificate-480-blurred.png",
    heroImage: "/img/Data-storage-3096.jpg",
    patent: {
      number: "5,960,460",
      title: "Non-Intrusive Replication of Hard Disk",
      year: "1999",
      image: "/img/Hscott-Patent-Certificate-1999-480.jpg"
    },
    summary: "Co-founded DataSonix to pioneer miniature digital tape storage technology (Pereos). Granted a US Patent in 1999 for non-intrusive hard disk replication.",
    contentTitle: "Pioneering Miniaturized Digital Storage & US Patent Innovation",
    content: [
      "At DataSonix, I co-founded the engineering efforts behind Pereos, one of the world's smallest digital tape drives designed for portable computing and high-density data backup.",
      "This work required deep hardware-software co-design: writing low-level firmware, establishing meticulous quality control labs, developing SCSI/parallel communication layers, and ensuring extreme mechanical precision.",
      "During my time at DataSonix, I was also awarded US Patent 5,960,460, \"Non-Intrusive Replication of Hard Disk\", on September 28, 1999."
    ],
    achievements: [
      "Awarded United States Patent 5,960,460 in 1999 for non-intrusive replication of a hard disk.",
      "Built and directed the Quality Assurance and IT infrastructure from zero to commercial production.",
      "Co-designed firmware test harnesses and automated stress-testing suites running 24/7."
    ],
    featured: true
  },

  // 8. StorageTek
  {
    id: "08",
    slug: "storagetek",
    title: "StorageTek (Storage Technology Corp)",
    role: "Sr. Engineer — Engineering Tools & Diagnostics",
    company: "StorageTek Incorporated",
    location: "Louisville, CO",
    period: "1981–1996",
    domain: "enterprise-storage",
    tags: ["Robotic Tape Libraries", "Mainframe Storage", "Diagnostic Software", "SCSI/Fibre Channel"],
    image: "/img/StorageTek-Cimmaron-480.jpg",
    heroImage: "/img/Storage-Tape-Drive-Blue-Library-3096.jpg",
    summary: "Developed mission-critical diagnostic tools and firmware testing suites for monumental automated robotic tape libraries (Powderhorn / Cimmaron) used by Fortune 500 enterprises.",
    contentTitle: "Mainframe-Scale Robotic Tape Silos & Automated Diagnostics",
    content: [
      "Engineered automated test software and diagnostic tools for StorageTek's world-renowned robotic tape libraries (such as the Nearline and Powderhorn silos).",
      "These massive systems housed tens of thousands of tape cartridges quickly retrieved by robotic arms for mainframe and enterprise servers worldwide.",
      "Developed diagnostic routines, robotic calibration tooling, and data verification suites running over SCSI and Fibre Channel protocols."
    ],
    achievements: [
      "Engineered diagnostic and calibration software for enterprise robotic tape handling systems.",
      "Authored high-precision verification suites for high-density magnetic recording heads.",
      "Mentored junior test engineers on storage protocols, hardware-level debugging, and automation."
    ]
  },

  // 9. Technetics
  {
    id: "09",
    slug: "technetics",
    title: "Technetics Incorporated",
    role: "Aerospace Power Design Engineer",
    company: "Technetics Incorporated",
    location: "Boulder, CO",
    period: "1979–1981",
    domain: "aerospace-specialized",
    tags: ["NASA Space Shuttle", "Nuclear Submarines", "Military Helicopters", "Power Electronics", "Hardware Design", "Mil-Spec"],
    image: "/img/Space-Shuttle-2-480.jpg",
    heroImage: "/img/Outer-Space-3096.jpg",
    summary: "Designed military and aerospace power supplies used in the NASA Space Shuttle, US Navy nuclear submarines, military helicopters and weapon systems.",
    contentTitle: "Zero-Tolerance Power Systems for Space Exploration & Defense",
    content: [
      "As an Aerospace Power Design Engineer at Technetics, I designed, analyzed, and qualified ultra-high-reliability switching power supplies for the NASA Space Shuttle, US Navy nuclear submarines, military helicopters and weapon systems.",
      "Working within strict military (Mil-Spec) and space-flight standards, every component had to withstand extreme thermal fluctuations, radiation, high vibration, and electromagnetic interference.",
      "This intense hardware engineering background instilled in me the unwavering conviction that software, like aerospace hardware, must be architected with fault tolerance, redundancy, and zero-defect quality."
    ],
    achievements: [
      "Designed power supplies for NASA Space Shuttle components.",
      "Designed power supplies for radar and navigation controls on US Navy nuclear submarines.",
      "Designed power supplies for military helicopters and weapon systems.",
      "Conducted worst-case circuit analysis, thermal stress testing, and MTBF reliability modeling."
    ]
  },

  // 10. UCCS AI
  {
    id: "10",
    slug: "uccs-ai",
    title: "UCCS — Strategic AI & Technology",
    role: "Advisory Member, Strategic AI Certificate Program",
    company: "University of Colorado Colorado Springs",
    location: "Colorado Springs, CO",
    period: "2024",
    domain: "cloud-ai-web",
    tags: ["AI Strategy", "Responsible AI", "Change Management", "UCCS", "Executive Education"],
    image: "/img/Hscott-UCCS-AI-Certificate-480.jpg",
    heroImage: "/img/UCCS-classroom-3096.jpg",
    summary: "Completed the Strategic Artificial Intelligence Program at UCCS Executive Education and served as an Advisory Member, reviewing course material and advising instructors and students. The program prepares professionals to plan, evaluate and lead AI adoption.",
    contentTitle: "AI Strategy, Risk & Adoption for Organizations",
    content: [
      "Completed the eight-module Strategic Artificial Intelligence Program through UCCS Executive Education in August 2024.",
      "The program covered how AI affects jobs and industries, where to apply it in a business, and how to manage bias, security and ethical risks.",
      "It also covered measuring the return on AI projects, assessing whether an organization is ready, and leading people through the change."
    ],
    achievements: [
      "Earned the UCCS Executive Education certificate for the Strategic Artificial Intelligence Program.",
      "Reviewed course material and advised instructors and students as an Advisory Member of the program.",
      "Combines AI strategy training with 30 years of systems engineering experience."
    ]
  },

  // 11. TC Solutions
  {
    id: "11",
    slug: "tc-solutions",
    title: "TC Solutions",
    role: "IT Consultant & Systems Architect",
    company: "TC Solutions",
    location: "Colorado Springs, CO",
    period: "2017–2019",
    domain: "aerospace-specialized",
    tags: ["Olympic Athletes", "Performance Analytics", "Database Architecture", "Sports Science"],
    image: "/img/Tommy-Dantzler-Greco-Roman-Wrestler-480.jpg",
    heroImage: "/img/Greco-Roman-Coloseum-3096.jpg",
    summary: "Consulted and built analytical athlete tracking systems supporting Olympic Greco-Roman wrestler T.C. Dantzler and elite athletic conditioning programs.",
    contentTitle: "Elite Athletic Performance Analytics & System Architecture",
    content: [
      "Architected specialized performance tracking and physiological analysis databases for Olympic athletes and elite combat sports competitors.",
      "Worked closely with USA Olympic Greco-Roman wrestler T.C. Dantzler to track training metrics, recovery curves, and opponent tendencies.",
      "Transformed raw training logs into actionable insights, proving that meticulous data architecture optimizes human performance just as it optimizes software."
    ],
    achievements: [
      "Built custom analytical tracking systems for Olympic-caliber athlete preparation.",
      "Synthesized biomechanical tracking metrics with sports nutrition and recovery timelines.",
      "Enhanced training regimen efficiency through structured data modeling."
    ]
  },

  // 12. Hockey Coaching
  {
    id: "12",
    slug: "hockey-coaching",
    title: "USA Hockey Coaching & Goalie Development",
    role: "USA Hockey Level 5 Master Coach & Goalie Specialist",
    company: "Boulder, Hyland Hills, Golden HS, CU Women's Hockey",
    location: "Colorado",
    period: "20+ Years",
    domain: "athletics-music-community",
    tags: ["USA Hockey Level 5", "Silver Stick Champion", "State Champion", "Goalie Coach", "Leadership"],
    image: "/img/girl-goalie-480.jpg",
    heroImage: "/img/lighted-ice-rink-3096.jpg",
    summary: "Over two decades of hockey coaching excellence: USA Hockey Level 5 Master Coach, International Silver Stick Champion, State Champion, Golden High School Champion, and CU Women's Team to Nationals.",
    contentTitle: "Two Decades of Championship Coaching & Mentorship",
    content: [
      "Coached hockey for over 20 years across youth, high school, and collegiate levels, earning the highest coaching credential possible: USA Hockey Level 5 Master Coach.",
      "Led teams to an International Silver Stick Championship, a Bantam A State Championship, and a Golden High School Championship, and served on staff supporting the University of Colorado Women's Ice Hockey team to Nationals.",
      "Beyond strategy, I specialized as a Goaltender Coach, teaching the psychological resilience, technical positioning, and emotional composure required to excel under extreme pressure."
    ],
    achievements: [
      "Coached an International Silver Stick Championship team.",
      "Colorado State Championship & Golden High School Championship Title Winner.",
      "Coached CU Women's Ice Hockey program to the National Tournament.",
      "Mentored hundreds of young athletes into collegiate players and disciplined leaders."
    ]
  },

  // 13. Goalie Stopper
  {
    id: "13",
    slug: "goalie-stopper",
    title: "The STOPPER Goalie Philosophy",
    role: "Veteran Goaltender & Tactician",
    company: "Sport Stable Superior",
    location: "Superior, CO",
    domain: "athletics-music-community",
    tags: ["Goalie Philosophy", "STOPPER Framework", "Mental Toughness", "Beer League Veteran"],
    image: "/img/hilli-goalie-480.jpg",
    heroImage: "/img/Ice-Rink-3096.jpg",
    summary: "Developed the STOPPER goalie framework (Skills, Talent, Opportunities, Physical presence, Psychological presence, Experience, Resources) articulating the gladiator mindset of goaltending.",
    contentTitle: "There is no Future, There is no Past, I am here to make This Moment last",
    content: [
      "Goalies are modern-day gladiators. Their mask and gear afford them the last bastion of personalization in a team sport. They do not score goals, but they decide games.",
      "To demystify the position for coaches, players, and goalies alike, I developed the STOPPER framework in my USA Hockey Level 5 Master Coach thesis: Skills, Talent, Opportunities, Physical presence, Psychological presence, Experience, and Resources.",
      "A great goalie thrives on pressure, commands the crease with calm focus, and understands that while the puck passes five players before the net, the goalie is the ultimate backstop."
    ],
    achievements: [
      "Developed the STOPPER framework for goaltender evaluation as sections of my USA Hockey Level 5 Master Coach thesis.",
      "Active veteran goaltender anchoring teams with passion, composure, and camaraderie.",
      "Trained elite male and female goaltenders to collegiate and junior levels."
    ]
  },

  // 14. Musician Bass
  {
    id: "14",
    slug: "musician-bass",
    title: "Bass Player & Custom Instrument Craft",
    role: "Bassist, Custom Bass Builder & Musician",
    company: "Bass6 Productions",
    location: "Colorado",
    domain: "athletics-music-community",
    tags: ["Custom Bass Builder", "Bass Player", "Live Performance", "Harmonic Backbone", "Audio Engineering"],
    image: "/img/MeAndStevie-HotterThanJuly-480-cropped.jpg",
    heroImage: "/img/Concert-Stage-3096.jpg",
    summary: "Dedicated bass player and custom instrument builder who crafted the very bass I play on stage. Dedicated to supporting the song through deep groove and harmonic foundation.",
    contentTitle: "Crafting Custom Instruments & The Harmonic Foundation",
    content: [
      "Music, like software and hardware, is built on an unshakeable foundation. As a dedicated bass player, my mission isn't flashy solos — it's locking in with the groove and elevating the song.",
      "Taking craftsmanship to the physical limit, I custom built the bass guitar I play on stage: selecting tonewoods, shaping the neck, wiring custom electronics, and calibrating the intonation.",
      "Performing live with bands across Colorado, I thrive on the shared human energy of live performance, creating indelible moments and sonic harmony."
    ],
    achievements: [
      "Custom designed and hand-built professional stage bass guitar from raw lumber and custom electronics.",
      "Performed extensively in live venues across Colorado as the rhythmic and harmonic anchor.",
      "Integrated audio production and mixing techniques into live audio configurations."
    ]
  },

  // 15. KGNU Radio
  {
    id: "15",
    slug: "kgnu-radio",
    title: "KGNU 88.5 FM Community Radio",
    role: "Eclipse Program Director & Host",
    company: "KGNU 88.5 FM",
    location: "Boulder & Denver, CO",
    domain: "athletics-music-community",
    tags: ["Broadcast Radio", "Community", "Audio Production", "Live Hosting", "Curation"],
    image: "/img/KGNU-Mixer-480.png",
    heroImage: "/img/KGNU-On-Air-3096.png",
    summary: "Hosted and directed the acclaimed `Eclipse` music program on KGNU 88.5 FM, curating independent music, managing broadcast mixing consoles, and serving the Colorado community.",
    contentTitle: "Live On-Air Broadcasting, Audio Curation & Community Radio",
    content: [
      "Served as Program Director and on-air host of the `Eclipse` music program on KGNU 88.5 FM Boulder / Denver.",
      "Managed live broadcast boards, studio routing, live musician interviews, and community pledge drives.",
      "Celebrated diverse musical styles, uplifting independent musicians and connecting community members through the power of public radio."
    ],
    achievements: [
      "Directed live weekly on-air broadcasts along the Colorado Front Range.",
      "Engineered live multi-channel studio audio for visiting musical performers.",
      "Supported volunteer training and community fundraising drives."
    ]
  }
];

export type CareerItem = CareerEntry & { domainLabel: string; path: string };

export const careerItems: CareerItem[] = entries.map((entry) => ({
  ...entry,
  domainLabel: careerDomains.find((domain) => domain.id === entry.domain)!.label,
  path: `/work/${entry.slug}`,
}));

export const featuredJobs = careerItems.filter((job) => job.featured);

export function findJob(slug: string | undefined) {
  return findWithNeighbours(careerItems, slug);
}

/** Every patent, with the job it was granted for. */
export const patents = careerItems.flatMap((job) => (job.patent ? [{ ...job.patent, job }] : []));

export const coFoundedJobs = careerItems.filter((job) => job.coFounded);
