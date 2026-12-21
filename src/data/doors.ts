export type DoorMotif =
  | "terminal"
  | "layers"
  | "neural"
  | "portal"
  | "analytics";

export interface DoorSpec {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  motif: DoorMotif;
  accentColor: string;
  doorSurfaceColor: string;
  frameColor: string;
  glowColor: string;
  highlights: string[];
  projectSlugs: string[];
  atmosphereNote: string;
  telemetryCode: string;
}

export const DOORS: DoorSpec[] = [
  {
    id: "door-01",
    number: "01",
    slug: "software-engineering",
    title: "Software Engineering",
    shortTitle: "Software Eng.",
    tagline: "Structured systems, resilient backends, and maintainable codebases.",
    description:
      "Architectural foundations built with object-oriented precision, clean data access layers, role-based security, and dependable testing workflows.",
    motif: "terminal",
    accentColor: "#D4AF37",
    doorSurfaceColor: "#262320",
    frameColor: "#161311",
    glowColor: "#F3DFAC",
    highlights: [
      "Java, Python & TypeScript foundations",
      "Role-based access control & JWT authentication",
      "Relational schema design & SQL workflows",
      "Modular debugging, validation & API testing",
    ],
    projectSlugs: [
      "disaster-relief-management-system",
      "deepfake-detection-system",
      "voicesight",
      "live-detection-people-safety",
      "pdf-translator-tts",
    ],
    atmosphereNote: "CHAMBER 01 // COMPILER & SYSTEM ARCHITECTURES",
    telemetryCode: "SYS.CORE::01",
  },
  {
    id: "door-02",
    number: "02",
    slug: "full-stack-development",
    title: "Full-Stack Development",
    shortTitle: "Full-Stack",
    tagline: "End-to-end digital products connecting responsive interfaces with live data.",
    description:
      "Luxury storefronts, geospatial smart-city consoles, interactive 3D web builds, and full-stack platforms engineered from component state down to persistence.",
    motif: "layers",
    accentColor: "#EDE6D8",
    doorSurfaceColor: "#3D221C",
    frameColor: "#1D120F",
    glowColor: "#D4AF37",
    highlights: [
      "React.js & interactive client state",
      "Node.js, Express.js & Flask REST services",
      "Role-based workflows & JWT access control",
      "MySQL relational persistence & API integration",
    ],
    projectSlugs: [
      "maison-luxe-ecommerce",
      "urban-nexus-ai",
      "3d-construction-building",
      "disaster-relief-management-system",
    ],
    atmosphereNote: "CHAMBER 02 // INTERFACE LAYERS & API TOPOLOGY",
    telemetryCode: "STACK.UI::02",
  },
  {
    id: "door-03",
    number: "03",
    slug: "ai-machine-learning",
    title: "AI & Machine Learning",
    shortTitle: "AI & ML",
    tagline: "Explainable vision models, NLP clustering, and real-time safety inference.",
    description:
      "Applied machine learning systems bridging deep neural networks, computer vision interpretability, real-time safety detection, and unsupervised text mining.",
    motif: "neural",
    accentColor: "#D4AF37",
    doorSurfaceColor: "#1A3027",
    frameColor: "#101B16",
    glowColor: "#F3DFAC",
    highlights: [
      "PyTorch & EfficientNet-B0 computer vision",
      "Grad-CAM visual explainability overlays",
      "TF-IDF, K-Means clustering & sentiment NLP",
      "Live safety detection & predictive alert models",
    ],
    projectSlugs: [
      "deepfake-detection-system",
      "live-detection-people-safety",
      "urban-nexus-ai",
      "web-mining-and-terrorism-analysis",
      "enterprise-iq",
    ],
    atmosphereNote: "CHAMBER 03 // NEURAL LATENTS & EXPLAINABILITY LAB",
    telemetryCode: "ML.MODEL::03",
  },
  {
    id: "door-04",
    number: "04",
    slug: "generative-ai-llms",
    title: "Generative AI & LLMs",
    shortTitle: "GenAI & LLMs",
    tagline: "Context-aware RAG pipelines, vector retrieval, and language-speech AI.",
    description:
      "Enterprise document intelligence combining semantic chunking, vector embeddings, large language model synthesis, and multilingual translation/TTS pipelines.",
    motif: "portal",
    accentColor: "#F3DFAC",
    doorSurfaceColor: "#35191F",
    frameColor: "#1B0D10",
    glowColor: "#D4AF37",
    highlights: [
      "Retrieval-Augmented Generation (RAG) architecture",
      "Semantic vector search & embedding pipelines",
      "Enterprise document ingestion & context grounding",
      "Multilingual document translation & Text-to-Speech",
    ],
    projectSlugs: [
      "enterprise-iq",
      "pdf-translator-tts",
      "urban-nexus-ai",
    ],
    atmosphereNote: "CHAMBER 04 // VECTOR EMBEDDINGS & RAG PORTAL",
    telemetryCode: "GENAI.RAG::04",
  },
  {
    id: "door-05",
    number: "05",
    slug: "data-analytics",
    title: "Data, Cloud & Spatial",
    shortTitle: "Data & Cloud",
    tagline: "Analytical dashboards, OAuth smart-device bridges, and 3D spatial web.",
    description:
      "Uniting Python/SQL business intelligence pipelines, cloud-connected OAuth smart-home camera integration, and interactive Three.js architectural environments.",
    motif: "analytics",
    accentColor: "#D4AF37",
    doorSurfaceColor: "#1B2534",
    frameColor: "#10161F",
    glowColor: "#F3DFAC",
    highlights: [
      "Python, Pandas & SQL business reporting",
      "Power BI & Streamlit visual analytics",
      "Google Home OAuth smart-camera cloud bridges",
      "Interactive 3D spatial web & cloud foundations",
    ],
    projectSlugs: [
      "ecommerce-sales-dashboard",
      "web-mining-and-terrorism-analysis",
      "3d-construction-building",
      "voicesight",
    ],
    atmosphereNote: "CHAMBER 05 // ANALYTICS, CLOUD & SPATIAL TELEMETRY",
    telemetryCode: "DATA.CLOUD::05",
  },
];

export function getDoorBySlug(slug: string): DoorSpec | undefined {
  return DOORS.find((d) => d.slug === slug);
}
