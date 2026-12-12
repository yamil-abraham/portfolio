// Single source of truth for the site's content and the chat's knowledge.
// Update this file (from the CV) to update the whole site.

export type Link = { label: string; href: string }

export type Experience = {
  id: string
  company: string
  role: string
  start: string // "Jul 2024"
  end: string // "Present" or "Jul 2026"
  context: string // one line about the company or client
  summary: string // one line shown before expanding
  highlights: string[]
  tech: string[]
  href?: string
}

export type ProjectCategory = 'AI & LLMs' | 'Machine Learning' | 'IoT & Edge' | 'Embedded'

export type Project = {
  id: string
  name: string
  org: string
  year: string
  category: ProjectCategory
  problem: string
  solution: string
  impact: string
  metric?: string // short badge, e.g. "4M+ embeddings"
  tech: string[]
  image?: string
  links?: Link[]
  featured?: boolean
}

export const profile = {
  name: 'Yamil Abraham',
  role: 'AI Engineer',
  focus: 'LLMs, RAG & Multi-Agent Systems',
  location: 'Córdoba, Argentina · Remote',
  tagline:
    'I build LLM products that make it to production: RAG systems, multi-agent workflows and AI platforms used by teams at EY, Airbus and Hard Rock Hotels.',
  email: 'yamilabraham94@gmail.com',
  resumeUrl: '/resume', // redirect target configured in next.config.ts
  links: {
    github: 'https://github.com/yamil-abraham',
    linkedin: 'https://www.linkedin.com/in/yamilabraham/',
  },
  about: [
    'I started as an electronic engineer, writing firmware for electric vehicles and industrial IoT devices. Over 7 years that path took me from sensors and microcontrollers to computer vision at the edge, and for the last 3 years to products built on large language models.',
    'Today I work as an AI Engineer at Fulcrum Digital, where I lead RankAbove.ai, an AI-powered SEO, AEO and GEO platform, and since May 2026 I also lead an industrial IoT platform at Exomindset that streams data from CNC machines into Microsoft Fabric. From 2024 to 2026 I was also at Globant, building enterprise AI for EY and for Globant Enterprise AI (GEAI), Globant’s own generative AI platform, and along the way I shipped RAG assistants for startups and companies such as Airbus and Hard Rock Hotels.',
    'I like owning a product end to end: architecture, the retrieval and agent logic, the API, the deployment and the conversation with the people who use it. Outside work I keep learning, recently finishing a Bachelor’s in Artificial Intelligence and Robotics.',
  ],
  stats: [
    { value: '7+', label: 'years building software' },
    { value: '3', label: 'years shipping LLM products' },
    { value: '10+', label: 'AI & IoT client projects' },
    { value: '4M+', label: 'documents indexed for RAG at EY' },
  ],
  clients: ['EY', 'Airbus', 'Hard Rock Hotels', 'Globant', 'Purdue University'],
  languages: ['Spanish (native)', 'English (C1)', 'German (B1)'],
}

export const experience: Experience[] = [
  {
    id: 'exomindset',
    company: 'Exomindset',
    role: 'IoT Engineer',
    start: 'May 2026',
    end: 'Present',
    context: 'Industrial IoT and OEE monitoring platform for a CNC machining manufacturer.',
    summary:
      'Leading the delivery of an OEE platform that streams data from 17 CNC machining centers into Microsoft Fabric.',
    highlights: [
      'Lead the technical delivery of an OEE monitoring platform that connects the client’s CNC machines to Microsoft Fabric, with 17 machining centers integrated and a roadmap to 32+ machines with FANUC, Siemens S7 and Okuma controls.',
      'Designed and built the production data pipeline (MTConnect, KEPServerEX DataLogger with Store & Forward, SQL Server, On-premises Data Gateway, Microsoft Fabric), sized for 500K–650K rows per day.',
      'Built the Phase 1 proof of concept, a Python logger that captured 95,000+ machine records 24/7 across 138 tags per machine and met all POC objectives.',
      'Automated Kepware setup with a Python tool on its Configuration API, deploying 1,187 data-logging items across 15 machines in one run with zero errors.',
      'Brought machines without vendor MTConnect licenses online with a self-hosted MTConnect agent (cppagent), and led licensing analysis, budgets and architecture decisions with the client, the MES vendor and the BI team.',
    ],
    tech: [
      'Python',
      'MTConnect',
      'KEPServerEX',
      'OPC UA',
      'SQL Server',
      'T-SQL',
      'Microsoft Fabric',
      'On-premises Data Gateway',
      'Windows Server',
      'PowerShell',
    ],
  },
  {
    id: 'fulcrum',
    company: 'Fulcrum Digital',
    role: 'AI Engineer',
    start: 'Jul 2024',
    end: 'Present',
    context:
      'RankAbove.ai: a SaaS that audits websites for SEO, AEO and GEO and measures how often AI answer engines (ChatGPT, Perplexity, Claude, Gemini, Google AI Overviews) mention a brand.',
    summary:
      'Leading RankAbove.ai from first commit to production, live as a closed beta with client companies, as engineer and project manager.',
    highlights: [
      'Led the product from development to production, now live as a closed beta with client companies, planning the backlog and sprints in Jira, defining the architecture and coordinating the engineering team.',
      'Designed the platform: a Next.js and React front end on Vercel, Supabase (Postgres and Auth) and a Python FastAPI analysis backend on Modal, with separate dev, staging and production environments.',
      'Built analyzers that turn each page’s SEO, AEO and GEO scores into prioritized suggestions and exportable PDF reports, plus per-engine brand mention rates in the Observatory dashboard.',
      'Integrated Google Search Console, Google Ads and Meta conversion tracking, and in-app feedback that creates Jira tickets.',
      'Run the platform services (Vercel, Supabase, Modal, Stripe) and the CI/CD pipelines in GitHub Actions with Vitest and Playwright.',
    ],
    tech: [
      'TypeScript',
      'Next.js',
      'React',
      'Python',
      'FastAPI',
      'Supabase',
      'Postgres',
      'Modal',
      'Vercel',
      'Stripe',
      'LangSmith',
      'GitHub Actions',
      'Playwright',
    ],
    href: 'https://www.rankabove.ai',
  },
  {
    id: 'globant',
    company: 'Globant',
    role: 'Data Scientist',
    start: 'Jul 2024',
    end: 'Jul 2026',
    context:
      'Ernst & Young account (AI tools for EY consulting teams) and Globant Enterprise AI (GEAI), Globant’s enterprise generative AI platform, now part of Glob.AI OS.',
    summary:
      'Built enterprise LLM assistants and multi-agent generators for EY, and multi-cloud model access for GEAI.',
    highlights: [
      'Designed the Capital Edge Assistant, an enterprise LLM chatbot that answers project-specific questions from multiple sources, orchestrating Azure OpenAI, LlamaIndex agents and an Azure Functions orchestrator.',
      'Built 5 AI content generators with Autogen multi-agent workflows and LlamaIndex Workflows, cutting document drafting time for consultants from days to hours.',
      'Prototyped a RAG data layer with 4M+ project-document embeddings in Azure AI Search, live SQL and SharePoint connectors, and role-level security through Azure Key Vault.',
      'Modernized the Value Capture, PMO and Operating Model apps with FastAPI microservices on AKS exposing real-time financial KPIs.',
      'Improved the TSA Generator and Workplan Generator, producing more complete first-draft agreements and dependency-aware project schedules.',
      'GEAI: integrated LLMs from Google Vertex AI, Azure AI Foundry and AWS Bedrock, drove the adoption of LiteLLM as a unified model gateway, and benchmarked models for production selection.',
    ],
    tech: [
      'Python',
      'FastAPI',
      'Azure OpenAI',
      'LlamaIndex',
      'Autogen',
      'Azure AI Search',
      'AKS',
      'LiteLLM',
      'LangChain',
      'CrewAI',
      'Vertex AI',
      'AWS Bedrock',
      'Docker',
    ],
  },
  {
    id: 'band-of-coders',
    company: 'Band of Coders',
    role: 'AI Engineer',
    start: 'Oct 2024',
    end: 'Feb 2025',
    context:
      'Project for Airbus: an offline AI assistant for engineers that keeps confidential data in-house.',
    summary:
      'Shipped a fully on-premise LLM assistant for Airbus engineers, with no data leaving the network.',
    highlights: [
      'Built an assistant that lets engineers query technical documentation and manuals without internet access, running entirely on-premise on an NVIDIA RTX A6000 GPU.',
      'Deployed Llama models with Ollama and set up AnythingLLM to answer from internal documents, all in Docker containers.',
      'Kept all data and inference inside the company’s isolated network.',
    ],
    tech: ['Llama', 'Ollama', 'AnythingLLM', 'Docker', 'RAG', 'NVIDIA RTX A6000'],
  },
  {
    id: 'synergise',
    company: 'Synergise AI',
    role: 'AI Engineer',
    start: 'May 2024',
    end: 'Sep 2024',
    context: 'Chatbot MVPs for U.S. public-sector and education clients.',
    summary: 'Built two RAG chatbot MVPs for a U.S. police agency and a U.S. university.',
    highlights: [
      'Built a documentation-analysis chatbot for a U.S. police agency and a student assistant for a U.S. university.',
      'Developed ingestion for PDF, Word and Excel with LlamaIndex, storing embeddings in Milvus/Zilliz and answering with OpenAI models.',
      'Exposed the chatbots through a FastAPI API and built a CLI to run and debug the RAG workflows.',
      'Deployed on AWS with Docker and automated CI/CD with GitHub Actions.',
    ],
    tech: ['Python', 'FastAPI', 'LlamaIndex', 'Milvus', 'Zilliz', 'OpenAI', 'AWS', 'Docker'],
  },
  {
    id: 'perpetual-labs',
    company: 'Perpetual Labs',
    role: 'AI Engineer',
    start: 'Apr 2024',
    end: 'Jul 2024',
    context: 'Start-up building an AI assistant for hotel staff.',
    summary:
      'Built a full-stack RAG assistant deployed in two Hard Rock hotels (U.S. and Germany).',
    highlights: [
      'Built an assistant hotel staff use to look up procedures, policies, reservations and guest information, deployed in two Hard Rock hotels.',
      'Developed the full stack: a RAG pipeline with LlamaIndex, LangChain and PgVector, a FastAPI backend and a React front end.',
      'Deployed on AWS with Docker and AWS Copilot, with CI/CD in GitHub Actions.',
    ],
    tech: ['Python', 'FastAPI', 'LlamaIndex', 'LangChain', 'PgVector', 'React', 'AWS', 'Docker'],
  },
  {
    id: 'anyoneai',
    company: 'AnyoneAI',
    role: 'Machine Learning Engineer',
    start: 'Oct 2023',
    end: 'May 2024',
    context:
      'Applied machine learning projects across vision, credit risk, data engineering and NLP.',
    summary:
      'Shipped CNN classifiers, credit-risk models, an Airflow ELT pipeline and a RAG chatbot.',
    highlights: [
      'Built and deployed image classifiers with CNNs (ResNet-50), including vehicle make/model prediction at 82% accuracy and a real-time inference service with Flask and Docker.',
      'Led a home-loan risk analysis on 350,000+ transactions with DecisionTree, XGBoost and LightGBM (ROC AUC > 0.75).',
      'Built an ELT pipeline with SQL and Airflow over 3 years of revenue and delivery data for a major LATAM e-commerce platform.',
      'Built sentiment models (BoW, TF-IDF, embeddings) and an internal RAG chatbot with LangChain and Chainlit for life-insurance staff.',
    ],
    tech: [
      'Python',
      'TensorFlow',
      'PyTorch',
      'Scikit-Learn',
      'XGBoost',
      'Airflow',
      'LangChain',
      'Qdrant',
      'Flask',
      'Docker',
    ],
  },
  {
    id: 'webee',
    company: 'Webee',
    role: 'Back-End & Firmware Engineer',
    start: 'Aug 2021',
    end: 'Nov 2023',
    context:
      'Industrial IoT and AI company delivering Industry 5.0 solutions for manufacturing and agriculture.',
    summary:
      'Led AI-powered Industry 5.0 solutions across 10+ client projects, from edge vision to digital twins.',
    highlights: [
      'Led AI-powered Industry 5.0 solutions across 10+ client projects with real-time insights on machinery, energy and operations.',
      'Led a computer vision project on NVIDIA Jetson Nano that detects piglet crushing events.',
      'Built LoRaWAN and BLE asset-tracking systems that improved customer uptime.',
      'Integrated new devices into the AI infrastructure, reaching 8% energy savings for clients.',
      'Cut app load times by 15% and raised engagement by 20% with the software team.',
      'Contributed to digital-twin algorithms integrating SAP, SCADA and PLC systems; mentored teams of 12 Purdue University data science students.',
    ],
    tech: [
      'Python',
      'Node.js',
      'C++',
      'MongoDB',
      'MQTT',
      'Kafka',
      'Azure',
      'NVIDIA Jetson',
      'LoRaWAN',
      'BLE',
    ],
  },
  {
    id: 'volt-motors',
    company: 'Volt Motors',
    role: 'Electronic Engineer',
    start: 'Aug 2019',
    end: 'Oct 2021',
    context: 'Electric vehicle manufacturer.',
    summary:
      'Built EV control systems that added 2 hours of driving range, on the first type-approved model.',
    highlights: [
      'Developed intelligent HVAC and motion control systems, adding 2 hours of driving range.',
      'Built software for the vehicle control systems and the touch-screen console UI.',
      'Led standardization of handling and headlights under SAE, IEC and ISO standards for regulatory approval.',
      'Worked with 20+ engineers on the company’s first type-approved vehicle, which moved to series production.',
    ],
    tech: ['C++', 'Python', 'Java', 'MATLAB', 'CAN bus', 'NXP ARM', 'LabVIEW'],
  },
]

export const projects: Project[] = [
  {
    id: 'rankabove',
    name: 'RankAbove.ai',
    org: 'Fulcrum Digital',
    year: '2024–now',
    category: 'AI & LLMs',
    problem:
      'Brands can’t see whether AI answer engines like ChatGPT, Perplexity or Google AI Overviews recommend them, or what to fix.',
    solution:
      'A SaaS that audits pages for SEO, AEO and GEO, turns the scores into prioritized fixes and tracks brand mentions per AI engine.',
    impact:
      'Live in production as a closed beta with client companies; I led architecture, engineering and delivery.',
    metric: 'Live product',
    tech: ['Next.js', 'FastAPI', 'Supabase', 'Modal', 'Stripe', 'LLMs'],
    image: '/images/projects/rankabove.jpg',
    links: [{ label: 'rankabove.ai', href: 'https://www.rankabove.ai' }],
    featured: true,
  },
  {
    id: 'ey-capital-edge',
    name: 'EY Capital Edge Assistant',
    org: 'Globant · EY',
    year: '2024–2026',
    category: 'AI & LLMs',
    problem:
      'EY consultants spent days drafting documents and searching scattered project data across SQL and SharePoint.',
    solution:
      'An enterprise LLM assistant plus 5 multi-agent content generators (Autogen, LlamaIndex Workflows) over a secure RAG layer in Azure AI Search.',
    impact:
      'Document drafting went from days to hours; the RAG layer prototype indexed 4M+ project documents with role-level security.',
    metric: '4M+ embeddings',
    tech: ['Azure OpenAI', 'LlamaIndex', 'Autogen', 'Azure AI Search', 'FastAPI', 'AKS'],
    featured: true,
  },
  {
    id: 'airbus-onprem',
    name: 'On-premise LLM assistant for Airbus',
    org: 'Band of Coders · Airbus',
    year: '2024–2025',
    category: 'AI & LLMs',
    problem:
      'Engineers needed AI answers from confidential manuals without any data leaving the company network.',
    solution:
      'Llama models served with Ollama and AnythingLLM on a local NVIDIA RTX A6000, fully containerized and offline.',
    impact:
      'Engineers query technical documentation with zero data or inference leaving Airbus infrastructure.',
    metric: '100% offline',
    tech: ['Llama', 'Ollama', 'AnythingLLM', 'Docker', 'RAG'],
    featured: true,
  },
  {
    id: 'hard-rock-assistant',
    name: 'Hotel staff assistant for Hard Rock',
    org: 'Perpetual Labs',
    year: '2024',
    category: 'AI & LLMs',
    problem:
      'Hotel staff lost time looking up procedures, policies, reservations and guest information.',
    solution:
      'A full-stack RAG assistant: LlamaIndex, LangChain and PgVector behind FastAPI, with a React front end on AWS.',
    impact: 'Deployed in two Hard Rock hotels, in the United States and Germany.',
    metric: '2 hotels live',
    tech: ['LlamaIndex', 'LangChain', 'PgVector', 'FastAPI', 'React', 'AWS'],
    featured: true,
  },
  {
    id: 'learniverse',
    name: 'Learniverse',
    org: 'Bachelor’s thesis · Open source',
    year: '2025',
    category: 'AI & LLMs',
    problem:
      'Math practice for kids aged 9–11 is hard to keep engaging, and teachers need to see who is struggling.',
    solution:
      'A gamified learning platform with 3D avatars, adaptive difficulty and GPT-powered feedback and hints, plus a teacher analytics dashboard.',
    impact: 'Delivered as my AI & Robotics degree project, live and open source.',
    metric: 'Open source',
    tech: ['Next.js', 'TypeScript', 'React Three Fiber', 'OpenAI', 'Postgres', 'Tailwind'],
    image: '/images/projects/learniverse.jpg',
    links: [
      { label: 'Live demo', href: 'https://learniverse.yamilabraham.com' },
      { label: 'GitHub', href: 'https://github.com/yamil-abraham/learniverse' },
    ],
    featured: true,
  },
  {
    id: 'cnc-oee',
    name: 'CNC machine monitoring (OEE)',
    org: 'Exomindset',
    year: '2026–now',
    category: 'IoT & Edge',
    problem:
      'A CNC machining manufacturer had no live view of how its machines were performing, and its fleet mixed controllers from several vendors.',
    solution:
      'A pipeline from the machines to Microsoft Fabric through MTConnect, KEPServerEX with Store & Forward, SQL Server and the On-premises Data Gateway, with Kepware setup automated in Python.',
    impact:
      '17 machining centers integrated, sized for 500K–650K rows per day, with a roadmap to 32+ machines; 1,187 data-logging items deployed in one run with zero errors.',
    metric: '17 machines integrated',
    tech: ['Python', 'MTConnect', 'KEPServerEX', 'SQL Server', 'Microsoft Fabric'],
    featured: true,
  },
  {
    id: 'geai-litellm',
    name: 'Multi-cloud LLM gateway for Globant Enterprise AI',
    org: 'Globant',
    year: '2025',
    category: 'AI & LLMs',
    problem:
      'Globant Enterprise AI (GEAI), a model-agnostic platform for building AI assistants and agents, needed models from several clouds behind one consistent interface.',
    solution:
      'Integrated Vertex AI, Azure AI Foundry and AWS Bedrock models and drove LiteLLM adoption as the unified gateway, with model benchmarks.',
    impact:
      'One access layer for models across providers, with benchmark data guiding production model choice.',
    metric: '3 clouds',
    tech: ['LiteLLM', 'Vertex AI', 'Azure AI Foundry', 'AWS Bedrock', 'Python'],
  },
  {
    id: 'synergise-rag',
    name: 'RAG chatbots for public sector & education',
    org: 'Synergise AI',
    year: '2024',
    category: 'AI & LLMs',
    problem:
      'A U.S. police agency and a U.S. university needed answers from large sets of PDF, Word and Excel documents.',
    solution:
      'Two RAG MVPs with LlamaIndex ingestion, Milvus/Zilliz vectors and OpenAI models behind FastAPI, deployed on AWS.',
    impact: 'Two working MVPs delivered, with a CLI to debug the retrieval workflows.',
    metric: '2 MVPs',
    tech: ['LlamaIndex', 'Milvus', 'OpenAI', 'FastAPI', 'AWS'],
  },
  {
    id: 'piglet-crushing',
    name: 'Piglet crushing detection at the edge',
    org: 'Webee',
    year: '2022',
    category: 'IoT & Edge',
    problem: 'Sows accidentally crush piglets in farrowing pens, and nobody notices in time.',
    solution:
      'A computer vision model running on an NVIDIA Jetson Nano that detects crushing events from camera images in real time.',
    impact:
      'Inference runs on a low-power edge device at the farm, detecting events as they happen.',
    metric: 'Edge AI',
    tech: ['Python', 'Computer Vision', 'NVIDIA Jetson', 'IoT'],
    image: '/images/projects/piglet-crushing.jpg',
  },
  {
    id: 'asset-tracking',
    name: 'Industrial asset tracking',
    org: 'Webee',
    year: '2022',
    category: 'IoT & Edge',
    problem:
      'Industrial clients lost time locating equipment and couldn’t see its status in real time.',
    solution:
      'LoRaWAN and BLE tracking systems feeding location and status data into Webee’s AI platform.',
    impact: 'Improved customer uptime through real-time location and status data.',
    tech: ['LoRaWAN', 'BLE', 'MQTT', 'Node.js', 'MongoDB'],
    image: '/images/projects/asset-tracking.jpg',
  },
  {
    id: 'volt-vmt1',
    name: 'EV control systems',
    org: 'Volt Motors',
    year: '2020',
    category: 'Embedded',
    problem:
      'An electric vehicle needed more range and standards compliance to reach series production.',
    solution:
      'Intelligent HVAC and motion control firmware over CAN bus, plus the touch-screen console software.',
    impact:
      'Added 2 hours of driving range on the first type-approved model, which went to series production.',
    metric: '+2 h range',
    tech: ['C++', 'CAN bus', 'NXP ARM', 'MATLAB'],
    image: '/images/projects/volt-vmt1.png',
  },
]

export const skills: { group: string; items: string[] }[] = [
  {
    group: 'AI & LLMs',
    items: [
      'RAG',
      'Multi-agent systems',
      'LangChain',
      'LlamaIndex',
      'Autogen',
      'CrewAI',
      'LiteLLM',
      'OpenAI / Azure OpenAI',
      'Ollama',
      'Hugging Face',
      'LangSmith',
    ],
  },
  {
    group: 'ML & Data',
    items: [
      'PyTorch',
      'TensorFlow',
      'Keras',
      'Scikit-Learn',
      'XGBoost',
      'LightGBM',
      'Pandas',
      'NumPy',
      'Airflow',
      'OpenCV',
    ],
  },
  {
    group: 'Vector databases',
    items: ['PgVector', 'Milvus / Zilliz', 'Qdrant', 'Azure AI Search'],
  },
  {
    group: 'Languages & frameworks',
    items: [
      'Python',
      'TypeScript',
      'JavaScript',
      'SQL',
      'C++',
      'Java',
      'FastAPI',
      'Flask',
      'Node.js',
      'Next.js',
      'React',
    ],
  },
  {
    group: 'Cloud & DevOps',
    items: [
      'AWS (Bedrock)',
      'Azure (AI Foundry, AKS)',
      'Google Vertex AI',
      'Supabase',
      'Vercel',
      'Modal',
      'Docker',
      'GitHub Actions',
    ],
  },
  { group: 'Databases', items: ['PostgreSQL', 'MongoDB', 'Redis', 'SQL Server'] },
  {
    group: 'IoT & Embedded',
    items: [
      'MTConnect',
      'KEPServerEX',
      'OPC UA',
      'MQTT',
      'Kafka',
      'LoRaWAN',
      'BLE',
      'Modbus',
      'NVIDIA Jetson',
      'CAN bus',
    ],
  },
]

export const education = [
  {
    school: 'Siglo 21 University',
    degree: 'Bachelor of Artificial Intelligence and Robotics',
    years: '2021–2026',
  },
  {
    school: 'National Technological University (UTN)',
    degree: 'Electronic Engineering',
    years: '2013–2021',
  },
]

export const certifications = [
  'RLHF for LLMs Specialization (2024)',
  'Natural Language Processing Specialization (2023)',
  'Machine Learning Specialization (2023)',
  'IELTS Academic (2022)',
  'Azure AI Fundamentals (2021)',
]

/**
 * Plain-text version of everything above, used as the chat's grounding. The
 * [source: …] tags are the ids the assistant cites (see lib/chat-meta.ts).
 */
export function profileAsText(): string {
  const lines: string[] = []
  lines.push(`# ${profile.name} — ${profile.role} (${profile.focus})`)
  lines.push(
    `Location: ${profile.location}. Email: ${profile.email}. GitHub: ${profile.links.github}. LinkedIn: ${profile.links.linkedin}.`,
  )
  lines.push(profile.tagline, '', '## About', ...profile.about)
  lines.push('', `Languages: ${profile.languages.join(', ')}`)
  lines.push('', '## Experience')
  for (const e of experience) {
    lines.push(
      `### ${e.role} at ${e.company} (${e.start} – ${e.end}) [source: experience:${e.id}]`,
      e.context,
      ...e.highlights.map((h) => `- ${h}`),
      `Tech: ${e.tech.join(', ')}`,
    )
  }
  lines.push('', '## Projects')
  for (const p of projects) {
    lines.push(
      `### ${p.name} (${p.org}, ${p.year}, ${p.category}) [source: project:${p.id}]`,
      `Problem: ${p.problem}`,
      `Solution: ${p.solution}`,
      `Impact: ${p.impact}`,
      `Tech: ${p.tech.join(', ')}`,
      ...(p.links ?? []).map((l) => `Link: ${l.label} ${l.href}`),
    )
  }
  lines.push(
    '',
    '## Skills [source: skills]',
    ...skills.map((s) => `- ${s.group}: ${s.items.join(', ')}`),
  )
  lines.push(
    '',
    '## Education [source: education]',
    ...education.map((e) => `- ${e.degree}, ${e.school} (${e.years})`),
  )
  lines.push('', '## Certifications [source: education]', ...certifications.map((c) => `- ${c}`))
  return lines.join('\n')
}
