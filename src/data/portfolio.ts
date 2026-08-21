export interface ProjectLink {
  label: string;
  href: string;
}

export interface FeaturedProject {
  index: string;
  title: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  role?: string;
  status?: string;
  image?: string;
  imageAlt: string;
  stack: string[];
  highlights: string[];
  scopeNote?: string;
  disclaimer?: string;
  links: ProjectLink[];
}

export interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  stack: string[];
  links: ProjectLink[];
}

export interface ArchiveProject {
  title: string;
  category: string;
  stack: string;
  href?: string;
}

export const featuredProjects: FeaturedProject[] = [
  {
    index: "01",
    title: "FinLedger",
    category: "Financial operations",
    summary:
      "A full-stack financial tracking workspace for small businesses to manage sales, customer debt, cash flow, and business performance.",
    problem:
      "PULSE businesses often rely on fragmented or manual records, making it difficult to understand receivables, transaction margins, and daily cash movement.",
    solution:
      "FinLedger centralizes customer management, sales, debt payments, cash records, and performance reporting in one secure workspace.",
    role: "Solo Full-stack Developer",
    status: "MVP completed",
    image: "/finledger.png",
    imageAlt: "FinLedger product dashboard",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Zod",
      "Recharts",
      "Docker",
      "GitHub Actions",
    ],
    highlights: [
      "Secure authentication and session management with Supabase Auth.",
      "Server-side authorization backed by PostgreSQL Row Level Security.",
      "Atomic database functions for sales, debt, and cash records.",
      "Server-calculated payments, outstanding debt, and transaction margin.",
      "Paid, credit, and partial PULSE sales with overpayment protection.",
      "Weekly and monthly sales, cash, margin, and receivable reporting.",
    ],
    scopeNote:
      "The completed MVP focuses on phone credit, data package, and electricity token sellers. GROCERY onboarding is available, while its operational workflow is planned.",
    disclaimer:
      "FinLedger is a business evaluation tool, not professional accounting software or financial advice.",
    links: [
      { label: "Live product", href: "https://finledger-seven.vercel.app/" },
      { label: "GitHub", href: "https://github.com/Aldistwn29/finledger" },
    ],
  },
  {
    index: "02",
    title: "Edusmart",
    category: "AI-powered education",
    summary:
      "An e-learning platform that integrates a Large Language Model to analyze student performance and support personalized learning recommendations.",
    problem:
      "Learning data is only useful when it can be translated into clear, relevant guidance for students and educators.",
    solution:
      "Edusmart connects structured learning data with an LLM workflow to generate focused performance insights and recommendations.",
    image: "/Edusmart.png",
    imageAlt: "Edusmart e-learning platform interface",
    stack: ["Laravel", "React", "Inertia.js", "MySQL", "REST API", "LLM"],
    highlights: [
      "RESTful application architecture across the learning workflow.",
      "Prompt engineering for relevant, contextual recommendations.",
      "Structured student performance data processing.",
      "Integrated Laravel, React, Inertia.js, and MySQL stack.",
    ],
    links: [
      { label: "Live product", href: "https://edu-smart.my.id" },
      { label: "GitHub", href: "https://github.com/Aldistwn29/Edusmart" },
    ],
  },
];

export const spotlightProjects: Project[] = [
  {
    title: "SIPADES",
    category: "Public service",
    description:
      "A village administration system that digitizes public services, citizen data, reporting, and internal administrative workflows.",
    image: "/SIPADES.png",
    stack: ["Laravel", "Filament", "MySQL", "Tailwind CSS"],
    links: [
      { label: "Live", href: "https://nagrak-utara.my.id" },
      {
        label: "GitHub",
        href: "https://github.com/Aldistwn29/SIPADES-Nagrak-Utara",
      },
    ],
  },
  {
    title: "Moonton Movie",
    category: "Entertainment",
    description:
      "A movie discovery platform with user authentication, premium access, REST API integration, and payment processing.",
    image: "/Social Media Collaterals Set.png",
    stack: ["Laravel", "React", "Inertia.js", "Midtrans"],
    links: [{ label: "GitHub", href: "https://github.com/Aldistwn29/moonton" }],
  },
  {
    title: "Tedja House",
    category: "Property",
    description:
      "A property discovery platform with advanced filtering, credit simulation, applications, and structured property management.",
    image: "/tedja-house.png",
    stack: ["Laravel", "Filament", "MySQL", "Midtrans"],
    links: [
      { label: "GitHub", href: "https://github.com/Aldistwn29/tedja-house" },
    ],
  },
];

export const archiveProjects: ArchiveProject[] = [
  {
    title: "Campus Academic System",
    category: "Education",
    stack: "Laravel, React, Inertia.js, Midtrans",
    href: "https://github.com/Aldistwn29/Siakad",
  },
  {
    title: "SIPINTAR",
    category: "Government",
    stack: "Laravel, Filament, MySQL",
    href: "https://github.com/Aldistwn29/konsultasi-bps",
  },
  {
    title: "Desa Digital",
    category: "Government",
    stack: "Next.js, Supabase, Midtrans",
    href: "https://desa-digital-67jc-coral.vercel.app",
  },
  {
    title: "Home Service Booking",
    category: "Service",
    stack: "Laravel, Filament, React, MySQL",
  },
];

export const experiences = [
  {
    role: "Full-stack Developer Intern",
    company: "Kantor Desa Nagrak Utara",
    location: "Sukabumi, West Java",
    period: "Jan 2026 — Mar 2026",
    points: [
      "Developed and maintained Laravel-based digital governance applications for public services and village administration.",
      "Automated citizen data and reporting workflows to reduce repetitive administrative work.",
      "Worked directly with village officials to turn operational requirements into practical product features.",
    ],
  },
  {
    role: "Web Developer Intern",
    company: "BPS Kota Sukabumi",
    location: "Sukabumi, West Java",
    period: "Aug 2025 — Dec 2025",
    points: [
      "Built an end-to-end internal consultation system with Laravel, PHP, and Tailwind CSS.",
      "Applied iterative prototyping and stakeholder feedback through a Rapid Application Development workflow.",
      "Implemented role-based authentication, database management, responsive interfaces, testing, and documentation.",
    ],
  },
  {
    role: "Data Analyst Intern",
    company: "Bank BJB KCP Cibadak",
    location: "Cibadak, Sukabumi",
    period: "Jan 2025 — Apr 2025",
    points: [
      "Analyzed behavioral and financial data to identify patterns associated with potential loan default.",
      "Built and evaluated K-Means and K-Medoids customer segmentation models in Python.",
      "Delivered risk and cross-selling insights through a repeatable Python Notebook workflow.",
    ],
  },
];

export const toolkit = [
  { label: "Languages", values: ["TypeScript", "JavaScript", "PHP", "Python"] },
  {
    label: "Frameworks",
    values: ["Next.js", "React", "Laravel", "Inertia.js", "Filament"],
  },
  {
    label: "Data",
    values: ["PostgreSQL", "MySQL", "Supabase", "Row Level Security"],
  },
  { label: "Tools", values: ["Docker", "GitHub Actions", "Git", "REST APIs"] },
];

export const socialLinks = [
  {
    label: "Email",
    value: "aldi60051@gmail.com",
    href: "mailto:aldi60051@gmail.com",
  },
  {
    label: "WhatsApp",
    value: "Start a conversation",
    href: "https://wa.me/6281315512075",
  },
  {
    label: "LinkedIn",
    value: "aldi-setiawan29",
    href: "https://www.linkedin.com/in/aldi-setiawan29",
  },
  {
    label: "GitHub",
    value: "Aldistwn29",
    href: "https://github.com/Aldistwn29",
  },
];
