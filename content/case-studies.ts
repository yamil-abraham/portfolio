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
  role: { led: string[]; built: string[] }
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
}

export const caseStudyIds = Object.keys(caseStudies)
