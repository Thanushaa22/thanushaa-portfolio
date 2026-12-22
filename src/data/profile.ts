export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  external?: boolean;
}

export const PROFILE = {
  monogram: "TM",
  firstName: "Thanusha",
  fullName: "Thanusha M",
  roleBadge: "Software Engineer & AI Builder",
  headlinePrimary: "Hi, I'm Thanusha.",
  headlineSecondary: "I build intelligent digital experiences.",
  heroDescription:
    "Software Engineer passionate about building scalable applications, intelligent AI solutions and meaningful digital products.",
  availabilityText: "Available for full-time opportunities and collaborations.",
  availabilityShort: "AVAILABLE FOR OPPORTUNITIES",
  location: "Bengaluru, India",
  timezone: "Asia/Kolkata",
  educationHighlight: "MCA Graduate · Presidency University (CGPA: 8.64)",
  email: "thanushamanjunath2233@gmail.com",
  phone: "+91 9606360409",
  phoneHref: "tel:+919606360409",
  resumePath: process.env.NEXT_PUBLIC_RESUME_PATH || "/resume/Thanusha_M_Resume.pdf",
  portrait: {
    heroImage: "/images/thanusha-card-cutout.png",
    cardImage: "/images/thanusha-real-card.jpg",
    filterCss:
      "grayscale(100%) sepia(24%) saturate(135%) hue-rotate(-6deg) contrast(1.07) brightness(1.03)",
    alt: "Animated 3D character portrait of Thanusha M in monochrome and champagne gold studio lighting",
    cardAlt: "Studio portrait of Thanusha M, Software Engineer",
  },
  preloaderTitles: [
    "Software Engineer",
    "Full-Stack Developer",
    "AI & GenAI Developer",
    "Creative Technologist",
    "Problem Solver",
  ],
  heroRotatingRoles: [
    { index: "01", label: "Software Engineering", code: "SWE // SYSTEMS" },
    { index: "02", label: "Full-Stack Development", code: "FS // ARCHITECTURE" },
    { index: "03", label: "Artificial Intelligence", code: "AI // INTELLIGENCE" },
    { index: "04", label: "Generative AI", code: "GENAI // RAG & LLMS" },
    { index: "05", label: "Cloud Computing", code: "CLOUD // INFRASTRUCTURE" },
  ],
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/thanusha2233",
      handle: "/in/thanusha2233",
      external: true,
    },
    {
      label: "GitHub",
      href: "https://github.com/thanushaa22",
      handle: "@thanushaa22",
      external: true,
    },
    {
      label: "Previous Portfolio",
      href: "https://thanusha-portfolio.vercel.app/",
      handle: "thanusha-portfolio.vercel.app",
      external: true,
    },
    {
      label: "Email",
      href: "mailto:thanushamanjunath2233@gmail.com",
      handle: "thanushamanjunath2233@gmail.com",
      external: false,
    },
    {
      label: "Phone",
      href: "tel:+919606360409",
      handle: "+91 9606360409",
      external: false,
    },
  ] satisfies SocialLink[],
  abilityCard: {
    front: {
      name: "Thanusha M",
      title: "Software Engineer",
      subtitle: "MCA Graduate",
      monogram: "TM",
      availability: "Available for Full-Time & AI Collaborations",
      location: "Bengaluru · IST (UTC+5:30)",
    },
    backCategories: [
      {
        category: "Core Languages",
        items: ["Java", "Python", "JavaScript"],
      },
      {
        category: "Engineering Domains",
        items: [
          "Full-Stack Development",
          "Artificial Intelligence",
          "Generative AI",
        ],
      },
      {
        category: "Systems & Craft",
        items: ["SQL", "Cloud Computing", "Problem Solving"],
      },
    ],
  },
} as const;
