// The Profile: every fact about the site owner that isn't tied to one job.
// Edit facts here; pages only decide how to lay them out.
// Patents and co-founded ventures belong to their job entries in ./career.ts.

const city = 'Westminster';

export const profile = {
  name: 'Hilliard M. Scott',
  headline: 'Software Architect • Hardware Engineer • US Patent Holder • Founder',

  /** Public address shown to visitors. The contact form delivers to CONTACT_TO_EMAIL. */
  email: 'hilliards@gmail.com',
  linkedin: {
    url: 'https://www.linkedin.com/in/hilliardscott',
    display: 'linkedin.com/in/hilliardscott',
  },
  github: {
    url: 'https://github.com/hilliard',
    display: 'github.com/hilliard',
  },

  location: `${city}, Colorado`,
  locationShort: `${city}, CO`,

  availability: 'Available for Technical Advisory & Senior Engineering Roles',
  yearsExperience: '30+',

  competencies: [
    {
      area: 'Architecture & Systems',
      skills: 'Distributed Cloud, Microservices, Event-driven systems, REST/GraphQL, Database modeling',
    },
    {
      area: 'AI & Machine Learning',
      skills: 'Generative AI applications, RAG architectures, Model Context Protocol (MCP), Autonomous AI Agents',
    },
    {
      area: 'Hardware & Firmware',
      skills: 'Power electronics, SCSI/Fibre Channel, tape automation, embedded firmware, Mil-Spec testing',
    },
    {
      area: 'Quality & Leadership',
      skills: 'Agile QA management, automated test frameworks, CI/CD pipelines, zero-defect release management',
    },
    {
      area: 'Modern Web Stack',
      skills: 'Astro, TypeScript, React, Next.js, Node.js, Express, Tailwind CSS, PostgreSQL, Supabase',
    },
    {
      area: 'Intellectual Property',
      skills: 'US Patent holder, technical whitepapers, architectural decision records (ADRs)',
    },
  ],

  advisoryAreas: [
    'Hardware-Software Co-Design & Embedded Storage Systems',
    'Fullstack Web Architecture (Astro, TypeScript, Next.js, Node)',
    'Model Context Protocol (MCP) & Autonomous AI Agent Integration',
    'Quality Assurance Strategy, Test Automation & Fault Tolerance',
  ],

  credentials: [
    {
      title: 'Strategic Artificial Intelligence Program, UCCS Executive Education (2024)',
      detail: 'Certificate of Completion, University of Colorado Colorado Springs. As a Program Advisory Member, reviewed course material and advised instructors and students.',
    },
    {
      title: 'USA Hockey Level 5 Master Coaching Credential',
      detail: 'International Silver Stick Champion, State Champion, Collegiate Nationals Coach.',
    },
  ],
};
