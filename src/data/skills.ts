export interface TechNode {
  id: string;
  name: string;
  category:
    | "Programming Languages"
    | "Frontend Engineering"
    | "Backend Engineering"
    | "Databases"
    | "Artificial Intelligence"
    | "Generative AI"
    | "Cloud & DevOps"
    | "Data Analytics";
  summary: string;
  projectSlugs: string[];
  connectedTo: string[];
}

export const TECH_CATEGORIES: TechNode["category"][] = [
  "Programming Languages",
  "Frontend Engineering",
  "Backend Engineering",
  "Databases",
  "Artificial Intelligence",
  "Generative AI",
  "Cloud & DevOps",
  "Data Analytics",
];

export const TECH_NODES: TechNode[] = [
  // Programming Languages
  {
    id: "python",
    name: "Python",
    category: "Programming Languages",
    summary: "Primary language for AI/ML models, RAG pipelines, Flask APIs, NLP, TTS, and data processing.",
    projectSlugs: [
      "enterprise-iq",
      "deepfake-detection-system",
      "web-mining-and-terrorism-analysis",
      "live-detection-people-safety",
      "pdf-translator-tts",
      "ecommerce-sales-dashboard",
      "voicesight",
    ],
    connectedTo: ["pytorch", "flask", "rag", "pandas", "streamlit"],
  },
  {
    id: "java",
    name: "Java",
    category: "Programming Languages",
    summary: "Object-oriented software engineering, structured backend logic, and algorithmic problem solving.",
    projectSlugs: ["disaster-relief-management-system"],
    connectedTo: ["sql", "mysql"],
  },
  {
    id: "javascript",
    name: "JavaScript / TS",
    category: "Programming Languages",
    summary: "Full-stack application logic powering React storefronts, 3D web views, and Node/Express services.",
    projectSlugs: [
      "maison-luxe-ecommerce",
      "urban-nexus-ai",
      "3d-construction-building",
      "disaster-relief-management-system",
    ],
    connectedTo: ["react", "nodejs", "webgl-3d"],
  },

  // Frontend Engineering
  {
    id: "react",
    name: "React.js",
    category: "Frontend Engineering",
    summary: "Component-driven interactive dashboards, e-commerce storefronts, and geospatial interfaces.",
    projectSlugs: [
      "maison-luxe-ecommerce",
      "urban-nexus-ai",
      "disaster-relief-management-system",
    ],
    connectedTo: ["javascript", "leaflet", "nodejs"],
  },
  {
    id: "webgl-3d",
    name: "3D Web & Spatial UI",
    category: "Frontend Engineering",
    summary: "Interactive browser-native 3D architectural building visualization and camera navigation.",
    projectSlugs: ["3d-construction-building"],
    connectedTo: ["javascript"],
  },
  {
    id: "leaflet",
    name: "Leaflet",
    category: "Frontend Engineering",
    summary: "Interactive geospatial mapping layers for smart-city telemetry and predictive alerts.",
    projectSlugs: ["urban-nexus-ai"],
    connectedTo: ["react", "mysql"],
  },
  {
    id: "streamlit",
    name: "Streamlit",
    category: "Frontend Engineering",
    summary: "Rapid interactive data science and NLP exploration interfaces in Python.",
    projectSlugs: ["web-mining-and-terrorism-analysis"],
    connectedTo: ["python", "nlp"],
  },

  // Backend Engineering
  {
    id: "nodejs",
    name: "Node.js & Express",
    category: "Backend Engineering",
    summary: "RESTful API orchestration, JWT security, and role-based access control backends.",
    projectSlugs: [
      "urban-nexus-ai",
      "disaster-relief-management-system",
    ],
    connectedTo: ["javascript", "mysql", "jwt-rbac"],
  },
  {
    id: "flask",
    name: "Flask",
    category: "Backend Engineering",
    summary: "Lightweight Python API server for PyTorch inference and OAuth smart-home webhooks.",
    projectSlugs: ["deepfake-detection-system", "voicesight"],
    connectedTo: ["python", "pytorch", "oauth"],
  },
  {
    id: "jwt-rbac",
    name: "JWT & RBAC",
    category: "Backend Engineering",
    summary: "Stateless token authentication and multi-role permission enforcement.",
    projectSlugs: ["disaster-relief-management-system"],
    connectedTo: ["nodejs", "oauth"],
  },

  // Databases
  {
    id: "mysql",
    name: "MySQL",
    category: "Databases",
    summary: "Normalized relational schemas for urban telemetry and disaster relief coordination records.",
    projectSlugs: [
      "urban-nexus-ai",
      "disaster-relief-management-system",
    ],
    connectedTo: ["nodejs", "sql"],
  },
  {
    id: "sql",
    name: "SQL",
    category: "Databases",
    summary: "Analytical querying, relational joins, aggregations, and data validation rules.",
    projectSlugs: [
      "ecommerce-sales-dashboard",
      "urban-nexus-ai",
      "disaster-relief-management-system",
    ],
    connectedTo: ["mysql", "pandas", "powerbi"],
  },
  {
    id: "vector-db",
    name: "Vector Search",
    category: "Databases",
    summary: "Dense semantic indexing and similarity retrieval for enterprise knowledge grounding.",
    projectSlugs: ["enterprise-iq"],
    connectedTo: ["rag", "embeddings"],
  },

  // Artificial Intelligence
  {
    id: "pytorch",
    name: "PyTorch & EfficientNet",
    category: "Artificial Intelligence",
    summary: "Deep learning classification and live detection inference pipelines.",
    projectSlugs: ["deepfake-detection-system", "live-detection-people-safety"],
    connectedTo: ["python", "gradcam", "flask"],
  },
  {
    id: "gradcam",
    name: "Grad-CAM (XAI)",
    category: "Artificial Intelligence",
    summary: "Gradient-weighted saliency heatmaps making computer vision predictions explainable.",
    projectSlugs: ["deepfake-detection-system"],
    connectedTo: ["pytorch"],
  },
  {
    id: "nlp",
    name: "NLP / TF-IDF / K-Means",
    category: "Artificial Intelligence",
    summary: "Text vectorization, unsupervised clustering, sentiment analysis, and safety detection cues.",
    projectSlugs: [
      "web-mining-and-terrorism-analysis",
      "live-detection-people-safety",
      "pdf-translator-tts",
    ],
    connectedTo: ["python", "streamlit", "pytorch"],
  },

  // Generative AI
  {
    id: "rag",
    name: "RAG Pipelines",
    category: "Generative AI",
    summary: "Retrieval-Augmented Generation grounding LLM synthesis in retrieved document chunks.",
    projectSlugs: ["enterprise-iq"],
    connectedTo: ["python", "embeddings", "llms", "vector-db"],
  },
  {
    id: "embeddings",
    name: "Semantic Embeddings",
    category: "Generative AI",
    summary: "Vector representations capturing contextual meaning across enterprise documents.",
    projectSlugs: ["enterprise-iq"],
    connectedTo: ["rag", "vector-db"],
  },
  {
    id: "llms",
    name: "LLM & Language AI",
    category: "Generative AI",
    summary: "Context-aware prompt orchestration, multilingual PDF translation, and Text-to-Speech.",
    projectSlugs: ["enterprise-iq", "pdf-translator-tts", "urban-nexus-ai"],
    connectedTo: ["rag", "python", "nlp"],
  },

  // Cloud & DevOps
  {
    id: "aws-oci",
    name: "Cloud & Live Hosting",
    category: "Cloud & DevOps",
    summary: "Deploying production web & AI apps across Vercel, Render, Streamlit Cloud, GitHub Pages, AWS, and OCI.",
    projectSlugs: [
      "enterprise-iq",
      "maison-luxe-ecommerce",
      "urban-nexus-ai",
      "web-mining-and-terrorism-analysis",
      "3d-construction-building",
    ],
    connectedTo: ["vector-db", "oauth", "react"],
  },
  {
    id: "oauth",
    name: "OAuth & Google Home",
    category: "Cloud & DevOps",
    summary: "Secure third-party account linking and smart-home voice fulfillment integrations.",
    projectSlugs: ["voicesight"],
    connectedTo: ["flask", "jwt-rbac"],
  },

  // Data Analytics
  {
    id: "pandas",
    name: "Pandas",
    category: "Data Analytics",
    summary: "Structured dataset transformation, normalization, and validation in Python.",
    projectSlugs: ["ecommerce-sales-dashboard"],
    connectedTo: ["python", "sql", "powerbi"],
  },
  {
    id: "powerbi",
    name: "Power BI",
    category: "Data Analytics",
    summary: "Executive business intelligence dashboards and interactive KPI modeling.",
    projectSlugs: ["ecommerce-sales-dashboard"],
    connectedTo: ["pandas", "sql"],
  },
];
