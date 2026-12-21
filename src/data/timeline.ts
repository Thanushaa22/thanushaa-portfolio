export interface TimelineMilestone {
  id: string;
  index: string;
  displayYear: string;
  period: string;
  title: string;
  organization: string;
  location?: string;
  type: "education" | "internship" | "current";
  summary: string;
  highlights: string[];
  badge?: string;
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: "bca",
    index: "01",
    displayYear: "2021",
    period: "2021 – 2024",
    title: "Bachelor of Computer Applications (BCA)",
    organization: "University of Mysore",
    type: "education",
    summary:
      "Built strong computer science fundamentals across programming languages, database management systems, web technologies, and software engineering principles.",
    highlights: [
      "Core foundations in Java, SQL & web programming",
      "Built relational database and full-stack software engineering foundations",
      "Developed problem-solving discipline across algorithmic & system coursework",
    ],
    badge: "UNDERGRADUATE FOUNDATION",
  },
  {
    id: "orion",
    index: "02",
    displayYear: "2024",
    period: "March – April 2024",
    title: "Web Developer Intern",
    organization: "Orion Web Service",
    type: "internship",
    summary:
      "Hands-on industry internship focused on building production web features, integrating REST APIs, connecting relational databases, and systematic debugging and testing.",
    highlights: [
      "End-to-end web development and UI implementation",
      "API integration & relational database connectivity",
      "Structured debugging, edge-case testing & code refinement",
    ],
    badge: "INDUSTRY INTERNSHIP",
  },
  {
    id: "mca",
    index: "03",
    displayYear: "2024",
    period: "2024 – 2026",
    title: "Master of Computer Applications (MCA)",
    organization: "Presidency University",
    location: "Bengaluru",
    type: "education",
    summary:
      "Advanced postgraduate specialization in artificial intelligence, full-stack architecture, cloud foundations, and applied software engineering—achieving a CGPA of 8.64.",
    highlights: [
      "CGPA: 8.64",
      "Built EnterpriseIQ, Urban Nexus AI, Maison Luxe & Deepfake Detection System",
      "Applied full-stack, computer vision & NLP engineering across academic labs",
    ],
    badge: "CGPA: 8.64",
  },
  {
    id: "istudio",
    index: "04",
    displayYear: "2025",
    period: "June – September 2025",
    title: "Data Analyst Intern",
    organization: "iStudio",
    type: "internship",
    summary:
      "Focused on transforming raw business data into decision-ready insights using Python, SQL, structured data transformation pipelines, and analytical dashboards.",
    highlights: [
      "Python & SQL data extraction and transformation workflows",
      "Analytical metric modeling and data quality verification",
      "Interactive executive dashboards and business reporting",
    ],
    badge: "DATA ANALYTICS",
  },
  {
    id: "mphasis",
    index: "05",
    displayYear: "2026",
    period: "February – May 2026",
    title: "Associate Software Engineer Intern",
    organization: "Mphasis",
    location: "Bengaluru",
    type: "internship",
    summary:
      "Enterprise engineering experience spanning backend workflows, Python-based data processing, rigorous data validation, analytics, and business reporting systems.",
    highlights: [
      "Backend workflow engineering and Python-based data processing",
      "Automated data validation checks for enterprise reliability",
      "Operational analytics and structured business reporting",
    ],
    badge: "ENTERPRISE ENGINEERING",
  },
  {
    id: "present",
    index: "06",
    displayYear: "NOW",
    period: "Present",
    title: "Software Engineer & Independent Builder",
    organization: "Open to Full-Time & AI Collaborations",
    location: "Bengaluru, India",
    type: "current",
    summary:
      "Building full-stack software applications, retrieval-augmented GenAI products, and explainable AI tools while exploring impactful software engineering opportunities.",
    highlights: [
      "Architecting RAG pipelines, intelligent full-stack systems & interactive 3D web experiences",
      "Hands-on engineering across AWS, Oracle OCI AI & Vector Search, Python, Java & React",
      "Ready to contribute immediately to engineering and AI product teams",
    ],
    badge: "AVAILABLE NOW",
  },
];
