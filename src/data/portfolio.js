export const profile = {
  name: 'Divyansh Khandelwal',
  monogram: 'DK',
  role: 'AI/ML Engineer',
  positioning:
    'Computer vision, medical imaging, deep learning, and agentic systems — built end-to-end with reliable backend infrastructure.',
  location: 'India',
  email: 'divyanshkhandelwal0001@gmail.com',
  github: 'https://github.com/Divyansh010605',
  linkedin: 'https://www.linkedin.com/in/divyansh-khandelwal-b208a82a1',
  // TODO: Place your resume PDF at public/resume.pdf and update this path to '/resume.pdf'
  resumeUrl: null,
  siteUrl: 'https://my-portfolio-alpha-one-91.vercel.app',
  indexMeta: [
    { label: 'Focus', value: 'Medical Imaging · Agentic RAG · Systems' },
    { label: 'Education', value: 'B.Tech CSE (AI), NIIT University (2023–2027)' },
    { label: 'Research', value: 'ICSCC 2026 (Presented)' },
    { label: 'Location', value: 'India' },
  ],
};

export const projects = [
  {
    slug: 'advance-ris',
    index: '01',
    title: 'Advance-RIS',
    category: 'Medical Imaging · Computer Vision',
    year: '2025–2026',
    summary:
      'Explainable multi-disease chest X-ray screening and Radiology Information System trained across 439,000+ frontal radiographs.',
    problem:
      'Chest radiograph interpretation suffers from high observer variability, subtle lesion presentations, and black-box model outputs that clinicians cannot audit.',
    approach:
      'Built a tri-model consensus ensemble (DenseNet-121, ResNet-50, Swin Transformer) across 14 thoracic pathologies on NIH ChestX-ray14 and MIMIC-CXR with strict patient-level splits. Added LayerCAM visual attributions, uncertainty flagging for human review, BioMedCLIP-grounded ACR-style report drafting, and DICOM StoreSCP ingestion.',
    stack: ['PyTorch', 'ONNX', 'FastAPI', 'React', 'Node.js', 'MongoDB', 'DICOM'],
    metrics: [
      { label: 'Dataset', value: '439,000+ radiographs (307.3k train / 65.85k val / 65.85k test)' },
      { label: 'DenseNet-121', value: '95.20% accuracy · 0.96 macro AUROC · 94.60% macro F1' },
      { label: 'Reporting', value: '0.87 macro precision · 0.81 macro F1 (BioMedCLIP VLM)' },
    ],
    links: {
      repo: 'https://github.com/Divyansh010605/Advance-RIS',
      demo: null,
    },
    // TODO: Add screenshot at public/images/advance-ris.webp
    screenshot: null,
    diagramTitle: 'Tri-Model Consensus + LayerCAM Pipeline',
    note: 'Research and education platform (NU401) — not intended for clinical diagnosis.',
  },
  {
    slug: 'ragflow-enterprise-ai',
    index: '02',
    title: 'RAGFlow_Enterprise_AI',
    category: 'LLM Systems · Agentic RAG',
    year: '2025–2026',
    summary:
      'Multi-agent retrieval platform routing queries across documents, relational SQL databases, and Neo4j knowledge graphs with citation grounding.',
    problem:
      'Enterprise questions rarely live in one store: vector-only RAG misses structured metrics in SQL and multi-hop entity relationships in knowledge graphs.',
    approach:
      'Designed a 9-agent orchestration pipeline (Supervisor, Planner, Query Analyzer, Document RAG, Sales SQL, Knowledge Graph, Evidence Scorer, Quality Critic, Response Synthesizer). Combines Qdrant dense embeddings with BM25 via Reciprocal Rank Fusion, read-only NL2SQL validation, NL2Cypher graph queries, prompt-injection screening, and Redis rate limiting.',
    stack: ['Python', 'FastAPI', 'Qdrant', 'Neo4j', 'PostgreSQL', 'Redis', 'Gemini'],
    metrics: [
      { label: 'Agents', value: '9 specialized agents with offline deterministic fallback' },
      { label: 'Observability', value: 'Prometheus /metrics + Grafana dashboards + audit logs' },
      // TODO: Add retrieval precision / RAGAS evaluation benchmark numbers once measured
    ],
    links: {
      repo: 'https://github.com/Divyansh010605/RAGFlow_Enterprise_AI',
      demo: null,
    },
    // TODO: Add screenshot at public/images/ragflow.webp
    screenshot: null,
    diagramTitle: '9-Agent Hybrid Retrieval Architecture',
    note: null,
  },
  {
    slug: 'ai-fake-news-detection-v2',
    index: '03',
    title: 'AI-Fake-News-Detection-V2.0',
    category: 'NLP · Explainable AI',
    year: '2025',
    summary:
      'Veritas AI — misinformation classifier fine-tuned on DeBERTa v3 with token-level attribution and source cross-verification.',
    problem:
      'Headline classifiers that output a single binary label give readers no reason to trust the verdict or verify claims against primary reporting.',
    approach:
      'Fine-tuned microsoft/deberta-v3-base (512 max tokens, FP16 mixed precision, balanced sampling across global and Indian news datasets) and served it behind a Flask web app. Surfaces top influential tokens via XAI attribution and cross-checks article claims against reputable media sources.',
    stack: ['Python', 'DeBERTa v3', 'Hugging Face', 'Flask', 'XAI'],
    metrics: [
      { label: 'Backbone', value: 'microsoft/deberta-v3-base (3 epochs, FP16)' },
      // TODO: Add held-out test accuracy / F1 score from evaluation logs
    ],
    links: {
      repo: 'https://github.com/Divyansh010605/AI-Fake-News-Detection-V2.0',
      demo: null,
    },
    // TODO: Add screenshot at public/images/veritas-ai.webp
    screenshot: null,
    diagramTitle: 'DeBERTa v3 + Token Attribution Flow',
    note: null,
  },
  {
    slug: 'distributed-job-scheduling-platform',
    index: '04',
    title: 'Distributed-Job-Scheduling-Platform',
    category: 'Backend · Distributed Systems',
    year: '2025',
    summary:
      'TaskForge — fault-tolerant distributed job scheduler supporting cron workloads, DAG dependencies, worker heartbeats, and idempotent retries.',
    problem:
      'Single-node cron runners fail silently under worker crashes, duplicate executions on network partitions, and lack dependency ordering across jobs.',
    approach:
      'Built an event-driven scheduling engine in Java 21 and Spring Boot backed by PostgreSQL as the source of truth, Kafka for job dispatch streams, and Redis for distributed coordination. Implemented exponential backoff with jitter, idempotency keys, DAG execution, multi-tenant RBAC, Resilience4j circuit breakers, and Prometheus/Grafana observability.',
    stack: ['Java 21', 'Spring Boot', 'Kafka', 'Redis', 'PostgreSQL', 'Docker'],
    metrics: [
      { label: 'Deployment', value: 'Multi-stage Docker builds + Kubernetes manifests' },
      // TODO: Add throughput / p99 scheduling latency benchmark if load-tested
    ],
    links: {
      repo: 'https://github.com/Divyansh010605/Distributed-Job-Scheduling-Platform',
      demo: null,
    },
    // TODO: Add screenshot or Grafana dashboard capture at public/images/taskforge.webp
    screenshot: null,
    diagramTitle: 'PostgreSQL + Kafka + Worker Fleet Topology',
    note: null,
  },
  {
    slug: 'edgeris',
    index: '05',
    title: 'EdgeRIS',
    category: 'Edge AI · Medical Imaging',
    year: '2026',
    summary:
      'Point-of-care medical imaging inference pipeline targeting NVIDIA Jetson Orin Nano for offline clinical triage.',
    problem:
      'Rural clinics and mobile screening units cannot rely on cloud GPU round-trips or stable internet connectivity for chest radiograph triage.',
    approach:
      'Adapted the Advance-RIS multi-disease screening models for edge execution using ONNX / TensorRT FP16 quantization, paired with a local DICOM StoreSCP listener so X-ray modalities can push studies directly over a clinic LAN.',
    stack: ['NVIDIA Jetson Orin Nano', 'TensorRT', 'ONNX', 'PyTorch', 'DICOM'],
    metrics: [
      { label: 'Edge Latency', value: '~15s per full 3-model study + LayerCAM fusion (Jetson Orin)' },
      // TODO: Verify exact Jetson Orin Nano 8GB power-mode / memory footprint numbers and public repo URL
    ],
    links: {
      // TODO: Add EdgeRIS repository URL once public (currently referencing Advance-RIS edge docs)
      repo: 'https://github.com/Divyansh010605/Advance-RIS',
      demo: null,
    },
    screenshot: null,
    diagramTitle: 'Jetson Orin Nano Offline Triage Node',
    note: 'TODO: Dedicated EdgeRIS repository link pending public release.',
  },
];

export const about = {
  heading: 'Engineering reliable AI from model weights to production.',
  paragraphs: [
    'I am an AI/ML engineer and Computer Science undergraduate specializing in Artificial Intelligence at NIIT University (2023–2027). Most of my work sits where deep learning meets real system constraints: explainable medical imaging, multi-source retrieval, and fault-tolerant backend services.',
    'Rather than stopping at notebook accuracy, I build the surrounding infrastructure—DICOM ingestion listeners, hybrid vector-and-graph pipelines, and containerized APIs—so models can actually be inspected, audited, and operated.',
  ],
  education: [
    {
      period: '2023 — 2027',
      title: 'B.Tech in Computer Science & Engineering (AI Specialization)',
      org: 'NIIT University, Neemrana',
      detail: 'Coursework and research focused on deep learning, computer vision, and distributed systems.',
    },
  ],
  experience: [
    {
      // TODO: Replace with your actual internship role, organization, dates, and concrete deliverables
      period: 'TODO · Dates',
      title: 'AI/ML Engineering Intern (TODO: Company & Role)',
      org: 'TODO: Organization Name',
      detail: 'TODO: Add 1–2 plain sentences describing what you built, the stack used, and measurable outcomes.',
      isTodo: true,
    },
  ],
  research: [
    {
      period: '2026',
      status: 'Presented (Not Published)',
      title: 'Research Paper Presented at ICSCC 2026',
      // TODO: Add exact paper title and co-authors
      org: 'International Conference on Smart Computing and Communication (ICSCC 2026)',
      detail: 'Presented work on explainable medical imaging / AI screening. TODO: Insert exact paper title.',
    },
  ],
};

export const skills = [
  {
    group: 'Languages',
    items: ['Python', 'Java 21', 'JavaScript (ES6+)', 'SQL', 'Cypher'],
  },
  {
    group: 'ML & Deep Learning',
    items: ['PyTorch', 'Transformers', 'Hugging Face', 'ONNX', 'TensorRT', 'Scikit-learn'],
  },
  {
    group: 'Computer Vision',
    items: ['DenseNet / ResNet / Swin', 'LayerCAM / Grad-CAM', 'BioMedCLIP', 'DICOM (pydicom)', 'OpenCV'],
  },
  {
    group: 'LLM & Agentic Systems',
    items: ['Agentic RAG', 'Qdrant', 'Neo4j', 'Hybrid BM25 + RRF', 'NL2SQL', 'Google Gemini'],
  },
  {
    group: 'Backend & Distributed',
    items: ['FastAPI', 'Spring Boot', 'Flask', 'Apache Kafka', 'Redis', 'PostgreSQL', 'MongoDB'],
  },
  {
    group: 'Tools & Infrastructure',
    items: ['Docker', 'Kubernetes', 'NVIDIA Jetson Orin', 'Prometheus', 'Grafana', 'Git', 'React'],
  },
];
