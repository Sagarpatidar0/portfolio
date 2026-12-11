/*
  Every project on the site comes from this file.

  All entries are ANONYMIZED: no client, employer, product or people names.
  Facts (what it does, counts, stack) were taken from each project's own docs
  and code. Remove any entry that is not yours to show, and edit freely.

  featured: true  -> shown as a large case study
  tier: 'case'    -> listed in the full index
  tier: 'lab'     -> listed under experiments and prototypes
*/

export type Status =
  | 'Live'
  | 'Rolling out'
  | 'Pilot'
  | 'Launch-ready'
  | 'In build'
  | 'Prototype'
  | 'Experiment'

export const sectors = [
  'Manufacturing',
  'Healthcare',
  'Marketing and creators',
  'Commerce',
  'Operations and HR',
  'AI and automation',
  'Developer tools',
  'Consumer and learning',
] as const

export type Sector = (typeof sectors)[number]

export type Project = {
  id: string
  title: string
  sector: Sector
  /** Who it was built for, described generically. */
  client: string
  kind: string
  year: string
  status: Status
  /** One or two sentences: the problem, then the system. */
  summary: string
  /** Concrete things the system does, each evidenced in the project. */
  highlights: string[]
  stack: string[]
  /** Numbers taken from the project's docs or code. */
  figures: { value: string; label: string }[]
  tier: 'case' | 'lab'
  featured?: boolean
}

export const projects: Project[] = [
  /* ───────────── Manufacturing ───────────── */
  {
    id: 'sheets-erp-migration',
    title: 'Spreadsheet ERP migration',
    sector: 'Manufacturing',
    client: 'Pharmaceutical manufacturer',
    kind: 'ERP migration',
    year: '2026',
    status: 'Rolling out',
    summary:
      'A manufacturer ran purchase, store, QA, QC, accounts and dispatch on Google Sheets and Apps Script. This moves all of it to Node and PostgreSQL without rewriting a single system.',
    highlights: [
      'A Node re-implementation of the Apps Script runtime runs each system’s original code unchanged',
      'A spreadsheet engine on PostgreSQL keeps every tab’s name, shape and formulas',
      'Own formula engine: parser, array formulas, spills and QUERY',
      'Cell-by-cell proof against the values the original sheets stored',
      'Warehouse pilot first: 95 tabs and about 439k rows moved behind a shim, code untouched',
    ],
    stack: ['Node.js', 'PostgreSQL', 'Apps Script', 'Python'],
    figures: [
      { value: '19', label: 'systems moved' },
      { value: '439k', label: 'rows in the warehouse pilot' },
      { value: '2,359x', label: 'faster on one report in benchmarks' },
    ],
    tier: 'case',
    featured: true,
  },
  {
    id: 'costing-engine',
    title: 'Costing and enquiry workflow',
    sector: 'Manufacturing',
    client: 'Pharmaceutical manufacturer',
    kind: 'Workflow system',
    year: '2026',
    status: 'Launch-ready',
    summary:
      'Product costing lived in a legacy script nobody dared touch. A standalone formula engine now reproduces the cost sheets to the rupee, inside a ten-stage enquiry workflow.',
    highlights: [
      'Framework-free costing engine with golden tests that match the client’s own sheets to the rupee',
      'Ten-stage enquiry state machine with role-based routing',
      'Importers for about 13.8k master records',
      'Two-way sync with six existing spreadsheet systems',
      'Gross-profit dashboard, quotation and order-acknowledgement prints',
    ],
    stack: ['NestJS', 'MongoDB', 'React', 'Tailwind CSS', 'Vitest'],
    figures: [
      { value: '12', label: 'golden cost-sheet tests' },
      { value: '10', label: 'workflow stages' },
      { value: '25', label: 'API modules' },
    ],
    tier: 'case',
    featured: true,
  },
  {
    id: 'lead-to-order',
    title: 'Lead-to-order system',
    sector: 'Manufacturing',
    client: 'Pharmaceutical manufacturer',
    kind: 'Business system',
    year: '2026',
    status: 'In build',
    summary:
      'Business development ran across nine roles with hand-offs lost between them. One shared data plane now carries a lead from first contact to purchase order, with every hand-off timed.',
    highlights: [
      'Nine roles with strict scope boundaries on one data plane',
      'Turnaround-time rules enforced on every hand-off',
      'Live updates through per-role and per-team Socket.IO rooms',
      'Derived fields fill themselves from the selected lead, company or order',
      'Replaces a 13-module Apps Script system',
    ],
    stack: ['NestJS', 'MongoDB', 'React', 'Zustand', 'Socket.IO', 'Google Cloud Storage'],
    figures: [{ value: '9', label: 'user roles' }],
    tier: 'case',
  },
  {
    id: 'order-taking',
    title: 'Sales order-taking system',
    sector: 'Manufacturing',
    client: 'Pharmaceutical manufacturer',
    kind: 'Business system',
    year: '2026',
    status: 'In build',
    summary:
      'Sales coordinators raised rate, quantity and artwork changes as three separate requests. They are now one request, with each aspect approved on its own.',
    highlights: [
      'One change request, three independent decisions',
      'Dispatch follow-ups, targets and scoring',
      'Scheduler and sync with the lead-to-order masters',
      'Rotating refresh tokens',
    ],
    stack: ['NestJS', 'MongoDB', 'React', 'TanStack Query', 'Zustand'],
    figures: [{ value: '30', label: 'API modules' }],
    tier: 'case',
  },
  {
    id: 'regulatory-portal',
    title: 'Regulatory affairs portal',
    sector: 'Manufacturing',
    client: 'Pharmaceutical exporter',
    kind: 'Document portal',
    year: '2026',
    status: 'In build',
    summary:
      'Dossier requests, registration certificates and QC documents for export markets, for internal staff and for clients through their own portal.',
    highlights: [
      'Importer for the legacy data bank: 855 files, about 19 GB',
      'Three-layer authorization: role rules, module permission, object policy',
      'Certificate expiry reminders and versioned dossier releases',
      'Realtime notifications and cloud file storage',
    ],
    stack: ['NestJS', 'MongoDB', 'React', 'Mantine', 'Google Cloud Storage'],
    figures: [
      { value: '855', label: 'legacy files imported' },
      { value: '20', label: 'API modules' },
    ],
    tier: 'case',
  },
  {
    id: 'erp-rebuild',
    title: 'Company-wide ERP rebuild',
    sector: 'Manufacturing',
    client: 'Pharmaceutical manufacturer',
    kind: 'ERP',
    year: '2026',
    status: 'In build',
    summary:
      'One web app to replace about fourteen department spreadsheets, rebuilt test-first after a first version proved the data model.',
    highlights: [
      'Strict layers per module: domain, application, infrastructure, HTTP',
      'Rulebook-driven test-first process with acceptance documents',
      'Contracts shared between services and web',
      'First version seeded 69 roles and about 13,400 master records',
    ],
    stack: ['NestJS', 'MongoDB', 'React', 'Zod', 'Biome', 'pnpm workspaces'],
    figures: [
      { value: '380', label: 'spec files' },
      { value: '21', label: 'modules' },
    ],
    tier: 'case',
  },

  /* ───────────── Healthcare ───────────── */
  {
    id: 'hospital-saas',
    title: 'Hospital management SaaS',
    sector: 'Healthcare',
    client: 'Hospitals of 30 to 300 beds',
    kind: 'Multi-tenant SaaS',
    year: '2026',
    status: 'In build',
    summary:
      'A bed-centred hospital system: reception, wards, billing, pharmacy stock, payroll and a patient portal, with every hospital isolated as its own tenant.',
    highlights: [
      'Atomic compare-and-set writes for bed allocation and token numbers, tested under concurrency',
      'Strict tenant isolation: a cross-tenant probe returns 404',
      'Billing ledger kept in whole paise, with GST invoices',
      'Statutory payroll where every rate is dated configuration',
      'Patient portal with OTP login, installable as a PWA, and FHIR R4 export',
    ],
    stack: ['React', 'NestJS', 'MongoDB', 'TanStack Query', 'Jest', 'Vitest', 'Playwright'],
    figures: [
      { value: '30', label: 'server modules' },
      { value: '1,279', label: 'automated tests' },
      { value: '8', label: 'staff roles' },
    ],
    tier: 'case',
    featured: true,
  },
  {
    id: 'clinic-management',
    title: 'Clinic and hospital management system',
    sector: 'Healthcare',
    client: 'Clinics and hospitals',
    kind: 'Web and mobile product',
    year: '2026',
    status: 'Live',
    summary:
      'A staff web app and a patient mobile app covering appointments, reception tokens, the doctor’s chamber, inpatient billing, pathology and pharmacy.',
    highlights: [
      'Voice EMR and transcription, with AI summaries of test reports',
      'Realtime updates, push notifications and WhatsApp messaging',
      'PDF generation and Excel import and export',
      'Patient app on React Native, shipped to both app stores',
    ],
    stack: ['React', 'NestJS', 'MongoDB', 'React Native', 'Socket.IO', 'Firebase', 'OpenAI'],
    figures: [{ value: '75', label: 'API modules' }],
    tier: 'case',
  },
  {
    id: 'diet-platform',
    title: 'Clinical diet-chart platform',
    sector: 'Healthcare',
    client: 'Kidney-care clinics and dietitians',
    kind: 'Clinical tool',
    year: '2026',
    status: 'Live',
    summary:
      'Dietitians build personalised meal plans from food, ingredient and meal-pattern masters, and hand the patient a printed chart in their own language.',
    highlights: [
      'Diet templates with calorie and percentage variation and substitutes',
      'AI food suggestions and generated food images',
      'Separate PDF microservice for the printed chart',
      'Embeds inside partner EMR systems through an iframe integration',
    ],
    stack: ['React', 'NestJS', 'MongoDB', 'Flask', 'WeasyPrint', 'OpenAI'],
    figures: [{ value: '75', label: 'API modules' }],
    tier: 'case',
  },
  {
    id: 'pathology-saas',
    title: 'Pathology lab SaaS',
    sector: 'Healthcare',
    client: 'Diagnostic centres',
    kind: 'Multi-tenant SaaS',
    year: '2026',
    status: 'Live',
    summary:
      'Patient visits, billing, test reports, appointments and expenses for diagnostic labs, with each centre’s data in its own collections.',
    highlights: [
      'Request-scoped database service gives every centre its own collections',
      'Configurable tests, panels, packages, units and report formats',
      'Report PDFs delivered over WhatsApp and email',
      'Collection centres, agents and referring doctors',
    ],
    stack: ['NestJS', 'MongoDB', 'Puppeteer', 'React', 'Redux Toolkit', 'Tailwind CSS'],
    figures: [{ value: '20', label: 'master modules' }],
    tier: 'case',
  },
  {
    id: 'token-queue',
    title: 'Live token queue',
    sector: 'Healthcare',
    client: 'Clinics',
    kind: 'Real-time system',
    year: '2026',
    status: 'In build',
    summary:
      'Appointments and per-doctor token queues, with a waiting-room display that updates the moment a token moves.',
    highlights: [
      'One queue engine is the only code allowed to change a token’s status',
      'Shared contract package: a renamed status breaks the build on both sides',
      'Reception, doctor, admin and TV display screens',
      'MongoDB transactions behind every queue move',
    ],
    stack: ['NestJS', 'MongoDB', 'Socket.IO', 'React', 'pnpm workspaces'],
    figures: [{ value: '4', label: 'screen types' }],
    tier: 'case',
  },

  /* ───────────── Marketing and creators ───────────── */
  {
    id: 'creator-discovery',
    title: 'Creator discovery engine',
    sector: 'Marketing and creators',
    client: 'Influencer marketing agency',
    kind: 'AI-assisted tool',
    year: '2026',
    status: 'Live',
    summary:
      'A campaign team needed hundreds of on-brief creators without trawling profiles by hand. They describe who they want in plain language and export a qualified list.',
    highlights: [
      'Browser extension walks the “similar accounts” graph in a real session',
      'Resumable multi-device work queue that never hands one profile to two crawlers',
      'LLM reads captions and sorts each profile into the team’s own buckets',
      'Hybrid search: embeddings plus a weighted text index',
    ],
    stack: ['React', 'NestJS', 'MongoDB', 'Redis', 'BullMQ', 'OpenAI', 'Chrome extension'],
    figures: [
      { value: '180k', label: 'profiles searchable' },
      { value: '2', label: 'browser extensions' },
    ],
    tier: 'case',
    featured: true,
  },
  {
    id: 'campaign-ops',
    title: 'Campaign operations suite',
    sector: 'Marketing and creators',
    client: 'Influencer marketing agency',
    kind: 'Internal platform',
    year: '2026',
    status: 'Live',
    summary:
      'An agency planned campaigns in spreadsheets and chased posted links by hand. Managers now build budgeted plans from a creator library, and operations runs the live campaign in one place.',
    highlights: [
      'Plan builder spends a budget across categories',
      'Posted links processed in background queues, with a live status per link',
      'Excel import and export for plans, carts and reports',
      'Bulk creator import from CSV or JSON with per-vendor pricing',
    ],
    stack: ['React', 'TanStack Query', 'NestJS', 'MongoDB', 'Redis', 'Bull'],
    figures: [
      { value: '34k', label: 'creator profiles' },
      { value: '15', label: 'backend modules' },
      { value: '82', label: 'categories' },
    ],
    tier: 'case',
  },
  {
    id: 'campaign-insights',
    title: 'Campaign insights dashboard',
    sector: 'Marketing and creators',
    client: 'Film marketing agency',
    kind: 'Analytics dashboard',
    year: '2026',
    status: 'Live',
    summary:
      'Clients asked how their campaign was doing and got a screenshot. Each campaign now has a shareable page with reach, views and engagement, refreshed by a worker.',
    highlights: [
      'One provider layer for Instagram, YouTube, Reddit and X',
      'Rotates a pool of scraping tokens and tracks their usage',
      'Spreadsheet add-on: paste links into a sheet, stats fill in',
      'Separate worker service refreshes content metrics',
    ],
    stack: ['React', 'NestJS', 'MongoDB', 'ApexCharts', 'Apify', 'Cloudflare Pages'],
    figures: [
      { value: '4', label: 'platforms tracked' },
      { value: '12', label: 'backend modules' },
    ],
    tier: 'case',
  },
  {
    id: 'creator-marketplace',
    title: 'Brand and creator marketplace',
    sector: 'Marketing and creators',
    client: 'Marketplace startup',
    kind: 'Mobile and web marketplace',
    year: '2026',
    status: 'In build',
    summary:
      'Brands post campaigns; creators apply, deliver and get paid. One mobile app with two logins, a web dashboard for businesses and an audited admin console.',
    highlights: [
      'Monorepo with four apps and shared types and design tokens',
      'Realtime chat, wallet and withdrawals, disputes and moderation',
      'Hardened for launch: rate limits, validated config, health checks',
      'End-to-end specs for auth, payments, wallet and a full user journey',
    ],
    stack: ['React Native', 'Expo', 'Next.js', 'NestJS', 'MongoDB', 'Redis', 'AWS S3'],
    figures: [
      { value: '4', label: 'apps from one codebase' },
      { value: '59', label: 'mobile screens' },
      { value: '25', label: 'API modules' },
    ],
    tier: 'case',
    featured: true,
  },
  {
    id: 'affiliate-network',
    title: 'Creator affiliate network',
    sector: 'Marketing and creators',
    client: 'Entertainment marketing agency',
    kind: 'Platform',
    year: '2026',
    status: 'In build',
    summary:
      'Creators promote films and shows and are paid on results. The platform has to know which clicks are real and never pay past a budget.',
    highlights: [
      'Click engine scores IP, device fingerprint and user-agent to leave bots and self-clicks unpaid',
      'Five budget caps enforced atomically, with overflow deferred to the next day',
      'Performance and affiliate campaign types',
      'Payouts with KYC, tax deduction and GST invoices',
    ],
    stack: ['React', 'NestJS', 'MongoDB', 'React Query', 'Zustand'],
    figures: [
      { value: '19', label: 'backend modules' },
      { value: '3', label: 'roles' },
    ],
    tier: 'case',
  },
  {
    id: 'agency-accounting',
    title: 'Agency accounting ledger',
    sector: 'Marketing and creators',
    client: 'Digital marketing agencies',
    kind: 'Finance system',
    year: '2026',
    status: 'Launch-ready',
    summary:
      'An agency could not see what each client had committed against what had been received. The ledger tracks both per campaign, with GST and tax deduction worked out for you.',
    highlights: [
      'GST split chosen automatically from the two states',
      'Bulk payouts by pasting spreadsheet rows, with a bank-upload file per batch',
      'Append-only audit log with before and after values per field',
      'Profit and loss on accrual or cash basis, and receivables ageing',
    ],
    stack: ['Next.js', 'MongoDB', 'Zod', 'React PDF', 'Vitest', 'Docker'],
    figures: [
      { value: '16', label: 'data models' },
      { value: '3', label: 'roles' },
    ],
    tier: 'case',
  },

  /* ───────────── Commerce ───────────── */
  {
    id: 'omnichannel-retail',
    title: 'Omnichannel retail and POS',
    sector: 'Commerce',
    client: 'Home and lifestyle retailer',
    kind: 'Retail platform',
    year: '2026',
    status: 'In build',
    summary:
      'One back end behind the shop counter, the back office and the online store: catalogue, stock, procurement, orders and GST invoicing, with a till that keeps selling offline.',
    highlights: [
      'Offline-capable POS with idempotent sync',
      'Gapless GST invoice numbers, with blocks pre-allocated to offline tills',
      'Integer-paise money and FIFO cost batches with landed-cost allocation',
      'Order state machine on database transactions',
      'Deny-by-default permissions: the API refuses to boot with an unannotated route',
    ],
    stack: ['NestJS', 'Fastify', 'MongoDB', 'Redis', 'React', 'Next.js', 'Turborepo'],
    figures: [
      { value: '4', label: 'apps on one API' },
      { value: '25', label: 'API modules' },
      { value: '9', label: 'import types' },
    ],
    tier: 'case',
    featured: true,
  },
  {
    id: 'gift-store',
    title: '3D-printed gifts store',
    sector: 'Commerce',
    client: 'Craft and gifting brand',
    kind: 'Online store',
    year: '2026',
    status: 'Launch-ready',
    summary:
      'Shoppers preview a personalised gift in 3D and AR, add their text or photo, pay, and track the parcel.',
    highlights: [
      '3D and AR previews from uploaded models',
      'Per-product personalisation, re-validated and re-priced on the server',
      'Payments with signature checks, webhooks and automatic refunds',
      'Courier integration from order push to tracking updates',
    ],
    stack: ['Next.js', 'React', 'MongoDB', 'Zustand', 'Razorpay', 'Shiprocket'],
    figures: [
      { value: '11', label: 'data models' },
      { value: '9', label: 'admin sections' },
    ],
    tier: 'case',
  },

  /* ───────────── Operations and HR ───────────── */
  {
    id: 'field-workforce',
    title: 'Field workforce platform',
    sector: 'Operations and HR',
    client: 'Facility management company',
    kind: 'Web and mobile platform',
    year: '2026',
    status: 'Pilot',
    summary:
      'From onboarding to roster to attendance: staff check in on their phones inside a geofence, and clients see planned against actual on their own portal.',
    highlights: [
      'Geofenced self check-in from mobile, with an optional selfie',
      'Overnight-shift and grace-based lateness rules',
      'Planned-versus-actual exceptions, with Excel and PDF reports',
      'Separate OTP sign-in for field staff alongside staff accounts',
    ],
    stack: ['React', 'NestJS', 'MongoDB', 'React Native', 'Expo', 'Docker', 'GitHub Actions'],
    figures: [
      { value: '7', label: 'roles' },
      { value: '28', label: 'backend modules' },
    ],
    tier: 'case',
    featured: true,
  },
  {
    id: 'hospitality-ops',
    title: 'Hospitality operations platform',
    sector: 'Operations and HR',
    client: 'Restaurant and hotel brands',
    kind: 'Operations platform',
    year: '2026',
    status: 'In build',
    summary:
      'Restaurants tracked grooming, outlet checklists and kitchen wastage on paper. Outlets now file daily checks, inspectors log visits, and owners see it all on one dashboard.',
    highlights: [
      'Opening, 3 PM and closing checklists per outlet',
      'Inspection visits with photos, recommendations and corrective actions',
      'Custom roles built from modules and seven permission types',
      'Every query scoped by brand and outlet on the server',
    ],
    stack: ['Next.js', 'MongoDB', 'Tailwind CSS', 'Recharts', 'Turborepo', 'Docker'],
    figures: [{ value: '7', label: 'built-in roles' }],
    tier: 'case',
  },
  {
    id: 'recruitment-platform',
    title: 'Recruitment platform',
    sector: 'Operations and HR',
    client: 'Multi-company HR teams',
    kind: 'Applicant tracking',
    year: '2026',
    status: 'Pilot',
    summary:
      'Hiring pipelines, interview plans, scorecards and approval chains that HR edits as data, not something a developer has to change.',
    highlights: [
      'Pipelines, stages, scorecards and automation rules are all configuration',
      'Organisation isolation enforced in the repository layer',
      'Resume parsing with a choice of six AI providers',
      'Drag-and-drop pipeline board, chat and background queues',
      'Consent capture with retention and erasure tooling',
    ],
    stack: ['React', 'NestJS', 'MongoDB', 'Redis', 'BullMQ', 'Socket.IO', 'Docker'],
    figures: [
      { value: '37', label: 'backend modules' },
      { value: '29', label: 'pages' },
    ],
    tier: 'case',
  },
  {
    id: 'call-quality',
    title: 'Call-centre quality desk',
    sector: 'Operations and HR',
    client: 'Telecalling team',
    kind: 'Audit dashboard',
    year: '2026',
    status: 'Live',
    summary:
      'Auditors score telecaller calls against templates, on top of the dialer the team already uses.',
    highlights: [
      'Idempotent webhook ingestion with delayed recording reconciliation',
      'Live call stream over server-sent events',
      'Scoring templates with critical and fatal parameters',
      'Excel import and export matching the team’s audit workbooks',
    ],
    stack: ['Next.js', 'MongoDB', 'Recharts', 'ExcelJS', 'Docker'],
    figures: [{ value: '3', label: 'roles' }],
    tier: 'case',
  },
  {
    id: 'meeting-hub',
    title: 'Meeting hub',
    sector: 'Operations and HR',
    client: 'Internal teams on Google Workspace',
    kind: 'Productivity tool',
    year: '2026',
    status: 'In build',
    summary: 'Schedule, record, summarise and share meetings, with action items pulled out for you.',
    highlights: [
      'Calendar sync with webhooks',
      'Recording ingestion, including from voice-recorder devices',
      'AI summaries and action items on background queues',
    ],
    stack: ['NestJS', 'MongoDB', 'BullMQ', 'Redis', 'React', 'OpenAI'],
    figures: [{ value: '18', label: 'API modules' }],
    tier: 'case',
  },

  /* ───────────── AI and automation ───────────── */
  {
    id: 'rag-assistant',
    title: 'B2B chat assistant and website',
    sector: 'AI and automation',
    client: 'Contract manufacturer',
    kind: 'RAG assistant',
    year: '2026',
    status: 'Launch-ready',
    summary:
      'Buyers ask about capabilities and get grounded answers from the company’s own material, on a multilingual website that turns the conversation into a lead.',
    highlights: [
      'Agent graph: language detect, scope guard, intent, query rewrite, retrieve',
      'Hybrid retrieval: vector plus keyword search, fused and reranked',
      'Deterministic guard refuses consumer-health and disease-claim questions',
      'Streams into an embeddable widget isolated in a shadow DOM',
      'Website in five languages with a database-driven blog and admin',
    ],
    stack: ['FastAPI', 'LangGraph', 'Gemini', 'FAISS', 'Redis', 'Next.js', 'Docker'],
    figures: [
      { value: '5', label: 'languages' },
      { value: '15', label: 'site sections' },
    ],
    tier: 'case',
    featured: true,
  },
  {
    id: 'training-video-pipeline',
    title: 'Training video pipeline',
    sector: 'AI and automation',
    client: 'Manufacturer’s training team',
    kind: 'Content pipeline and LMS',
    year: '2026',
    status: 'Pilot',
    summary:
      'A 90-slide training deck goes in; narrated, animated videos and a small learning portal with quizzes come out.',
    highlights: [
      'Slide extraction, narration scripts and speech with word timings',
      'Animations triggered by anchor phrases in the narration',
      'Generated motion-graphics scenes rendered to video',
      'Course and quiz builder with rotating refresh tokens',
    ],
    stack: ['Python', 'Remotion', 'React', 'NestJS', 'MongoDB', 'ElevenLabs'],
    figures: [
      { value: '92', label: 'generated scenes' },
      { value: '14', label: 'pipeline steps' },
    ],
    tier: 'case',
  },
  {
    id: 'mail-intelligence',
    title: 'Mailbox intelligence layer',
    sector: 'AI and automation',
    client: 'Internal product',
    kind: 'AI indexing service',
    year: '2026',
    status: 'In build',
    summary:
      'Classifies, scores and indexes a mailbox so the important threads surface and anything can be found by meaning.',
    highlights: [
      'Sync state machine: initial, incremental, watch renewal, reconciliation',
      'Deterministic rules first, then tiered language models',
      'Hybrid search on embeddings and text',
      'Encrypted OAuth tokens and a deletion cascade',
    ],
    stack: ['Fastify', 'BullMQ', 'Redis', 'MongoDB Atlas Search', 'Next.js', 'Gemini'],
    figures: [{ value: '8', label: 'worker processors' }],
    tier: 'case',
  },

  /* ───────────── Developer tools ───────────── */
  {
    id: 'deploy-kit',
    title: 'Deploy kit',
    sector: 'Developer tools',
    client: 'Own team',
    kind: 'Deployment tooling',
    year: '2026',
    status: 'Live',
    summary:
      'One way to ship Node, NestJS, Next.js and React apps to a plain Ubuntu server: a GitHub Action and a self-hosted dashboard.',
    highlights: [
      'Atomic release switch with health checks and automatic rollback',
      'Live deploy logs and one-click release switching',
      'Environment variables encrypted at rest',
      'Manages domains, certificates and nightly backups',
    ],
    stack: ['Bash', 'GitHub Actions', 'Express', 'SQLite', 'React', 'PM2', 'Nginx'],
    figures: [
      { value: '5', label: 'releases kept for rollback' },
      { value: '4', label: 'workflow templates' },
    ],
    tier: 'case',
  },
  {
    id: 'script-backup-hub',
    title: 'Apps Script backup hub',
    sector: 'Developer tools',
    client: 'Manufacturer’s IT team',
    kind: 'Backup service',
    year: '2026',
    status: 'Launch-ready',
    summary:
      'Pulls script code and sheet data on a schedule and keeps versioned copies, with a dashboard and failure alerts.',
    highlights: [
      'Per-project schedules and run-now triggers',
      'Code to git, sensitive sheet data to cloud storage',
      'Failure notifications',
    ],
    stack: ['FastAPI', 'MongoDB', 'APScheduler', 'Docker'],
    figures: [],
    tier: 'case',
  },

  /* ───────────── Consumer and learning ───────────── */
  {
    id: 'astrology-platform',
    title: 'Astrology content and reports platform',
    sector: 'Consumer and learning',
    client: 'Astrology publisher',
    kind: 'Content and commerce site',
    year: '2026',
    status: 'Live',
    summary:
      'A Hindi and English site with daily almanac pages, birth charts, matching and paid reports delivered to the buyer’s phone.',
    highlights: [
      'Paid PDF reports generated and delivered over WhatsApp',
      'Wallet with gateway top-up, verification and reconciliation',
      'Admin CMS for articles, festivals, products and bookings',
      'Four database schemas with numbered migrations',
    ],
    stack: ['Next.js', 'React', 'Prisma', 'MariaDB', 'Tailwind CSS', 'AWS S3'],
    figures: [
      { value: '45', label: 'public sections' },
      { value: '200', label: 'data models' },
    ],
    tier: 'case',
  },
  {
    id: 'learning-platform',
    title: 'AI learning and interview prep',
    sector: 'Consumer and learning',
    client: 'Learners',
    kind: 'Learning platform',
    year: '2026',
    status: 'In build',
    summary: 'Lessons, quizzes, coding practice and mock interviews that adapt to what you keep getting wrong.',
    highlights: [
      'AI-generated lessons and interviews from two model providers',
      'Weak-topic and mistake analysis with daily review',
      'In-browser coding practice',
    ],
    stack: ['FastAPI', 'MongoDB', 'React', 'Monaco Editor', 'OpenAI', 'Gemini'],
    figures: [{ value: '23', label: 'pages' }],
    tier: 'case',
  },

  /* ───────────── Lab: prototypes and experiments ───────────── */
  {
    id: 'voice-emr',
    title: 'Voice to medical record',
    sector: 'Healthcare',
    client: 'Prototype',
    kind: 'AI prototype',
    year: '2026',
    status: 'Prototype',
    summary:
      'Streams a doctor-patient conversation to medical transcription, then structures it into clinical data with schema validation.',
    highlights: ['Streaming audio over WebSocket', 'Function-calling extraction, validation and normalisation'],
    stack: ['FastAPI', 'AWS Transcribe Medical', 'OpenAI', 'React'],
    figures: [],
    tier: 'lab',
  },
  {
    id: 'training-agents',
    title: 'Training-program agents',
    sector: 'AI and automation',
    client: 'Experiment',
    kind: 'Autonomous agents',
    year: '2026',
    status: 'Experiment',
    summary:
      'Agents that write a training programme end to end: generate, audit with a second model, pass a deterministic gate, rewrite.',
    highlights: ['Builder and auditor models with a capped rewrite loop', '100 deliverables across two programmes'],
    stack: ['Python', 'Claude API', 'python-pptx'],
    figures: [],
    tier: 'lab',
  },
  {
    id: 'project-tracker',
    title: 'Project tracker with AI tasks',
    sector: 'Developer tools',
    client: 'Own team',
    kind: 'Internal tool',
    year: '2026',
    status: 'In build',
    summary: 'A priority board where tasks are drafted from requirements and move when the code does.',
    highlights: ['Tasks generated from requirements', 'Board moves driven by repository activity'],
    stack: ['NestJS', 'MongoDB', 'React', 'Claude API'],
    figures: [],
    tier: 'lab',
  },
  {
    id: 'video-call-booking',
    title: 'Paid video-call booking',
    sector: 'Marketing and creators',
    client: 'Prototype',
    kind: 'Booking platform',
    year: '2025',
    status: 'Prototype',
    summary: 'Fans book paid one-to-one video calls with creators, who open slots after onboarding and KYC.',
    highlights: ['Slot booking with payments and refunds', 'Test bench comparing four video SDKs side by side'],
    stack: ['React', 'NestJS', 'MongoDB', 'Redis', 'Socket.IO', 'Agora'],
    figures: [],
    tier: 'lab',
  },
  {
    id: 'realtime-messaging',
    title: 'Realtime chat and quiz prototypes',
    sector: 'Consumer and learning',
    client: 'Prototypes',
    kind: 'Realtime apps',
    year: '2026',
    status: 'Prototype',
    summary:
      'A community group chat, a threaded messaging module and a live quiz, each built to try a realtime pattern.',
    highlights: ['Redis pub/sub fan-out to WebSockets', 'Cursor pagination, rate limiting and media uploads'],
    stack: ['NestJS', 'FastAPI', 'Redis', 'Socket.IO', 'React'],
    figures: [],
    tier: 'lab',
  },
  {
    id: 'scraping-lab',
    title: 'Social data scrapers',
    sector: 'AI and automation',
    client: 'Experiments',
    kind: 'Scripts and actors',
    year: '2025–26',
    status: 'Experiment',
    summary:
      'Profile and post scrapers built three ways to compare cost and reliability, plus a sign-up flow automated as a resumable state machine.',
    highlights: ['Three run modes compared', 'Fail-fast test suite versus crash-resumable job'],
    stack: ['Node.js', 'Crawlee', 'Playwright', 'Puppeteer'],
    figures: [],
    tier: 'lab',
  },
  {
    id: 'campaign-landing',
    title: 'Trade-show landing page',
    sector: 'Manufacturing',
    client: 'Contract manufacturer',
    kind: 'Landing page',
    year: '2026',
    status: 'Live',
    summary: 'A mobile-first lead page for a trade-show campaign, with chat call-to-actions and locale by region.',
    highlights: ['Exit-intent capture', 'Three language variants chosen by location'],
    stack: ['TanStack Start', 'React', 'Tailwind CSS', 'Supabase'],
    figures: [],
    tier: 'lab',
  },
  {
    id: 'product-image-extension',
    title: 'Storefront and image-grab extension',
    sector: 'Commerce',
    client: 'Prototype',
    kind: 'Storefront and browser extension',
    year: '2026',
    status: 'Prototype',
    summary: 'A baby-store storefront, and a browser extension that collects product images for the catalogue.',
    highlights: ['Content, background and popup scripts', 'Storefront banners, offers and trending products'],
    stack: ['React', 'Vite', 'Chrome extension'],
    figures: [],
    tier: 'lab',
  },
  {
    id: 'sentiment-analyzer',
    title: 'Comment sentiment analyzer',
    sector: 'AI and automation',
    client: 'Student project',
    kind: 'Web app',
    year: '2024',
    status: 'Experiment',
    summary:
      'Paste a video link; it fetches the comments, translates Hinglish to English and charts the reaction.',
    highlights: ['Translation step before analysis', 'Charts of comment volume and a word cloud'],
    stack: ['Python', 'Flask', 'pandas', 'Azure Text Analytics'],
    figures: [],
    tier: 'lab',
  },
  {
    id: 'employee-form',
    title: 'Employee information form',
    sector: 'Operations and HR',
    client: 'Early project',
    kind: 'Form and admin',
    year: '2025',
    status: 'Prototype',
    summary: 'An employee details form with file uploads and an admin side.',
    highlights: ['File uploads', 'Password reset by email'],
    stack: ['Express', 'MongoDB', 'React'],
    figures: [],
    tier: 'lab',
  },
]

export const featured = projects.filter((p) => p.featured)
export const caseStudies = projects.filter((p) => p.tier === 'case')
export const lab = projects.filter((p) => p.tier === 'lab')
