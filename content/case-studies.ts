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
}

export const caseStudyIds = Object.keys(caseStudies)
