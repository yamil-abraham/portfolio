// Long-form case studies, one per featured project, keyed by the project id in
// content/profile.ts. Each one gets a page at /projects/<id>. Keep the details
// general: these are client products, so no internal names, tickets or people.

export type CaseStudy = {
  headline: string
  intro: string
  facts: { label: string; value: string }[]
  problem: string[]
  approach: { title: string; body: string }[]
  architecture: {
    caption: string
    tiers: { label: string; nodes: { name: string; detail: string }[] }[]
  }
  pipeline?: {
    title: string
    caption: string
    steps: { name: string; detail: string; ai?: boolean }[]
  }
  decisions: { title: string; body: string }[]
  role: { led: string[]; built: string[]; labels?: [string, string] }
  results: { value: string; label: string }[]
  learned: string
}

export const caseStudies: Record<string, CaseStudy> = {
  rankabove: {
    headline: 'Showing brands how AI answer engines see them',
    intro:
      'RankAbove.ai is a SaaS that audits web pages for SEO, AEO and GEO, tells teams what to fix first, and measures how often ChatGPT, Claude, Gemini, Perplexity and Google AI Overviews cite their brand. I led it from its first versions to a closed beta with client companies.',
    facts: [
      { label: 'Role', value: 'Project lead & engineer' },
      { label: 'Team', value: '5 → 11 people' },
      { label: 'Status', value: 'Closed beta, 5 client companies' },
      { label: 'Stack', value: 'Next.js · FastAPI · Supabase · Modal' },
    ],
    problem: [
      'More and more people ask ChatGPT, Perplexity or Google’s AI Overviews instead of clicking through search results. For a brand, the question changes from “where do I rank?” to “does the AI mention me, and what does it say?”',
      'Classic SEO tools report rankings and keyword volume. They don’t tell a team whether AI engines cite its pages, or which changes would make that more likely.',
    ],
    approach: [
      {
        title: 'Audit',
        body: 'Each page goes through a pipeline that crawls it, checks accessibility and structured data, pulls Search Console, Analytics and Core Web Vitals data, and scores it for SEO, AEO and GEO.',
      },
      {
        title: 'Recommend',
        body: 'LLM agents turn the scores into a short list of prioritized fixes, with drafts the team can apply, and an exportable PDF report.',
      },
      {
        title: 'Measure',
        body: 'Scheduled jobs ask the AI engines real questions from each client’s market and record which pages they cite, so every fix can be checked against real citations.',
      },
    ],
    architecture: {
      caption:
        'A simplified view of the platform. The web app never talks to the database directly: every read and write goes through one data-access layer.',
      tiers: [
        {
          label: 'People',
          nodes: [
            { name: 'Client teams', detail: 'Dashboard, reports, AI visibility' },
            { name: 'Admins', detail: 'Organizations, roles, billing' },
          ],
        },
        {
          label: 'Web app · Vercel',
          nodes: [
            { name: 'Next.js app', detail: 'React dashboard and server actions' },
            { name: 'Data-access layer', detail: 'One interface per capability' },
          ],
        },
        {
          label: 'Data & services',
          nodes: [
            { name: 'Supabase', detail: 'Postgres and Auth, a schema per environment' },
            { name: 'Analysis API', detail: 'Python and FastAPI on Modal' },
            { name: 'Payments', detail: 'Stripe subscriptions' },
          ],
        },
        {
          label: 'Analysis backend',
          nodes: [
            { name: 'Agent pipeline', detail: 'LangGraph, one run per page' },
            { name: 'Scheduled jobs', detail: 'Citations and search features' },
            { name: 'Calibration', detail: 'Scores checked against citations' },
          ],
        },
        {
          label: 'External sources',
          nodes: [
            { name: 'AI engines', detail: 'ChatGPT, Claude, Gemini, Perplexity, AI Overviews' },
            { name: 'Google data', detail: 'Search Console, GA4, PageSpeed' },
          ],
        },
      ],
    },
    pipeline: {
      title: 'One page, eight steps',
      caption:
        'What happens when a client analyzes a page. Data-gathering steps run first, so the agents reason over facts instead of raw HTML.',
      steps: [
        { name: 'Crawl', detail: 'Fetch the page, handle redirects and bot protection' },
        { name: 'Audit', detail: 'Accessibility and structured-data checks' },
        { name: 'Search data', detail: 'Search Console, GA4 and Core Web Vitals' },
        { name: 'Keywords', detail: 'What the page ranks and could rank for' },
        { name: 'Diagnose', detail: 'An agent reads the evidence, no advice yet', ai: true },
        { name: 'Plan', detail: 'Several fix strategies, compared', ai: true },
        { name: 'Score', detail: 'Rules score each plan, the agent picks one', ai: true },
        { name: 'Draft', detail: 'Ready-to-apply text for each fix', ai: true },
      ],
    },
    decisions: [
      {
        title: 'LLMs explain, rules score',
        body: 'The numbers a client sees come from deterministic scorers, so the same page always gets the same score. The agents read those results to diagnose, plan and draft fixes, and each step falls back to rule-based output if a model call fails.',
      },
      {
        title: 'Measure, don’t guess',
        body: 'A score is only useful if it predicts what AI engines do. Scheduled jobs track real citations per engine, and the scoring weights are tuned against them, closing the loop from audit to result.',
      },
      {
        title: 'Change the backend without stopping the product',
        body: 'Clients were already using the beta when the data moved to a new backend. Every database call goes through one interface per capability, and each capability switches over behind a flag: first writing to both systems, then reading from the new one only after their results match. CI rejects code that skips the layer.',
      },
      {
        title: 'Three environments from day one',
        body: 'Development, staging and production each have their own database schema and deployments. Every change goes through review, lint, unit and end-to-end tests before it reaches clients.',
      },
    ],
    role: {
      led: [
        'Planned the roadmap, backlog and sprints, and ran delivery with stakeholders.',
        'Defined the platform architecture and the development → staging → production flow.',
        'Coordinated a team that grew from 5 to 11 people across front end, backend and QA.',
      ],
      built: [
        'The multi-tenant admin panel: organizations, roles and team invitations.',
        'Stripe billing and subscription plans.',
        'The free-analysis lead flow, connected to HubSpot.',
        'The redesign of the marketing site and app UI.',
        'Prioritized suggestions and PDF export in the analysis reports.',
        'Ad conversion tracking and in-app feedback that opens Jira tickets.',
        'CI/CD with GitHub Actions and Vercel, plus a maintenance mode for safe releases.',
      ],
    },
    results: [
      { value: '5', label: 'client companies in the closed beta' },
      { value: '550+', label: 'websites monitored' },
      { value: '88,000+', label: 'pages tracked' },
      { value: '2,800+', label: 'page analyses run by the agent pipeline' },
      { value: '53,000+', label: 'AI engine citations recorded' },
      { value: '5', label: 'AI engines tracked' },
    ],
    learned:
      'The hard part of an AI product isn’t the model call. It’s making the output trustworthy: scores that don’t drift, fallbacks when a provider fails, and a way to check every recommendation against what actually happens. And once a product is in clients’ hands, the safe way to change its foundations is in small steps, each one behind a flag and verified before the next.',
  },
  'cnc-oee': {
    headline: 'Turning a mixed CNC fleet into live OEE data',
    intro:
      'A CNC machining manufacturer wanted to measure, automatically and in real time, how its machines were performing. I lead the technical delivery of the platform that connects its machining centers to Microsoft Fabric, from a Python proof of concept to a production pipeline that grows one controller family at a time. All of it delivered remotely.',
    facts: [
      { label: 'Role', value: 'Technical lead, IoT' },
      { label: 'Client', value: 'CNC machining manufacturer' },
      { label: 'Status', value: '17 machines integrated, more in rollout' },
      { label: 'Stack', value: 'MTConnect · KEPServerEX · SQL Server · Fabric' },
    ],
    problem: [
      'OEE (availability × performance × quality) is how a plant knows whether its machines produce or sit idle. The client wanted it calculated automatically, live, with a history to base decisions on and a foundation for its MES, ERP and, later, predictive maintenance.',
      'The fleet made it harder. Controls from four vendors speak different protocols, some machines lacked the vendor licenses to share data, the MES had no place to receive machine data, and the plant network was still being wired machine by machine.',
    ],
    approach: [
      {
        title: 'Prove',
        body: 'A dependency-free Python logger and live HTML monitors ran 24/7 against the first machines, captured 95,000+ records and produced the first availability figures, showing which of the 138 signals per machine really matter.',
      },
      {
        title: 'Build',
        body: 'The production pipeline uses vendor-supported tools: KEPServerEX collects every protocol, SQL Server keeps the history on-site and a gateway publishes it to Microsoft Fabric. Both ran in parallel before the proof of concept was retired.',
      },
      {
        title: 'Scale',
        body: 'Configuration is code: a Python tool on the Kepware API deploys the logging setup for new machines, always tested on one machine before the rest, and every controller family has its own connection plan.',
      },
    ],
    architecture: {
      caption:
        'Data is captured and stored on-premises first, so a cloud or internet outage doesn’t interrupt logging. Fabric receives incremental loads.',
      tiers: [
        {
          label: 'Shop floor',
          nodes: [
            { name: 'Machining centers', detail: 'MTConnect from the control' },
            { name: 'FANUC · Okuma', detail: 'Next: FOCAS driver, custom MTConnect adapter' },
            { name: 'Siemens PLCs', detail: 'Next: S7 over Ethernet' },
          ],
        },
        {
          label: 'Edge server · on-premises',
          nodes: [
            {
              name: 'MTConnect agent',
              detail: 'Self-hosted, for machines without a vendor license',
            },
            { name: 'KEPServerEX', detail: 'One hub for every protocol' },
            { name: 'DataLogger', detail: 'Logs on change, Store & Forward buffer' },
          ],
        },
        {
          label: 'Local history',
          nodes: [
            { name: 'SQL Server', detail: 'A row per signal change, a table per machine family' },
          ],
        },
        {
          label: 'Bridge',
          nodes: [
            {
              name: 'On-premises Data Gateway',
              detail: 'The same path the client’s ERP already uses',
            },
          ],
        },
        {
          label: 'Cloud analytics',
          nodes: [
            {
              name: 'Microsoft Fabric',
              detail: 'Incremental loads; OEE model and dashboards by the BI team',
            },
          ],
        },
      ],
    },
    pipeline: {
      title: 'From spindle to dashboard',
      caption:
        'Each reading follows the same path, whatever the machine brand. Logging only changes keeps the design estimate under 100 MB a day even with 33 machines.',
      steps: [
        { name: 'Signal', detail: 'The control publishes state, mode, part count, spindle speed' },
        { name: 'Collect', detail: 'KEPServerEX reads every machine once a second' },
        { name: 'Filter', detail: 'Only signals that changed are logged' },
        { name: 'Buffer', detail: 'Store & Forward holds data if the database is down' },
        { name: 'Store', detail: 'SQL Server keeps 60 days online, then archives' },
        { name: 'Publish', detail: 'The gateway exposes a read-only connection' },
        { name: 'Load', detail: 'Fabric pulls new rows by timestamp' },
        { name: 'Measure', detail: 'The BI team turns it into OEE per machine' },
      ],
    },
    decisions: [
      {
        title: 'One vendor-supported hub, not glue code',
        body: 'KEPServerEX covers every protocol in the fleet under one license. A full SCADA platform cost far more up front, and an open-source stack had no native FANUC driver and meant hundreds of hours of custom work with no vendor support.',
      },
      {
        title: 'Reuse what the client already runs',
        body: 'A cloud IoT architecture was designed, then replaced by a simpler route: a local SQL Server published through the same gateway the ERP already uses. No new licenses, no extra infrastructure on the server, and a pattern already proven in the plant.',
      },
      {
        title: 'Configuration as code',
        body: 'Hundreds of signals times dozens of machines is too much to click through. A Python tool on the Kepware Configuration API deployed 1,187 logging items in one run with zero errors, after a test on a single machine.',
      },
      {
        title: 'Debug from evidence',
        body: 'Twice the team blamed the wrong component, once a machine family and once the gateway. Both times I found the real cause in the event logs and SQL queries, fixed it and left the buffer sized so it wouldn’t happen again.',
      },
    ],
    role: {
      led: [
        'Lead the technical delivery and the end-to-end architecture, from the controls to Fabric.',
        'Ran the licensing analysis, budgets and presentations, and coordinated five parties remotely: the client, the MES vendor, the BI team, the network contractor and our team.',
        'Plan the rollout to 32+ machines, family by family, as the plant network grows.',
      ],
      built: [
        'The Python proof of concept and its live HTML monitors.',
        'The on-site SQL Server history and the KEPServerEX logging setup.',
        'The Python tool that automates Kepware configuration.',
        'The self-hosted MTConnect agent for machines without vendor licenses.',
        'A catalog of the 138 signals per machine, mapped to the OEE factors and approved by the client.',
        'The operations plan: retention, backups and data-freshness monitoring.',
      ],
    },
    results: [
      { value: '17', label: 'machining centers integrated' },
      { value: '138', label: 'signals cataloged per machine' },
      { value: '1,187', label: 'logging items deployed in one run, zero errors' },
      { value: '95,000+', label: 'records captured by the proof of concept' },
      { value: '5', label: 'parties coordinated, fully remote' },
      { value: '32+', label: 'machines on the roadmap' },
    ],
    learned:
      'In industrial IoT the hard part isn’t the cloud, it’s the last meter: every controller brand speaks differently, licenses decide what’s possible, and a machine reporting ACTIVE isn’t always cutting metal. A disconnected machine doesn’t send bad data, it sends nothing, and the OEE logic has to read that silence correctly. And a part counter can’t tell good parts from scrap, so the quality factor needs data from outside the machine.',
  },
  'ey-capital-edge': {
    headline: 'Generative AI inside an M&A transaction platform',
    intro:
      'EY Capital Edge is EY’s AI-powered platform for running mergers, acquisitions, carve-outs and transformations: workplans, PMO, operating models, transition services agreements (TSAs) and value capture in one place, on top of a library of EY-Parthenon practices. On a Globant team of about 20 people, I built generative AI features for the consultants who use it: an assistant that answers questions about each project, and generators that draft the documents a deal needs.',
    facts: [
      { label: 'Role', value: 'Data Scientist, generative AI' },
      { label: 'Team', value: '~20 people at Globant' },
      { label: 'Users', value: 'EY transaction consultants' },
      { label: 'Stack', value: 'Azure OpenAI · LlamaIndex · Autogen' },
    ],
    problem: [
      'An M&A program produces a mountain of documents: workplans with hundreds of dependent tasks, operating models, and service agreements between the buyer and the seller. Consultants spent days drafting first versions from templates and project data spread across databases and SharePoint.',
      'The data is also some of the most sensitive a company has. Any AI feature had to answer only with what each consultant is allowed to see, inside the client’s Azure environment.',
    ],
    approach: [
      {
        title: 'Ask',
        body: 'An assistant that answers project-specific questions, with agents that pick the right source for each question: project data, documents or the platform’s own records.',
      },
      {
        title: 'Draft',
        body: 'Five content generators that write first drafts of deal documents, built as multi-agent workflows so each part of a long document gets planned, written and reviewed.',
      },
      {
        title: 'Ground',
        body: 'A retrieval layer prototype that indexed 4M+ project-document chunks, with live connectors and access rules applied before anything reaches the model.',
      },
    ],
    architecture: {
      caption:
        'A simplified view of the parts I worked on. The real platform has many more services; this shows how the AI features fit in.',
      tiers: [
        {
          label: 'People',
          nodes: [{ name: 'Consultants', detail: 'Deal and transformation teams' }],
        },
        {
          label: 'Platform',
          nodes: [
            { name: 'Capital Edge apps', detail: 'PMO, workplans, TSAs, value capture' },
            { name: 'API layer', detail: 'Azure API Management' },
          ],
        },
        {
          label: 'AI services',
          nodes: [
            { name: 'Orchestrator', detail: 'Routes each request, Azure Functions' },
            { name: 'Assistant agents', detail: 'LlamaIndex' },
            { name: 'Content generators', detail: 'Autogen and LlamaIndex Workflows' },
          ],
        },
        {
          label: 'Models & retrieval',
          nodes: [
            { name: 'Azure OpenAI', detail: 'Chat and embedding models' },
            { name: 'Azure AI Search', detail: 'Hybrid search with access filters' },
          ],
        },
        {
          label: 'Data',
          nodes: [
            { name: 'SQL Server', detail: 'Project and financial data' },
            { name: 'SharePoint', detail: 'Project documents' },
            { name: 'Key Vault', detail: 'Secrets and access configuration' },
          ],
        },
      ],
    },
    pipeline: {
      title: 'How a generator drafts a document',
      caption:
        'The general pattern behind the generators: split a long document into parts with clear roles, ground each part in project data, and hand the consultant an editable draft.',
      steps: [
        { name: 'Request', detail: 'A consultant picks the document type and the project' },
        { name: 'Gather', detail: 'Project data and related documents are retrieved' },
        { name: 'Outline', detail: 'An agent plans the sections from the template', ai: true },
        { name: 'Write', detail: 'Agents draft each section from the evidence', ai: true },
        { name: 'Review', detail: 'A reviewer agent checks gaps and consistency', ai: true },
        { name: 'Revise', detail: 'Drafts go back for fixes until they pass', ai: true },
        { name: 'Assemble', detail: 'Sections are joined in the expected format' },
        { name: 'Edit', detail: 'The consultant reviews and finishes the draft' },
      ],
    },
    decisions: [
      {
        title: 'Agents with roles for long documents',
        body: 'A single prompt loses structure on a long agreement. Splitting the work into planning, writing and review gave more complete first drafts that needed less editing.',
      },
      {
        title: 'Security before the model',
        body: 'Access rules are applied in retrieval, so the model only ever sees what the consultant may see. The model is never trusted to hide data on its own.',
      },
      {
        title: 'Live connectors over copies',
        body: 'Reading project data and documents through live connectors keeps answers current with the deal, instead of relying on exports that go stale.',
      },
      {
        title: 'Small services for live numbers',
        body: 'The Value Capture, PMO and Operating Model apps got Python microservices (FastAPI on Kubernetes) that expose financial KPIs in real time.',
      },
    ],
    role: {
      labels: ['Built', 'Improved'],
      led: [
        'The design of the project assistant: agents, orchestration and sources.',
        'Five AI content generators with Autogen and LlamaIndex Workflows.',
        'The retrieval layer prototype: 4M+ embeddings, live connectors and access rules.',
        'FastAPI microservices on AKS for the Value Capture, PMO and Operating Model apps.',
      ],
      built: [
        'The TSA generator: prompts and source data for more complete first drafts.',
        'The Workplan generator: logic that assembles schedules with task dependencies.',
      ],
    },
    results: [
      { value: 'Days → hours', label: 'to draft a first version of a document' },
      { value: '5', label: 'AI content generators built' },
      { value: '4M+', label: 'document embeddings in the retrieval prototype' },
      { value: '3', label: 'platform apps modernized with live KPIs' },
    ],
    learned:
      'In enterprise AI the model is the easiest part to swap. What makes a feature usable is everything around it: permissions that follow the user, data that stays current, and output shaped like the documents people already work with.',
  },
  'airbus-onprem': {
    headline: 'A private AI assistant that never leaves the building',
    intro:
      'Airbus engineers needed answers from manuals, standards and internal documents that can’t be sent to a cloud AI service. In a team of four at Band of Coders, we built an assistant that runs entirely on one local GPU machine, packaged so it can be installed without an internet connection.',
    facts: [
      { label: 'Role', value: 'AI engineer' },
      { label: 'Team', value: '4 people at Band of Coders' },
      { label: 'Timeline', value: 'Nov 2024 – Jan 2025' },
      { label: 'Hardware', value: 'One NVIDIA RTX 6000' },
    ],
    problem: [
      'Engineering teams work with large volumes of technical manuals, standards and internal documents. Finding the right paragraph takes time, and a chat assistant would help, but sending those documents to a public AI service is not an option.',
      'So everything had to run inside the company: the model, the search index and the interface, on hardware the client controls, installed by its own IT team on a network with no internet access.',
    ],
    approach: [
      {
        title: 'Contain',
        body: 'The language model, the embedding model, the vector database and the chat interface all run on one machine with a single GPU. No request leaves the network.',
      },
      {
        title: 'Package',
        body: 'Container images and model files are prepared on a connected machine, carried in and loaded offline, with step-by-step guides so the client’s IT can install and update it.',
      },
      {
        title: 'Expire',
        body: 'Uploaded documents get a retention period, and a background service deletes them when it ends, so sensitive files don’t stay in the index forever.',
      },
    ],
    architecture: {
      caption:
        'Everything runs in Docker on one machine. Answers cite the documents they come from.',
      tiers: [
        {
          label: 'People',
          nodes: [{ name: 'Engineers', detail: 'Web chat with cited sources' }],
        },
        {
          label: 'Application',
          nodes: [
            { name: 'AnythingLLM', detail: 'Chat interface, workspaces, document ingestion' },
          ],
        },
        {
          label: 'Local AI · GPU',
          nodes: [
            { name: 'Ollama', detail: 'Llama, 4-bit quantized' },
            { name: 'Embeddings', detail: 'mxbai-embed-large' },
          ],
        },
        {
          label: 'Storage',
          nodes: [
            { name: 'ChromaDB', detail: 'Vector index of the documents' },
            { name: 'Documents', detail: 'Manuals, standards, internal files' },
          ],
        },
        {
          label: 'Operations',
          nodes: [
            { name: 'Retention service', detail: 'Deletes documents when they expire' },
            { name: 'Log viewer', detail: 'Readable logs for every service' },
          ],
        },
      ],
    },
    pipeline: {
      title: 'From document to answer',
      caption:
        'Documents are indexed once; each question then searches the index and sends only the best matches to the model.',
      steps: [
        { name: 'Upload', detail: 'An engineer adds a manual or standard' },
        { name: 'Extract', detail: 'Text is pulled from the file' },
        { name: 'Split', detail: 'The text is cut into searchable chunks' },
        { name: 'Embed', detail: 'Each chunk becomes a vector on the GPU' },
        { name: 'Store', detail: 'Vectors go into ChromaDB' },
        { name: 'Ask', detail: 'The question is embedded the same way' },
        { name: 'Retrieve', detail: 'The closest chunks are selected' },
        { name: 'Answer', detail: 'Llama answers from them and cites sources', ai: true },
      ],
    },
    decisions: [
      {
        title: 'A small, quantized model on one GPU',
        body: 'A 7–8B Llama model quantized to 4 bits, with a tuned context window and GPU layers, fits in the card’s memory with room for embeddings and answers fast enough for chat.',
      },
      {
        title: 'Proven open-source building blocks',
        body: 'AnythingLLM and Ollama provide document ingestion, chat and model serving out of the box. The team’s effort went where it mattered: GPU deployment, offline installation and data retention.',
      },
      {
        title: 'Offline by design',
        body: 'Nothing is downloaded at install time. Images and models are exported on a connected machine and loaded on site, and health checks and startup order make the stack come up on its own.',
      },
      {
        title: 'Data that expires',
        body: 'Documents uploaded for a task shouldn’t stay forever. I designed and built a service that removes them after their retention period, with retries and a lock so two runs never collide.',
      },
    ],
    role: {
      labels: ['Built', 'Documented'],
      led: [
        'NVIDIA GPU support in the Docker Compose deployment.',
        'The document-retention service.',
        'A log tool that turns the services’ output into readable events.',
        'Configurations for NVIDIA GPUs and for Mac development machines.',
      ],
      built: [
        'The offline installation guides, step by step with screenshots.',
        'Most of the project README: setup, configuration and operation.',
      ],
    },
    results: [
      { value: '1', label: 'GPU machine runs the whole stack' },
      { value: '0', label: 'cloud services needed to run it' },
      { value: '4-bit', label: 'quantized model, sized to the GPU' },
      { value: '~10 weeks', label: 'from first commit to handover' },
    ],
    learned:
      'Running AI on-premises trades a cloud bill for operational work: fitting a model in GPU memory, installing without internet and deciding how long data lives. The model was the smallest part. Packaging and documentation are what make it usable by a team that isn’t yours.',
  },
}

export const caseStudyIds = Object.keys(caseStudies)
