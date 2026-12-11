export type ProjectPreviewType = "analytics" | "agency" | "pipeline" | "default";

export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  previewType: ProjectPreviewType;
  summary: string;
  problemSolution: string;
  challenge: string;
  architectureNotes: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  visibilityLabel?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  type: string;
  dates: string;
  isPlaceholder?: boolean;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  semester: string;
  institution: string;
  details: string;
}

export interface SkillGroup {
  category: string;
  icon: "layout" | "database" | "cpu" | "cloud";
  description: string;
  items: string[];
}

export interface PortfolioData {
  profile: {
    name: string;
    initials: string;
    role: string;
    subheadline: string;
    availability: string;
    location: string;
    email: string;
    phone: string;
    languages: string[];
    award: string;
    links: {
      github: string;
      linkedin: string;
      resume: string;
    };
  };
  projects: Project[];
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillGroup[];
  tooling: string[];
  about: string[];
}

/**
 * =====================================================================
 * SINGLE SOURCE OF TRUTH — UPDATE YOUR PORTFOLIO HERE
 * =====================================================================
 * - Pre-filled from JP Resume 6DEC.pdf.
 * - Replace the remaining "PLACEHOLDER:..." GitHub/LinkedIn URLs when ready.
 * - Add new projects, roles, or skills to these arrays and every page updates.
 */
export const PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: "Jeel Patel",
    initials: "JP",
    role: "AI Workflow Automation & Full-Stack Developer",
    subheadline:
      "Tech-driven IT specialist building AI chatbots, web scrapers, n8n workflows, and fast web applications that optimize operations and drive client growth.",
    availability: "Open to Opportunities",
    location: "Surat, Gujarat, India",
    email: "jeelp.21102007@gmail.com",
    phone: "+91 93280 55810",
    languages: ["English", "Hindi", "Gujarati"],
    award:
      'Awarded "Intern of the Week" at SpacECE India Foundation for outstanding performance, dedication, and team contributions.',
    links: {
      github: "https://github.com/Jeelpatel21",
      linkedin: "https://www.linkedin.com/in/jeelpatel21",
      resume: "https://drive.google.com/file/d/1EAkOhMJi3QoeC6V60YRMN13Oo9eXLsmk/view?usp=drive_link",
    },
  },

  projects: [
    {
      id: "recruitment-saas-dashboard",
      title: "Recruitment SaaS Dashboard",
      category: "Full-Stack",
      year: "2026",
      previewType: "analytics",
      summary: "Enterprise SaaS recruitment command center and HR analytics dashboard (HireFlow AI).",
      problemSolution:
        "Hiring teams lose visibility across disconnected spreadsheets and ATS tabs. Built a unified recruitment SaaS dashboard featuring a 7-stage conversion funnel and searchable candidate action queue.",
      challenge:
        "Synchronized multi-stage funnel filtering, KPI sparklines, and a slide-over candidate detail drawer with zero layout shift across desktop and mobile viewports.",
      architectureNotes:
        "Driven by a centralized reactive state layer so clicking any funnel stage filters the candidate queue and velocity charts instantaneously.",
      techStack: ["React", "Next.js", "Tailwind CSS", "PostgreSQL", "JSON"],
      liveUrl: "https://hire-flow-murex.vercel.app/",
      visibilityLabel: "Private Repo",
    },
    {
      id: "ai-recruitment-automation",
      title: "AI Recruitment Automation",
      category: "AI & Automation",
      year: "2026",
      previewType: "pipeline",
      summary: "Backend automation engine powering the Recruitment SaaS Dashboard (HireFlow AI).",
      problemSolution:
        "Manual application review and status follow-ups slow down high-volume hiring drives. Built the backend n8n and Python pipeline that powers the SaaS dashboard—parsing submissions, syncing structured profiles, and triggering updates.",
      challenge:
        "Orchestrated fault-tolerant webhooks and idempotent PostgreSQL/Supabase upserts to prevent duplicate applicant entries during concurrent bursts.",
      architectureNotes:
        "Backend automation layer combining n8n webhook triggers, Python normalization scripts, and structured Supabase/PostgreSQL storage with automated error retries.",
      techStack: ["n8n", "Python", "PostgreSQL", "Supabase", "JSON"],
      visibilityLabel: "SaaS Backend · Private",
    },
    {
      id: "whatsapp-ai-chatbot",
      title: "Multi-Client WhatsApp AI Chatbot",
      category: "AI & Automation",
      year: "2026",
      previewType: "pipeline",
      summary: "Concurrent WhatsApp AI assistant built on a third-party automation platform.",
      problemSolution:
        "Handling multiple client inquiries simultaneously by hand causes delayed replies and lost lead details. Built an AI chatbot on a dedicated third-party platform that manages parallel conversations and saves every response in structured storage.",
      challenge:
        "Isolated multi-client session context and mapped free-form conversational replies into clean JSON records without mixing concurrent threads.",
      architectureNotes:
        "Built on a specialized third-party conversational automation platform with structured webhook capture and multi-client response routing.",
      techStack: ["AI Chatbot", "Third-Party Tool", "JSON", "Structured Data", "Webhooks"],
      visibilityLabel: "Third-Party Tool · Private",
    },
    {
      id: "maitri-snack-ecommerce",
      title: "Maitri Snack E-commerce Website",
      category: "Full-Stack",
      year: "2026",
      previewType: "agency",
      summary: "Commercial e-commerce web storefront built for Maitri Snack.",
      problemSolution:
        "Growing food brands need a fast, mobile-first storefront to convert social visitors into customers. Designed and shipped a responsive e-commerce website tailored for product discovery.",
      challenge:
        "Balanced rich product presentation with lightweight HTML/CSS/JavaScript asset loading so catalog pages stay snappy on mobile networks.",
      architectureNotes:
        "Responsive frontend paired with structured product catalog data and SEO-friendly page metadata.",
      techStack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
      liveUrl: "https://maitrisnack.com",
      visibilityLabel: "Private Repo",
    },
    {
      id: "phantomcloud-website",
      title: "Phantomcloud Website",
      category: "Full-Stack",
      year: "2026",
      previewType: "agency",
      summary: "Full-service digital and freelancing agency website with service scoping.",
      problemSolution:
        "Prospective clients needed a clear way to explore web development, automation, and digital services. Built Phantomcloud's web platform with structured service showcases and lead intake.",
      challenge:
        "Architected a modular dual-theme UI with interactive portfolio previews and fast responsive layouts across all screen sizes.",
      architectureNotes:
        "Component-driven frontend with reusable service cards, inquiry flows, and clean deployment configuration.",
      techStack: ["React", "Tailwind CSS", "JavaScript", "HTML", "CSS"],
      liveUrl: "https://phantomcloud.co.in",
      visibilityLabel: "Private Repo",
    },
    {
      id: "lead-scraper-email-suite",
      title: "Lead Scraper, Newsletter & Email Automation",
      category: "AI & Automation",
      year: "2026",
      previewType: "pipeline",
      summary: "Suite of private n8n & Python workflows for lead scraping, email replies, and newsletters.",
      problemSolution:
        "Outbound lead research, newsletter sends, daily reporting, and repetitive email replies eat up hours every week. Automated the entire operational loop from lead extraction to scheduled dispatch.",
      challenge:
        "Built resilient scraping parsers, rate-limited batch email senders, and AI-powered LinkedIn content generation triggers that run unattended.",
      architectureNotes:
        "Modular n8n workflows backed by Python scripts and MySQL/PostgreSQL tables for deduplicated lead lists and delivery logs.",
      techStack: ["n8n", "Python", "MySQL", "JSON", "Webhooks"],
      visibilityLabel: "Private Automation",
    },
    {
      id: "mangalashtak-photography-portfolio",
      title: "Mangalashtak Photography Portfolio",
      category: "Full-Stack",
      year: "2026",
      previewType: "agency",
      summary: "Visual showcase and client inquiry portfolio built for Mangalashtak Photography.",
      problemSolution:
        "Photography studios need an editorial, mobile-first portfolio to showcase galleries and convert visitors into client inquiries. Built a responsive portfolio website with structured gallery views and fast navigation.",
      challenge:
        "Optimized visual gallery grids and responsive layouts so media-heavy portfolio sections stay smooth and fast across mobile and desktop viewports.",
      architectureNotes:
        "Lightweight, framework-free HTML, CSS, and JavaScript frontend deployed on Vercel with clean visual hierarchy and mobile-friendly gallery browsing.",
      techStack: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://mangalashtak-portfolio.vercel.app/",
      visibilityLabel: "Private Repo",
    },
    {
      id: "netflix-clone",
      title: "Netflix Clone",
      category: "Frontend",
      year: "2026",
      previewType: "default",
      summary: "Responsive streaming platform landing page and UI clone built with vanilla web technologies.",
      problemSolution:
        "Recreated Netflix's high-contrast streaming interface from scratch without external frameworks to sharpen responsive layout engineering, CSS grid/flexbox precision, and interactive UI controls.",
      challenge:
        "Reproduced multi-breakpoint hero sections, content rows, and interactive FAQ accordions using pure HTML, CSS, and JavaScript with fast initial paint.",
      architectureNotes:
        "Framework-free semantic HTML5, modular CSS styling, and lightweight JavaScript DOM interactions deployed on Vercel.",
      techStack: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://netflix-clone-three-gilt.vercel.app/",
      visibilityLabel: "Private Repo",
    },
  ],

  experience: [
    {
      id: "softrica-bde-intern",
      role: "BDE (Intern)",
      company: "Softrica Innovation Pvt Ltd",
      location: "Surat",
      type: "Internship",
      dates: "Jun 2026 – Oct 2026",
      bullets: [
        "Built an AI chatbot that handles multiple clients simultaneously and automatically stores each client's responses for structured data management.",
        "Closed 10+ clients in collaboration with the sales team through lead outreach, follow-ups, and client meetings, contributing directly to agency revenue.",
      ],
    },
    {
      id: "spacece-ai-intern",
      role: "AI Automation Developer (Intern)",
      company: "SpacECE India Foundation",
      location: "Pune",
      type: "Internship",
      dates: "Dec 2025 – Feb 2026",
      bullets: [
        "Built automation solutions for newsletter distribution, email responses, daily reporting, and AI-powered LinkedIn content generation.",
        'Awarded "Intern of the Week" in recognition of outstanding performance, dedication, and contributions to the team.',
      ],
    },
    {
      id: "phantomcloud-lead",
      role: "Founder & Web Developer",
      company: "Phantomcloud",
      location: "Surat",
      type: "Freelance / Agency",
      dates: "2025 – Present",
      bullets: [
        "Delivered commercial client websites including the Maitri Snack E-commerce Website alongside custom portfolio and agency web builds.",
        "Combined web development with AI workflow automation to help small businesses streamline lead capture and digital operations.",
      ],
    },
  ],

  education: [
    {
      degree: "Bachelor of Vocation (B.Voc) – Information Technology",
      semester: "Semester 4",
      institution: "Skill College – Bhagwan Mahavir University, Surat",
      details:
        "Skill-focused 3-year undergraduate degree blending practical lab and internship training with core IT theory.",
    },
  ],

  skills: [
    {
      category: "AI & Automation",
      icon: "cpu",
      description: "Chatbots, web scrapers, and unattended business workflow orchestration.",
      items: ["n8n", "Python", "AI Chatbots", "Lead Scrapers", "JSON", "Webhooks"],
    },
    {
      category: "Frontend",
      icon: "layout",
      description: "Responsive websites, e-commerce storefronts, and SaaS dashboards.",
      items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
    },
    {
      category: "Backend & Databases",
      icon: "database",
      description: "Structured relational data management, backend scripting, and APIs.",
      items: ["PostgreSQL", "MySQL", "Supabase", "PHP", "REST APIs"],
    },
    {
      category: "Tools & Strengths",
      icon: "cloud",
      description: "Development environment, client delivery, and analytical problem solving.",
      items: ["Antigravity", "Git / GitHub", "Problem Solving", "Business Development"],
    },
  ],

  tooling: ["Antigravity", "n8n", "Supabase", "PostgreSQL", "MySQL", "Git / GitHub"],

  about: [
    "I'm Jeel Patel, a tech-driven IT specialist and B.Voc Information Technology student at Bhagwan Mahavir University in Surat, Gujarat. I combine hands-on AI workflow automation with business development—building chatbots, web scrapers, and automated n8n + Python pipelines that remove manual bottlenecks and drive measurable client growth.",
    "Across internships at Softrica Innovation Pvt Ltd (where I built a multi-client AI chatbot and helped close 10+ clients) and SpacECE India Foundation (where I earned 'Intern of the Week' for automating newsletters, daily reporting, and AI-powered LinkedIn workflows), I've focused on shipping practical systems end to end. Alongside my studies, I build web apps and client platforms like Maitri Snack and Phantomcloud.",
  ],
};

export function isPlaceholderUrl(url: string): boolean {
  return !url || url.startsWith("PLACEHOLDER:") || url.includes("[");
}
