export const personalInfo = {
  name: "Vrushal Patil",
  title: "AI & Systems Developer",
  tagline: "Building the future with code, one algorithm at a time.",
  email: "pvrushal.2005@gmail.com",
  phone: "8624948206",
  location: "Pune, India (Remote)",
  website: "vrushalpatil.vercel.app",
  linkedin: "linkedin.com/in/vrushal-patil",
  github: "github.com/itsVrushal",
};

export const education = {
  institution: "Vishwakarma Institute of Technology, Pune",
  degree: "B.Tech in Artificial Intelligence and Data Science",
  period: "Nov 2022 – May 2026",
  cgpa: "9.14",
};

export const address = {
  place: "Pune, India (Remote)",
};

export const experience = {
  // Jul 2025 → Present across roles: 1.5+ years.
  years: 2,
  roles: [
    {
      company: "LentraAI",
      role: "Software Engineer",
      period: "October 2026 – Present",
      description: [
        "Building a low-latency Business Rules Engine (BRE) in Rust, focusing on rule evaluation, memory safety, and deterministic execution.",
        "Contributing to open-source repositories and building personal AI, Rust/WASM, Go, and Python projects.",
      ],
    },
    {
      company: "AutonexAI360",
      role: "AI Engineering Intern",
      period: "July 2026 – Sept 2026",
      description: [
        "Designed evaluation pipelines and evaluator functions to benchmark ML model outputs against defined quality metrics across model iterations, catching performance regressions before deployment.",
        "Wrote test scripts validating inference accuracy, keeping model releases stable, testable, and production-ready.",
      ],
    },
    {
      company: "PTC Pune",
      role: "Intern",
      period: "July 2025 – June 2026",
      description: [
        "Built a multi-agent orchestration layer (LangChain) that routes and dispatches cross-database queries across Snowflake and PostgreSQL.",
        "Implemented Redis-backed semantic caching to serve repeat and semantically similar queries from cache instead of re-invoking the LLM.",
        "Built a hybrid RAG pipeline combining semantic and keyword retrieval with cached embeddings to avoid re-embedding on every query.",
        "Optimized prompt compression and request batching for LLM pipelines, and developed modular Model Context Protocol (MCP) servers.",
      ],
    },
  ],
};

export interface Project {
  name: string;
  organization: string;
  category:
  | "Computer Vision"
  | "Deep Learning & AI"
  | "Agentic & Systems"
  | "Web & Systems";
  tech: string[];
  description: string[];
  colab?: string;
  github?: string;
  link?: string;
  linkLabel?: string;
  extraLinks?: { label: string; href: string }[];
  featured?: boolean;
  note?: string;
}

export const projects: Project[] = [
  {
    name: "OSWorld: Evaluator & Regression Fixes (Open Source)",
    organization: "OSWorld (computer-use agent benchmark) | PRs #681, #714, #726",
    category: "Agentic & Systems",
    tech: ["Python", "OpenCV", "Pillow", "SQLite", "Pytest"],
    link: "https://github.com/xlang-ai/OSWorld/pull/681",
    linkLabel: "PR #681",
    extraLinks: [
      { label: "PR #714", href: "https://github.com/xlang-ai/OSWorld/pull/714" },
      { label: "PR #726", href: "https://github.com/xlang-ai/OSWorld/pull/726" },
    ],
    featured: true,
    description: [
      "Merged three PRs into xlang-ai/OSWorld: fixed GIMP task evaluators (#681) that crashed on black or non-square images and could reward the wrong object, adding 22 offline tests.",
      "Improved Chrome evaluator getters, metrics, and guest-side SQLite backup (#714), and added Chrome appearance and dark-mode task regression test coverage (#726).",
    ],
  },
  {
    name: "Supabase Wrappers: Rust FDW Error-Handling Fixes (Open Source)",
    organization: "supabase/wrappers | PR #705 (Merged), PR #708 (Open), Issues #706–#707",
    category: "Web & Systems",
    tech: ["Rust", "PostgreSQL FDW", "Error Handling", "WASM FDW", "DuckDB FDW"],
    link: "https://github.com/supabase/wrappers/pull/705",
    linkLabel: "PR #705 (Merged)",
    extraLinks: [
      { label: "PR #708 (Open)", href: "https://github.com/supabase/wrappers/pull/708" },
      { label: "Issue #706", href: "https://github.com/supabase/wrappers/issues/706" },
      { label: "Issue #707", href: "https://github.com/supabase/wrappers/issues/707" },
    ],
    featured: true,
    description: [
      "Merged PR #705 in supabase/wrappers to return Err instead of panicking in paddle_fdw::delete().",
      "Filed issues #706 and #707 and opened PR #708 to replace .unwrap()/.expect() panics with proper error propagation in wasm_fdw (invalid HTTP headers) and duckdb_fdw (missing MotherDuck tokens).",
    ],
  },
  {
    name: "Proof-Sheet",
    organization: "Rust · Leptos · WebAssembly | 2026",
    category: "Web & Systems",
    tech: ["Rust", "Leptos", "WebAssembly", "Trunk", "Canvas 2D", "Hacker News API"],
    link: "https://proof--sheet.vercel.app/",
    github: "https://github.com/itsVrushal/Proof-Sheet",
    featured: true,
    description: [
      "Built a fully client-side editorial news sheet in Rust (Leptos 0.8 CSR) compiled to WebAssembly — no JS framework and no server, shipped as static assets on Vercel.",
      "Wired hourly Hacker News top-5 fetching through gloo-net with a baked-in JSON snapshot fallback, so the sheet renders instantly offline and then refreshes in place.",
      "Implemented tag inference, search, tag filtering and an expandable story index over the live set, with the palette derived from the lead story.",
      "Drew a DPR-aware Canvas 2D ink trail that fades like drying ink (disabled under prefers-reduced-motion), and solved a glibc/musl mismatch in the Trunk build to deploy the WASM bundle on Vercel.",
    ],
  },
  {
    name: "Doc Policy Verifier",
    organization: "Python · BM25 · NLI · Vercel | 2026",
    category: "Agentic & Systems",
    tech: ["Python", "BM25", "DeBERTa NLI", "Serverless API", "HTML/JS", "Unit Testing"],
    link: "https://ai-answer-verifier-from-document-po.vercel.app",
    github: "https://github.com/itsVrushal/AI-answer-verifier-from-document-policy",
    featured: true,
    description: [
      "Built a deterministic, zero-dependency Python 3 policy claim verifier that checks AI-generated support answers against a reference policy document, assigning per-claim verdicts (SUPPORTED, PARTIAL, CONTRADICTS, UNSUPPORTED, OFF_TOPIC) and flagging omitted mandatory rules.",
      "Added an optional two-stage NLI pipeline (--mode nli) combining unit normalization, BM25Okapi top-k retrieval, and cross-encoder/nli-deberta-v3-small for paraphrase-aware semantic entailment.",
      "Shipped a Vercel-ready web UI (public/index.html) and Python serverless endpoint (api/verify.py) running the <1 MB stdlib deterministic core, alongside a local ThreadingHTTPServer (--web) and 22 unittest cases.",
    ],
  },
  {
    name: "GitHub Activity Tracker",
    organization: "Go · Templ · HTMX | 2026",
    category: "Web & Systems",
    tech: ["Go", "Templ", "HTMX", "GitHub REST API", "Docker", "Go Testing"],
    link: "https://githubactivitytracker.vercel.app/",
    github: "https://github.com/itsVrushal/Github-activity-tracker",
    featured: true,
    description: [
      "Built a Go activity reader that turns any public GitHub username into a live event feed plus a full year of contribution squares, backed by GitHub's public events and profile-contributions endpoints.",
      "Parsed GitHub's contribution-graph HTML into a calendar model with month labels, level classes and padded week edges, alongside the paginated events API (10 pages / 300 events).",
      "Added a 2-minute feed cache and 1-hour calendar cache, plus rate-limit detection that surfaces the reset time instead of failing silently.",
      "Served Templ-rendered HTML fragments to HTMX and JSON from the same handlers, embedded static assets with go:embed, and shipped a multi-stage non-root Docker image with graceful shutdown and parser/handler tests.",
    ],
  },
  {
    name: "Multi-Agentic AI Orchestration Network",
    organization: "PTC",
    category: "Agentic & Systems",
    tech: ["Python", "LangChain", "Redis", "Snowflake", "PostgreSQL", "MCP"],
    description: [
      "Architected a multi-agent orchestration layer using LangChain, enabling cross-database reasoning across Snowflake and PostgreSQL with dynamic task routing.",
      "Engineered Redis-backed semantic caching to serve repeat or semantically similar queries from cache, reducing redundant LLM API calls.",
      "Built a hybrid RAG pipeline (semantic + keyword retrieval) and modular Model Context Protocol (MCP) servers with prompt compression and request batching.",
    ],
  },
  {
    name: "Edge AI Inference & MLOps Pipeline",
    organization: "PyTorch, LangChain, Docker, NVIDIA DGX Spark | 2026",
    category: "Agentic & Systems",
    tech: ["PyTorch", "LangChain", "Docker", "NVIDIA DGX Spark"],
    description: [
      "Fine-tuned and deployed quantized models across NVIDIA DGX Spark and ARM edge nodes to improve local inference efficiency.",
      "Shifted multi-agent (LangChain) workloads to edge hardware, eliminating cloud LLM API dependencies for those workloads.",
    ],
  },
  {
    name: "Scalable Video Monitoring & Edge Streaming Platform",
    organization: "WebRTC, RTSP, VPN, Edge Gateway, Python | 2026",
    category: "Agentic & Systems",
    tech: ["WebRTC", "RTSP", "VPN", "Edge Gateway", "Python"],
    description: [
      "Architected an edge-to-cloud video streaming infrastructure converting raw RTSP feeds into low-latency WebRTC streams for real-time edge AI inference.",
      "Engineered a secure Edge Gateway + VPN networking layer, enabling distributed ML model deployment, remote management, and continuous data ingestion across multi-site edge deployments.",
    ],
  },
  {
    name: "Intelligent Metro Safety & Accident Detection Pipeline",
    organization: "Pune MahaMetro",
    category: "Computer Vision",
    tech: ["Python", "YOLOv8", "PyTorch", "Docker", "OpenCV"],
    note: "[ PATENTED // ZA 2025/09833 ]",
    description: [
      "Trained and evaluated a YOLOv8 computer vision model for real-time platform safety monitoring on live CCTV feeds for anomaly and accident detection (basis of South Africa Patent No. 2025/09833).",
      "Built an edge-inference agent that triggers automated safety alerts, and containerized the full ML pipeline with Docker, optimizing inference speed and hardware utilization for resource-constrained deployment.",
    ],
  },
  {
    name: "Natural Language to Selenium Test Agent (RAG)",
    organization: "PTC",
    category: "Agentic & Systems",
    tech: ["Python", "LangChain", "ChromaDB", "Redis"],
    description: [
      "Built a RAG-based AI agent capable of translating natural language requirements into executable Selenium test scripts to reduce manual QA effort.",
      "Optimized retrieval performance and context management using Redis semantic caching.",
      "Delivered a software validation pipeline where the agent iteratively generates, executes, and self-corrects testing scripts based on environment feedback.",
    ],
  },
  {
    name: "Real-Time Pothole Detection & Road Damage Assessment",
    organization: "Smart Infrastructure & Edge Vision",
    category: "Computer Vision",
    tech: ["YOLOv8m", "PyTorch", "Roboflow", "OpenCV", "GPU Inference"],
    colab: "https://colab.research.google.com/drive/1ch5FIPDii44S8kyYiUnjZxil9OzGMVtA?usp=sharing",
    description: [
      "Trained an Ultralytics YOLOv8m object detector for 70 epochs on road surface imagery to identify and localize potholes and structural asphalt hazards.",
      "Achieved real-time GPU inference speeds of 11–14 ms per frame (~75–90 FPS), enabling high-speed onboard vehicle deployment for automated road condition audits.",
      "Validated precision and recall curves via confusion matrices and deployed end-to-end video inference across continuous road footage.",
    ],
  },
  {
    name: "Cyberbullying Detection",
    organization: "Vishwakarma Institute of Technology",
    category: "Deep Learning & AI",
    tech: ["Python", "Scikit-learn", "NLP", "TF-IDF", "Ensemble Learning"],
    description: [
      "Engineered an end-to-end NLP classification pipeline benchmarking 9 machine learning algorithms across 47,000+ multi-class social media and Twitter/X records.",
      "Formulated advanced text preprocessing using tokenization, lemmatization, stop-word filtering, and TF-IDF feature extraction to capture nuanced linguistic patterns.",
      "Achieved 92.92% accuracy and 94.5% F1-score with an optimized Ensemble Bagging Classifier, outperforming standard baseline classification models.",
    ],
  },
  {
    name: "Turbofan Jet Engine Predictive Maintenance (RUL)",
    organization: "Industrial AI & Reliability Engineering",
    category: "Deep Learning & AI",
    tech: ["TensorFlow", "Keras", "Stacked LSTM", "Time-Series Forecasting", "NASA C-MAPSS"],
    colab: "https://colab.research.google.com/drive/1maDLJrOS7Zj-Z8gQJtRt1I0kbTxj6c4B?usp=sharing",
    description: [
      "Architected an industrial predictive maintenance deep network utilizing stacked LSTM layers with dropout regularization to predict Remaining Useful Life (RUL) of aircraft jet engines.",
      "Engineered multi-sensor time-series pipelines on NASA C-MAPSS run-to-failure telemetry using MinMax feature scaling and 60-cycle sliding-window sequence generators.",
      "Achieved a test Mean Absolute Error (MAE) of 12.40 operational cycles and an R² score of 0.756 (75.64%) on unseen test jet engine degradation profiles.",
    ],
  },
  {
    name: "Capacitated Vehicle Routing Optimization (CVRP)",
    organization: "Operations Research & Geospatial AI",
    category: "Agentic & Systems",
    tech: ["Python", "TLBO Algorithm", "Bing Maps API", "Folium", "SciPy", "Pandas"],
    colab: "https://colab.research.google.com/drive/1pJKc40fl8vdskATPUnYom1fIVGQCf7td?usp=sharing",
    description: [
      "Formulated a Teaching-Learning-Based Optimization (TLBO) metaheuristic to solve the Capacitated Vehicle Routing Problem (CVRP) across distributed depots, warehouses, and delivery nodes.",
      "Integrated Bing Maps REST API for real-time driving route matrix calculation, duration estimation, and polyline coordinate fetching under realistic road network conditions.",
      "Enforced hard truck payload limits (4,000 kg capacity) and driver operational thresholds (9-hour maximum shift limit with 30-min per-stop delivery latency penalty).",
      "Rendered dynamic, interactive multi-fleet GPS routes and depot markers using Folium GIS mapping for logistics visualization.",
    ],
  },
  {
    name: "Deep Transfer Learning for Harassment Localization",
    organization: "Computer Vision & Surveillance AI",
    category: "Computer Vision",
    tech: ["TensorFlow", "DenseNet121", "OpenCV", "Pascal VOC XML", "Smooth L1 Loss"],
    colab: "https://colab.research.google.com/drive/1n-mUCxxbnIQt1k6rYJ9LxMuYIN5poOby?usp=sharing",
    description: [
      "Architected a deep convolutional bounding-box regression model utilizing a DenseNet121 backbone to localize physical harassment incidents in surveillance frames.",
      "Developed a streaming batch data generator parsing Pascal VOC XML annotations with real-time coordinate normalization and image preprocessing.",
      "Trained utilizing Smooth L1 loss and mean Intersection over Union (IoU) evaluation, featuring a custom callback to automatically checkpoint peak validation IoU weights.",
    ],
  },
  {
    name: "Parkinson's Disease Detection via Spiral & Wave Drawings",
    organization: "Medical AI & Healthcare Diagnostics",
    category: "Deep Learning & AI",
    tech: ["TensorFlow", "Keras", "CNN", "ImageDataGenerator", "Medical Imaging"],
    colab: "https://colab.research.google.com/drive/1eLHgAEEaCyGjWD1bzy8d65srvwGPzCLu?usp=sharing",
    description: [
      "Developed a non-invasive early diagnostic screening pipeline using Convolutional Neural Networks (CNN) to detect Parkinson's disease from motor tremor patterns in hand-drawn spirals and waves.",
      "Applied real-time data augmentation (random shear, zoom, horizontal flips) via Keras ImageDataGenerator to prevent overfitting on clinical drawing samples.",
      "Achieved 93% test classification accuracy on unseen test spiral drawings utilizing early stopping and adaptive learning rate plateau scheduling.",
    ],
  },
  {
    name: "Protein Structural Classification & Property Prediction",
    organization: "Bioinformatics & Computational Biology",
    category: "Deep Learning & AI",
    tech: ["Scikit-learn", "Python", "Pandas", "Ensemble Methods", "PDB Dataset"],
    colab: "https://colab.research.google.com/drive/1zUUGLhsI5GhiXumNV0HoK-O3i1x3F55X?usp=sharing",
    description: [
      "Conducted large-scale benchmarking of 9 machine learning classification algorithms across 16,000+ protein structures and crystallographic attributes from the Protein Data Bank (PDB).",
      "Engineered robust feature preprocessing pipelines addressing extreme class imbalance, pH outlier filtering, Matthews correlation density, and molecular weight normalization.",
      "Achieved 87.87% accuracy with Decision Trees and 86.47% test accuracy with 10-fold cross-validated Random Forest ensembles across complex bio-molecular classes.",
    ],
  },
  {
    name: "Autonomous Women Safety & Harassment Surveillance",
    organization: "Video Analytics & Public Safety",
    category: "Computer Vision",
    tech: ["PyTorch", "YOLOv5", "OpenCV", "Video Processing", "Real-Time Inference"],
    colab: "https://colab.research.google.com/drive/1DCSLXlu-JABWnB6B6dR1pD4bpNibDZ0J?usp=sharing",
    description: [
      "Built an autonomous video analytics pipeline powered by a custom-trained YOLOv5 detector to classify surveillance feeds into harassment vs. safe public interactions.",
      "Implemented frame-by-frame inference with dynamic bounding-box visual overlays, confidence thresholding, and real-time incident categorization.",
      "Automated video compilation with OpenCV VideoWriter, exporting fully annotated incident monitoring streams for rapid security intervention.",
    ],
  },
  {
    name: "Skin Cancer Detection using Machine Learning",
    organization: "Vishwakarma Institute of Technology",
    category: "Deep Learning & AI",
    tech: ["Python", "Machine Learning", "CNN", "Image Processing"],
    description: [
      "Developed an early-stage skin disease detection system using ML to assist in diagnosing conditions that are difficult to identify with the naked eye.",
      "Addresses the shortage of dermatologists, especially in rural areas, by providing automated preliminary screening.",
      "Uses image-based analysis for accurate, early, and objective diagnosis to overcome disadvantages of traditional visual examination.",
      "Aims to reduce diagnostic costs and provide timely medical intervention for skin diseases.",
    ],
  },
];

export const publications = [
  {
    title: "UNFAZEDROADS: Pothole Management System",
    venue: "Springer, 2024 (ICRAAI 2023)",
    role: "Co-author",
    link: "https://link.springer.com/chapter/10.1007/978-981-97-1111-6_2",
    description:
      "Real-time pothole detection with a public reporting portal.",
  },
];

export const patents = [
  {
    title: "IoT Predictive Escalator Fall Alert System",
    status: "Granted, South Africa (No. 2025/09833, Jul 2026)",
    role: "Co-inventor",
    link: "https://drive.google.com/file/d/1aHgTrwLYxOkHq2i4WGTCHEHVvNeUbrAk/view?usp=sharing",
    description:
      "Fall detection and alerting for the Pune MahaMetro safety project.",
  },
];

export const skills = {
  languages: ["Python", "Rust", "Go", "SQL", "TypeScript"],
  agentic_ai: [
    "LangChain",
    "Multi-Agent Orchestration",
    "Hybrid RAG (BM25, embeddings)",
    "Semantic Caching",
    "Model Context Protocol (MCP)",
  ],
  ml_vision: [
    "PyTorch",
    "YOLOv8 & YOLOv5",
    "OpenCV",
    "Scikit-learn",
    "NLP (TF-IDF, BM25)",
    "Model Evaluation & Benchmarking",
    "Edge Inference",
  ],
  mlops_infra: [
    "Docker",
    "NVIDIA DGX / CUDA",
    "CI/CD (GitHub Actions)",
    "Serverless",
    "Edge AI Deployment",
  ],
  databases_vectors: [
    "Redis",
    "PostgreSQL",
    "Snowflake",
    "ChromaDB",
    "Vector Search & Embeddings",
  ],
  backend_networking: [
    "FastAPI",
    "REST APIs",
    "Go net/http",
    "WebRTC",
    "RTSP (go2rtc)",
    "Edge Gateways",
    "WireGuard / VPNs",
  ],
  web_interfaces: [
    "Leptos (Rust / WASM)",
    "Trunk",
    "Templ",
    "HTMX",
    "Canvas 2D",
    "Vercel",
  ],
  // Backwards-compatible aliases
  ai_llm: [
    "LangChain",
    "Multi-Agent Orchestration",
    "Hybrid RAG (BM25, embeddings)",
    "Semantic Caching",
    "Model Context Protocol (MCP)",
  ],
  backend_data: [
    "ChromaDB",
    "Redis",
    "PostgreSQL",
    "Snowflake",
    "FastAPI",
    "WebRTC",
    "RTSP (go2rtc)",
  ],
  ml_cv: [
    "PyTorch",
    "YOLOv8 & YOLOv5",
    "OpenCV",
    "Scikit-learn",
    "NLP (TF-IDF, BM25)",
    "Model Evaluation & Benchmarking",
    "Edge Inference",
  ],
  devops: [
    "Docker",
    "NVIDIA DGX / CUDA",
    "CI/CD (GitHub Actions)",
    "Serverless",
  ],
};

export const achievements = [
  "Runner-Up at HackMITWPU'24 for an advanced video analytics solution with Maha-Metro",
  "Co-authored UNFAZEDROADS: Pothole Management System (Springer, 2024, ICRAAI 2023)",
  "Patent granted (South Africa, No. 2025/09833, Jul 2026) for an IoT Predictive Escalator Fall Alert System",
  "Merged open-source contributions to OSWorld (PRs #681, #714, #726) and supabase/wrappers (PR #705)",
  "Led and mentored teams in hackathons and academic projects",
];
