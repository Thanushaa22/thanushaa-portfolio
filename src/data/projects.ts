export interface ArchitectureNode {
  id: string;
  label: string;
  role: string;
  layer: "client" | "service" | "intelligence" | "data";
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ProjectCaseStudy {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  categorySlugs: string[];
  primaryDomain: string;
  year: string;
  statusNote: string;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  techStack: string[];
  keyFeatures: string[];
  developmentChallenges: string[];
  architecture: {
    summary: string;
    nodes: ArchitectureNode[];
    edges: ArchitectureEdge[];
  };
  interfacePreview: {
    caption: string;
    modules: { title: string; detail: string; tag: string }[];
  };
  links: {
    githubUrl: string;
    githubLabel: string;
    liveUrl: string | null;
    liveLabel: string;
  };
  accentColor: string;
}

export const GITHUB_PROFILE_URL = "https://github.com/thanushaa22";

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "enterprise-iq",
    number: "01",
    title: "EnterpriseIQ",
    subtitle: "Context-aware enterprise RAG knowledge assistant for semantic document intelligence.",
    categorySlugs: ["generative-ai-llms", "ai-machine-learning"],
    primaryDomain: "Generative AI & LLMs",
    year: "2025",
    statusNote: "Live Deployment",
    overview:
      "EnterpriseIQ is an enterprise knowledge retrieval assistant built on Retrieval-Augmented Generation (RAG) to turn unstructured internal documents into grounded, context-aware answers with traceable retrieval context.",
    problemStatement:
      "Organizations accumulate policy documents, technical runbooks, and operational documentation across disconnected folders. Standard keyword search misses semantic intent, while ungrounded LLMs risk hallucinating critical procedures.",
    proposedSolution:
      "Designed a structured document processing and retrieval architecture that parses, chunks, and embeds enterprise files into a semantic vector index, retrieving top-matching context passages before synthesizing grounded LLM responses.",
    techStack: [
      "Python",
      "Retrieval-Augmented Generation (RAG)",
      "Large Language Models",
      "Vector Embeddings",
      "Semantic Search",
      "Document Processing",
    ],
    keyFeatures: [
      "Automated document ingestion, normalization, and semantic chunking pipeline",
      "Vector embedding generation for meaning-based semantic retrieval beyond exact keywords",
      "Context-aware LLM prompt assembly grounded in retrieved enterprise passages",
      "Live hosted deployment for interactive document Q&A workflows",
    ],
    developmentChallenges: [
      "Balancing chunk sizes and overlap so technical context remains intact without diluting retrieval precision.",
      "Designing prompt guardrails that keep LLM synthesis anchored to retrieved source fragments.",
      "Structuring the ingestion pipeline cleanly to handle varied document layouts.",
    ],
    architecture: {
      summary: "Enterprise Docs → Document Processor → Vector Embeddings → Context-Aware LLM Synthesis",
      nodes: [
        { id: "docs", label: "Enterprise Docs", role: "Source knowledge base", layer: "data" },
        { id: "ingest", label: "Document Processor", role: "Parsing & chunking", layer: "service" },
        { id: "embed", label: "Vector Index", role: "Semantic embeddings", layer: "intelligence" },
        { id: "llm", label: "LLM Synthesis", role: "Grounded responses", layer: "intelligence" },
      ],
      edges: [
        { from: "docs", to: "ingest", label: "Parse" },
        { from: "ingest", to: "embed", label: "Embed" },
        { from: "embed", to: "llm", label: "Top-k context" },
      ],
    },
    interfacePreview: {
      caption: "Interactive system blueprint — view the live deployment or repository below.",
      modules: [
        { title: "Document Ingestion", detail: "Parses files into indexed semantic segments", tag: "PIPELINE" },
        { title: "Vector Retrieval", detail: "Matches natural-language queries against embeddings", tag: "VECTOR" },
        { title: "Grounded Synthesis", detail: "Generates answers constrained to retrieved context", tag: "RAG" },
      ],
    },
    links: {
      githubUrl: "https://github.com/Thanushaa22/EnterpriseIQ",
      githubLabel: "GitHub Repository",
      liveUrl: "https://enterprise-iq.onrender.com",
      liveLabel: "Live Deployment",
    },
    accentColor: "#E4CA92",
  },
  {
    slug: "deepfake-detection-system",
    number: "02",
    title: "AI-Based Deepfake Detection",
    subtitle: "Explainable image classification pipeline using EfficientNet-B0, PyTorch, Grad-CAM, and Flask.",
    categorySlugs: ["ai-machine-learning", "software-engineering"],
    primaryDomain: "Explainable Computer Vision",
    year: "2025",
    statusNote: "Explainable AI System",
    overview:
      "An explainable deepfake detection web application combining an EfficientNet-B0 PyTorch classifier with Grad-CAM saliency heatmaps served through a Flask inference interface.",
    problemStatement:
      "Black-box deepfake classifiers output a binary label without showing which facial regions triggered suspicion, making verification difficult for human reviewers.",
    proposedSolution:
      "Integrated PyTorch EfficientNet-B0 inference with Grad-CAM gradient visualization inside a Flask service so users receive both classification output and visual region-level explainability.",
    techStack: [
      "Python",
      "PyTorch",
      "EfficientNet-B0",
      "Grad-CAM",
      "Flask",
      "Explainable AI",
    ],
    keyFeatures: [
      "Deep image classification powered by EfficientNet-B0 in PyTorch",
      "Grad-CAM visual heatmaps highlighting influential image regions behind predictions",
      "Flask web backend handling image upload, preprocessing, and inference delivery",
      "Transparent explainable-AI presentation built for human-in-the-loop inspection",
    ],
    developmentChallenges: [
      "Aligning PyTorch tensor preprocessing consistently between model training and Flask inference.",
      "Generating crisp Grad-CAM overlays aligned accurately with original uploaded image dimensions.",
      "Handling synchronous image inference cleanly within lightweight Flask request lifecycles.",
    ],
    architecture: {
      summary: "Image Upload → Flask Preprocessing → PyTorch EfficientNet-B0 → Grad-CAM Heatmap Overlay",
      nodes: [
        { id: "upload", label: "Upload Client", role: "Image submission", layer: "client" },
        { id: "flask", label: "Flask Server", role: "Preprocessing & routing", layer: "service" },
        { id: "enet", label: "EfficientNet-B0", role: "PyTorch classifier", layer: "intelligence" },
        { id: "gradcam", label: "Grad-CAM Engine", role: "Saliency heatmap", layer: "intelligence" },
      ],
      edges: [
        { from: "upload", to: "flask", label: "Image payload" },
        { from: "flask", to: "enet", label: "Normalized tensor" },
        { from: "enet", to: "gradcam", label: "Feature gradients" },
        { from: "gradcam", to: "upload", label: "Prediction + map" },
      ],
    },
    interfacePreview: {
      caption: "Explainable inference architecture — source repository linked directly below.",
      modules: [
        { title: "EfficientNet-B0", detail: "PyTorch forward pass on uploaded media", tag: "PYTORCH" },
        { title: "Grad-CAM Overlay", detail: "Visualizes regions driving classification", tag: "XAI" },
        { title: "Flask Inference API", detail: "Validates inputs and returns diagnostics", tag: "FLASK" },
      ],
    },
    links: {
      githubUrl: "https://github.com/Thanushaa22/AI-Based-Deepfake-Detection",
      githubLabel: "GitHub Repository",
      liveUrl: null,
      liveLabel: "Available via GitHub Repository",
    },
    accentColor: "#C8A45D",
  },
  {
    slug: "maison-luxe-ecommerce",
    number: "03",
    title: "Maison Luxe E-Commerce",
    subtitle: "Full-stack luxury e-commerce web storefront deployed live on Vercel.",
    categorySlugs: ["full-stack-development", "software-engineering"],
    primaryDomain: "Full-Stack E-Commerce",
    year: "2025",
    statusNote: "Live Deployment",
    overview:
      "Maison Luxe is a full-stack luxury e-commerce web application built to deliver curated product discovery, interactive shopping workflows, and clean storefront presentation.",
    problemStatement:
      "Online retail storefronts often struggle to pair refined editorial presentation with responsive catalog browsing and cart state management.",
    proposedSolution:
      "Engineered a modern full-stack web storefront deployed on Vercel with responsive product browsing, stateful cart interaction, and clean component architecture.",
    techStack: [
      "Full-Stack Web",
      "React / JavaScript",
      "Responsive UI",
      "E-Commerce Workflows",
      "Vercel Deployment",
    ],
    keyFeatures: [
      "Curated editorial storefront layout tailored for luxury product presentation",
      "Interactive product browsing and stateful shopping bag management",
      "Responsive mobile-first layout deployed live on Vercel",
      "Clean component separation for catalog, product details, and checkout flow",
    ],
    developmentChallenges: [
      "Maintaining fluid visual responsiveness across dense catalog grids on desktop and mobile.",
      "Keeping cart and product filter state synchronized without jarring page reloads.",
      "Balancing rich editorial imagery with fast production load times.",
    ],
    architecture: {
      summary: "Storefront UI → Interactive Catalog & Cart State → API / Data Layer → Vercel Edge Delivery",
      nodes: [
        { id: "ui", label: "Storefront UI", role: "Editorial catalog views", layer: "client" },
        { id: "state", label: "Cart & Filter State", role: "Shopping interactions", layer: "service" },
        { id: "data", label: "Product Catalog", role: "Structured inventory", layer: "data" },
        { id: "edge", label: "Vercel Hosting", role: "Production delivery", layer: "service" },
      ],
      edges: [
        { from: "ui", to: "state", label: "User actions" },
        { from: "data", to: "ui", label: "Catalog feed" },
        { from: "state", to: "edge", label: "Live session" },
      ],
    },
    interfacePreview: {
      caption: "Live e-commerce storefront — explore the deployed site and GitHub repository below.",
      modules: [
        { title: "Editorial Catalog", detail: "Curated product discovery and detail pages", tag: "UI" },
        { title: "Shopping Bag State", detail: "Responsive cart updates and item management", tag: "STATE" },
        { title: "Vercel Production", detail: "Live hosted e-commerce experience", tag: "LIVE" },
      ],
    },
    links: {
      githubUrl: "https://github.com/Thanushaa22/Maison_Luxe_Ecommerce",
      githubLabel: "GitHub Repository",
      liveUrl: "https://maison-luxe-ecommerce.vercel.app",
      liveLabel: "Live Deployment",
    },
    accentColor: "#E4CA92",
  },
  {
    slug: "urban-nexus-ai",
    number: "04",
    title: "Urban Nexus AI",
    subtitle: "AI-powered smart city intelligence platform uniting geospatial dashboards and predictive alerts.",
    categorySlugs: ["full-stack-development", "ai-machine-learning", "generative-ai-llms", "data-analytics"],
    primaryDomain: "Full-Stack & Smart City AI",
    year: "2025",
    statusNote: "Live Deployment",
    overview:
      "Urban Nexus AI is a smart city intelligence platform combining interactive geospatial mapping with backend data management and predictive alert workflows to surface urban anomalies and operational status.",
    problemStatement:
      "Municipal and urban operations often track spatial incidents, infrastructure status, and predictive risk signals in separate tools without a unified map-first operational interface.",
    proposedSolution:
      "Built a full-stack React.js and Node.js/Express.js platform backed by MySQL and Leaflet geospatial visualization, bringing live map layers and predictive alerts into one cohesive command console.",
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "Leaflet",
      "Geospatial Dashboards",
      "Predictive Alerts",
    ],
    keyFeatures: [
      "Interactive Leaflet geospatial map visualization for urban zone inspection",
      "Predictive alert workflows highlighting emerging spatial patterns and risk zones",
      "RESTful Express.js backend orchestrating structured MySQL city records",
      "Deployed live for interactive smart-city monitoring walkthroughs",
    ],
    developmentChallenges: [
      "Keeping Leaflet map markers, overlays, and filter state responsive alongside backend updates.",
      "Designing normalized MySQL schemas for spatial coordinates, alert metadata, and status histories.",
      "Structuring predictive alert thresholds cleanly for situational clarity.",
    ],
    architecture: {
      summary: "React + Leaflet Client ↔ Node/Express REST API ↔ MySQL Spatial Records & Predictive Alert Engine",
      nodes: [
        { id: "map", label: "React + Leaflet UI", role: "Geospatial dashboard", layer: "client" },
        { id: "api", label: "Express.js API", role: "REST orchestration", layer: "service" },
        { id: "alerts", label: "Predictive Engine", role: "Risk & alert scoring", layer: "intelligence" },
        { id: "db", label: "MySQL Store", role: "Urban telemetry data", layer: "data" },
      ],
      edges: [
        { from: "map", to: "api", label: "Query zones" },
        { from: "api", to: "db", label: "SQL read/write" },
        { from: "db", to: "alerts", label: "Telemetry feed" },
        { from: "alerts", to: "map", label: "Alert overlays" },
      ],
    },
    interfacePreview: {
      caption: "Smart city geospatial console — open the live deployment or GitHub repository below.",
      modules: [
        { title: "Leaflet Map Canvas", detail: "Interactive multi-layer city zone visualization", tag: "GEOSPATIAL" },
        { title: "Predictive Alerts", detail: "Prioritized urban anomaly notifications", tag: "AI ALERTS" },
        { title: "Express + MySQL", detail: "Structured persistence for city operational state", tag: "BACKEND" },
      ],
    },
    links: {
      githubUrl: "https://github.com/Thanushaa22/Urban-Nexus",
      githubLabel: "GitHub Repository",
      liveUrl: "https://urban-nexus-deploy.vercel.app/",
      liveLabel: "Live Deployment",
    },
    accentColor: "#C8A45D",
  },
  {
    slug: "web-mining-and-terrorism-analysis",
    number: "05",
    title: "Web Data Mining & Terrorism Analysis",
    subtitle: "Unsupervised NLP clustering and sentiment analysis pipeline built with Python, TF-IDF, K-Means, and Streamlit.",
    categorySlugs: ["ai-machine-learning", "data-analytics"],
    primaryDomain: "NLP & Text Mining",
    year: "2024",
    statusNote: "Live Streamlit App",
    overview:
      "An analytical web-mining and NLP exploration tool built with Python and Streamlit that extracts thematic clusters and sentiment patterns from unstructured text corpora using TF-IDF and K-Means.",
    problemStatement:
      "Large volumes of unstructured web articles and event reports are difficult to categorize manually into coherent thematic patterns and sentiment distributions.",
    proposedSolution:
      "Constructed a Python text preprocessing and vectorization pipeline using TF-IDF feature weighting, K-Means clustering, and sentiment scoring, surfaced inside a live Streamlit dashboard.",
    techStack: [
      "Python",
      "NLP",
      "TF-IDF",
      "K-Means Clustering",
      "Sentiment Analysis",
      "Streamlit",
    ],
    keyFeatures: [
      "Text cleaning, tokenization, and TF-IDF vector feature extraction",
      "K-Means unsupervised clustering to group related narrative themes",
      "Sentiment polarity analysis across clustered text documents",
      "Live interactive Streamlit application for exploring clusters and distributions",
    ],
    developmentChallenges: [
      "Tuning stop-word filtering and TF-IDF n-gram parameters to surface meaningful topic terms.",
      "Evaluating K-Means cluster count stability across noisy unstructured text records.",
      "Presenting multi-dimensional NLP outputs clearly in a lightweight Streamlit layout.",
    ],
    architecture: {
      summary: "Text Corpus → NLP Cleaning & TF-IDF → K-Means + Sentiment Scoring → Live Streamlit Explorer",
      nodes: [
        { id: "corpus", label: "Text Corpus", role: "Raw web text data", layer: "data" },
        { id: "tfidf", label: "TF-IDF Vectorizer", role: "Term weighting", layer: "intelligence" },
        { id: "kmeans", label: "K-Means + Sentiment", role: "Clustering & polarity", layer: "intelligence" },
        { id: "streamlit", label: "Streamlit App", role: "Interactive explorer", layer: "client" },
      ],
      edges: [
        { from: "corpus", to: "tfidf", label: "Preprocess" },
        { from: "tfidf", to: "kmeans", label: "Feature matrix" },
        { from: "kmeans", to: "streamlit", label: "Cluster insights" },
      ],
    },
    interfacePreview: {
      caption: "Live Streamlit NLP explorer — launch the demo or inspect the code on GitHub below.",
      modules: [
        { title: "TF-IDF Matrix", detail: "Weights salient keywords across documents", tag: "NLP" },
        { title: "K-Means Clusters", detail: "Discovers unsupervised thematic groupings", tag: "ML" },
        { title: "Streamlit Demo", detail: "Interactive visualization of clusters & sentiment", tag: "LIVE" },
      ],
    },
    links: {
      githubUrl: "https://github.com/Thanushaa22/web-data-mining-terrorism",
      githubLabel: "GitHub Repository",
      liveUrl: "https://web-data-mining-terrorism-k3ytqpgwpj3oshvtrvan4s.streamlit.app/",
      liveLabel: "Live Streamlit Demo",
    },
    accentColor: "#E4CA92",
  },
  {
    slug: "3d-construction-building",
    number: "06",
    title: "3D Construction Building",
    subtitle: "Interactive 3D architectural building visualization and spatial web experience.",
    categorySlugs: ["full-stack-development", "software-engineering", "data-analytics"],
    primaryDomain: "3D Web & Spatial UI",
    year: "2025",
    statusNote: "Live GitHub Pages",
    overview:
      "An interactive 3D construction and architectural building web experience hosted on GitHub Pages, enabling spatial exploration of structural geometry directly in the browser.",
    problemStatement:
      "Static architectural blueprints and 2D floor diagrams fail to convey spatial depth, elevation, and structural proportion to non-technical stakeholders.",
    proposedSolution:
      "Built a browser-native 3D interactive building visualization with camera controls and clean spatial rendering, deployed directly on GitHub Pages for zero-install viewing.",
    techStack: [
      "3D Web Graphics",
      "JavaScript",
      "HTML5 / CSS3",
      "Interactive Spatial View",
      "GitHub Pages",
    ],
    keyFeatures: [
      "Interactive 3D architectural building model rendered directly in the browser",
      "Responsive camera inspection and spatial perspective navigation",
      "Lightweight web bundle hosted live on GitHub Pages",
      "Clean geometric presentation suited for architectural walkthroughs",
    ],
    developmentChallenges: [
      "Keeping 3D spatial navigation smooth and intuitive across desktop and trackpad inputs.",
      "Balancing geometric fidelity with fast browser asset loading.",
      "Maintaining clean viewport framing without overlapping controls.",
    ],
    architecture: {
      summary: "3D Scene Geometry → Interactive Camera Controls → Browser Render Loop → GitHub Pages Hosting",
      nodes: [
        { id: "geo", label: "Building Geometry", role: "Structural 3D scene", layer: "data" },
        { id: "cam", label: "Camera Controller", role: "Orbit & inspection", layer: "service" },
        { id: "render", label: "Web Render Engine", role: "Real-time framing", layer: "intelligence" },
        { id: "pages", label: "GitHub Pages", role: "Live web access", layer: "client" },
      ],
      edges: [
        { from: "geo", to: "render", label: "Mesh data" },
        { from: "cam", to: "render", label: "View matrix" },
        { from: "render", to: "pages", label: "Live canvas" },
      ],
    },
    interfacePreview: {
      caption: "Live 3D architectural preview — launch the hosted experience or view source on GitHub.",
      modules: [
        { title: "3D Spatial Model", detail: "Interactive structural building elevation", tag: "3D WEB" },
        { title: "Camera Controls", detail: "Smooth inspection around building axes", tag: "INTERACTION" },
        { title: "GitHub Pages", detail: "Instant browser-ready deployment", tag: "LIVE" },
      ],
    },
    links: {
      githubUrl: "https://github.com/Thanushaa22/3D-Construction-Building",
      githubLabel: "GitHub Repository",
      liveUrl: "https://thanushaa22.github.io/3D-Construction-Building/",
      liveLabel: "Live Demo",
    },
    accentColor: "#E4CA92",
  },
  {
    slug: "disaster-relief-management-system",
    number: "07",
    title: "Disaster Relief Management System",
    subtitle: "Role-based full-stack coordination platform using React.js, Node.js, Express.js, MySQL, and JWT.",
    categorySlugs: ["full-stack-development", "software-engineering"],
    primaryDomain: "Full-Stack & RBAC Systems",
    year: "2024",
    statusNote: "Civic Coordination Platform",
    overview:
      "A full-stack disaster relief coordination application engineered with React.js, Node.js, Express.js, and MySQL, enforcing JWT authentication and role-based access control across responders and administrators.",
    problemStatement:
      "During emergency relief operations, unauthenticated or poorly structured portals risk data conflicts, delayed resource allocation, and unauthorized edits to critical supply records.",
    proposedSolution:
      "Implemented a centralized REST architecture secured with stateless JWT tokens and role-based authorization, ensuring each stakeholder interacts strictly with their authorized relief workflows.",
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "JWT Authentication",
      "Role-Based Access Control",
    ],
    keyFeatures: [
      "Stateless JWT authentication with protected Express.js middleware routes",
      "Role-based access control separating coordinator, volunteer, and admin capabilities",
      "Relational MySQL database tracking relief resources, requests, and allocations",
      "Responsive React.js interface tailored for rapid status updates",
    ],
    developmentChallenges: [
      "Enforcing consistent RBAC checks across both frontend route guards and backend Express middleware.",
      "Designing relational MySQL tables that preserve auditability during rapid supply updates.",
      "Handling token expiration and validation errors gracefully in the React client.",
    ],
    architecture: {
      summary: "React.js Client → JWT Auth Middleware → Express.js Controllers → MySQL Relief Database",
      nodes: [
        { id: "react", label: "React.js Console", role: "Role-aware UI", layer: "client" },
        { id: "jwt", label: "JWT + RBAC Guard", role: "Token & role check", layer: "service" },
        { id: "express", label: "Express.js API", role: "Relief endpoints", layer: "service" },
        { id: "mysql", label: "MySQL Database", role: "Resource ledger", layer: "data" },
      ],
      edges: [
        { from: "react", to: "jwt", label: "Bearer JWT" },
        { from: "jwt", to: "express", label: "Verified role" },
        { from: "express", to: "mysql", label: "Parameterized SQL" },
      ],
    },
    interfacePreview: {
      caption: "Relief coordination platform — full source code linked on GitHub below.",
      modules: [
        { title: "JWT Security Layer", detail: "Token verification and role claims validation", tag: "SECURITY" },
        { title: "RBAC Route Guards", detail: "Enforces role boundaries across endpoints", tag: "RBAC" },
        { title: "MySQL Relief Store", detail: "Structured resource and request records", tag: "MYSQL" },
      ],
    },
    links: {
      githubUrl: "https://github.com/Thanushaa22/disaster-relief-app",
      githubLabel: "GitHub Repository",
      liveUrl: null,
      liveLabel: "Available via GitHub Repository",
    },
    accentColor: "#C8A45D",
  },
  {
    slug: "voicesight",
    number: "08",
    title: "VoiceSight",
    subtitle: "Smart-home camera integration bridging Google Home voice workflows, Flask, and OAuth security.",
    categorySlugs: ["data-analytics", "software-engineering"],
    primaryDomain: "Smart Home & OAuth Integration",
    year: "2024",
    statusNote: "Connected Device Integration",
    overview:
      "VoiceSight connects smart-home camera feeds with Google Home voice-triggered workflows through a Flask backend secured by OAuth authentication.",
    problemStatement:
      "Connecting custom camera endpoints with consumer voice ecosystems requires strict OAuth account linking, token lifecycle handling, and reliable webhook fulfillment.",
    proposedSolution:
      "Engineered a Flask integration server implementing OAuth authorization flows and Google Home smart-home fulfillment endpoints for seamless voice-assisted camera control.",
    techStack: [
      "Google Home Integration",
      "Flask",
      "OAuth",
      "Smart-Home Camera Integration",
      "Python",
    ],
    keyFeatures: [
      "OAuth 2.0 account linking and token validation in Flask",
      "Google Home smart-home intent handling and fulfillment responses",
      "Camera device state and stream integration architecture",
      "Clean Python backend handling secure smart-home webhook requests",
    ],
    developmentChallenges: [
      "Configuring OAuth authorization code and token refresh flows compliant with Google Home requirements.",
      "Validating smart-home fulfillment payloads reliably during voice intent testing.",
      "Separating device integration logic cleanly from authentication middleware in Flask.",
    ],
    architecture: {
      summary: "Google Home Assistant → OAuth 2.0 Token Exchange → Flask Fulfillment Server → Smart Camera Feed",
      nodes: [
        { id: "ghome", label: "Google Home", role: "Voice intent trigger", layer: "client" },
        { id: "oauth", label: "OAuth 2.0 Flow", role: "Account linking", layer: "service" },
        { id: "flask", label: "Flask Backend", role: "Webhook fulfillment", layer: "service" },
        { id: "cam", label: "Smart Camera", role: "Connected device feed", layer: "data" },
      ],
      edges: [
        { from: "ghome", to: "oauth", label: "Link account" },
        { from: "ghome", to: "flask", label: "Voice intent" },
        { from: "flask", to: "cam", label: "Device command" },
      ],
    },
    interfacePreview: {
      caption: "VoiceSight smart-home architecture — full repository linked on GitHub below.",
      modules: [
        { title: "OAuth Account Link", detail: "Secures Google Home to backend identity", tag: "OAUTH" },
        { title: "Flask Fulfillment", detail: "Processes smart-home intent webhooks", tag: "FLASK" },
        { title: "Camera Bridge", detail: "Connects smart-home camera capabilities", tag: "IOT" },
      ],
    },
    links: {
      githubUrl: "https://github.com/Thanushaa22/Google-Home-Smart-Device-Integration-Project-VoiceSight-",
      githubLabel: "GitHub Repository",
      liveUrl: null,
      liveLabel: "Available via GitHub Repository",
    },
    accentColor: "#E4CA92",
  },
  {
    slug: "live-detection-people-safety",
    number: "09",
    title: "Live Detection of People Safety",
    subtitle: "Real-time people safety detection pipeline combining NLP and Deep Learning.",
    categorySlugs: ["ai-machine-learning", "software-engineering"],
    primaryDomain: "NLP & Deep Learning",
    year: "2025",
    statusNote: "AI Safety Pipeline",
    overview:
      "A real-time people safety monitoring system combining Natural Language Processing (NLP) and Deep Learning models to identify risk cues and surface timely safety alerts.",
    problemStatement:
      "Manual review of continuous feeds and text/signal streams delays early recognition of safety-critical situations.",
    proposedSolution:
      "Integrated deep learning inference with NLP classification pipelines in Python to evaluate incoming signals continuously and flag safety anomalies.",
    techStack: [
      "Python",
      "Deep Learning",
      "Natural Language Processing",
      "Real-Time Detection",
      "Safety Classification",
    ],
    keyFeatures: [
      "Combined NLP and Deep Learning inference workflow for safety evaluation",
      "Continuous real-time signal processing pipeline",
      "Modular detection architecture separating preprocessing and model inference",
      "Clear alert classification for rapid human review",
    ],
    developmentChallenges: [
      "Coordinating low-latency preprocessing across real-time detection streams.",
      "Tuning classification confidence thresholds to minimize false-positive safety alerts.",
      "Integrating NLP text cues cleanly alongside deep learning inference logic.",
    ],
    architecture: {
      summary: "Live Input Stream → Preprocessing → Deep Learning & NLP Models → Safety Alert Output",
      nodes: [
        { id: "stream", label: "Live Stream", role: "Real-time input", layer: "data" },
        { id: "prep", label: "Signal Processor", role: "Feature extraction", layer: "service" },
        { id: "model", label: "DL + NLP Engine", role: "Safety inference", layer: "intelligence" },
        { id: "alert", label: "Safety Console", role: "Alert output", layer: "client" },
      ],
      edges: [
        { from: "stream", to: "prep", label: "Ingest" },
        { from: "prep", to: "model", label: "Features" },
        { from: "model", to: "alert", label: "Detection status" },
      ],
    },
    interfacePreview: {
      caption: "Live Detection architecture — view complete source repository on GitHub below.",
      modules: [
        { title: "Deep Learning Core", detail: "Real-time model inference on incoming signals", tag: "DL" },
        { title: "NLP Pipeline", detail: "Extracts semantic risk context", tag: "NLP" },
        { title: "Safety Triage", detail: "Surfaces detection state cleanly", tag: "ALERT" },
      ],
    },
    links: {
      githubUrl: "https://github.com/Thanushaa22/Live-Detection",
      githubLabel: "GitHub Repository",
      liveUrl: null,
      liveLabel: "Available via GitHub Repository",
    },
    accentColor: "#C8A45D",
  },
  {
    slug: "pdf-translator-tts",
    number: "10",
    title: "PDF Translator with Text-to-Speech",
    subtitle: "Accessible document utility translating PDF content and synthesizing spoken audio output.",
    categorySlugs: ["generative-ai-llms", "ai-machine-learning", "software-engineering"],
    primaryDomain: "Language & Speech AI",
    year: "2025",
    statusNote: "Language & Audio Utility",
    overview:
      "A Python-powered PDF translation and text-to-speech application that extracts text from uploaded PDF documents, translates content across languages, and generates spoken audio playback.",
    problemStatement:
      "Multilingual PDF documents remain inaccessible to readers who need instant language translation or auditory playback without manual copy-paste workflows.",
    proposedSolution:
      "Built an end-to-end document processing pipeline combining PDF text extraction, automated language translation, and text-to-speech synthesis in one streamlined workflow.",
    techStack: [
      "Python",
      "PDF Text Extraction",
      "Language Translation",
      "Text-to-Speech (TTS)",
      "NLP",
    ],
    keyFeatures: [
      "Automated multi-page text extraction from PDF files",
      "Target-language translation preserving readable paragraph flow",
      "Integrated Text-to-Speech audio synthesis for accessible listening",
      "Clean end-to-end pipeline from document upload to translated audio",
    ],
    developmentChallenges: [
      "Handling multi-line breaks and irregular PDF formatting cleanly before translation.",
      "Segmenting longer documents so translation and TTS synthesis remain reliable.",
      "Aligning translated text output smoothly with spoken audio generation.",
    ],
    architecture: {
      summary: "PDF Document → Text Extraction → Translation Engine → Text-to-Speech Audio Output",
      nodes: [
        { id: "pdf", label: "PDF Input", role: "Source document", layer: "data" },
        { id: "extract", label: "Text Extractor", role: "Clean text parsing", layer: "service" },
        { id: "translate", label: "Translator", role: "Multilingual mapping", layer: "intelligence" },
        { id: "tts", label: "TTS Synthesizer", role: "Spoken audio output", layer: "client" },
      ],
      edges: [
        { from: "pdf", to: "extract", label: "Extract" },
        { from: "extract", to: "translate", label: "Translate" },
        { from: "translate", to: "tts", label: "Synthesize speech" },
      ],
    },
    interfacePreview: {
      caption: "PDF Translator & TTS pipeline — inspect source code on GitHub below.",
      modules: [
        { title: "PDF Parser", detail: "Extracts readable text from multi-page PDFs", tag: "EXTRACT" },
        { title: "Translation Layer", detail: "Converts extracted prose across languages", tag: "NLP" },
        { title: "Text-to-Speech", detail: "Generates accessible spoken audio output", tag: "TTS" },
      ],
    },
    links: {
      githubUrl: "https://github.com/Thanushaa22/PDF-Translator-with-text-to-speech",
      githubLabel: "GitHub Repository",
      liveUrl: null,
      liveLabel: "Available via GitHub Repository",
    },
    accentColor: "#E4CA92",
  },
  {
    slug: "ecommerce-sales-dashboard",
    number: "11",
    title: "E-Commerce Sales Dashboard",
    subtitle: "Business intelligence workflow combining Python, SQL, Pandas transformation, and Power BI reporting.",
    categorySlugs: ["data-analytics"],
    primaryDomain: "Data Analytics & BI",
    year: "2025",
    statusNote: "Business Intelligence Pipeline",
    overview:
      "An end-to-end e-commerce analytics project combining SQL extraction, Python and Pandas data cleaning, and an interactive Power BI dashboard for revenue, product, and category insights.",
    problemStatement:
      "Raw transactional e-commerce tables contain inconsistencies, duplicate entries, and fragmented dimensions that prevent stakeholders from tracking sales performance reliably.",
    proposedSolution:
      "Built a clean ETL workflow in Python (Pandas) and SQL to standardize order datasets before modeling interactive Power BI visuals for executive exploration.",
    techStack: ["Python", "SQL", "Pandas", "Power BI", "Business Intelligence"],
    keyFeatures: [
      "SQL querying and Python/Pandas data cleaning and transformation scripts",
      "Structured sales data model optimized for slice-and-dice Power BI exploration",
      "Clear KPI and trend views designed for business intelligence decision-making",
      "Repeatable validation checks prior to dashboard refresh",
    ],
    developmentChallenges: [
      "Reconciling missing values, date formats, and category anomalies in raw order logs.",
      "Designing a Power BI semantic layout that stays uncluttered while supporting multi-axis filtering.",
      "Ensuring parity between SQL aggregations and Power BI measure calculations.",
    ],
    architecture: {
      summary: "Raw Sales Tables → SQL Extraction → Python & Pandas Cleaning → Power BI Visual Model",
      nodes: [
        { id: "raw", label: "Raw Sales Data", role: "Order logs", layer: "data" },
        { id: "sql", label: "SQL Queries", role: "Extraction & joins", layer: "service" },
        { id: "pandas", label: "Python + Pandas", role: "Cleaning & validation", layer: "intelligence" },
        { id: "pbi", label: "Power BI Dashboard", role: "BI visual layer", layer: "client" },
      ],
      edges: [
        { from: "raw", to: "sql", label: "Query" },
        { from: "sql", to: "pandas", label: "Transform" },
        { from: "pandas", to: "pbi", label: "Clean dataset" },
      ],
    },
    interfacePreview: {
      caption: "Power BI sales dashboard — view LinkedIn project showcase and GitHub profile below.",
      modules: [
        { title: "SQL + Pandas ETL", detail: "Standardizes raw transactional rows", tag: "ETL" },
        { title: "Data Validation", detail: "Verifies completeness before BI load", tag: "QUALITY" },
        { title: "Power BI Report", detail: "Interactive category and trend slicing", tag: "BI" },
      ],
    },
    links: {
      githubUrl: GITHUB_PROFILE_URL,
      githubLabel: "GitHub Profile",
      liveUrl: "https://www.linkedin.com/in/thanusha2233/details/projects/",
      liveLabel: "LinkedIn Project Details",
    },
    accentColor: "#E4CA92",
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getProjectsByCategory(categorySlug: string): ProjectCaseStudy[] {
  return PROJECTS.filter((p) => p.categorySlugs.includes(categorySlug));
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectCaseStudy;
  next: ProjectCaseStudy;
} {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const prev = PROJECTS[(safeIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(safeIndex + 1) % PROJECTS.length];
  return { prev, next };
}
