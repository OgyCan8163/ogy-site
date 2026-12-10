// All site copy lives here. Edit this file to update the website.

export const profile = {
  name: "Ogy Cangoz",
  firstName: "Ogy",
  lastName: "Cangoz",
  role: "Senior Analytics Engineer",
  // Most recent employer and title. Left on Dec 4, 2026.
  previousCompany: "Warner Bros. Discovery",
  previousTitle: "Senior Analytics Engineer",
  status: "Open to new roles",
  location: "New York City Metro",
  email: "ocangoz2@gmail.com",
  linkedin: "https://www.linkedin.com/in/ocangoz",
  headline: "Analytics Engineer · Data & AI Products",
  tagline: "End-to-end data & AI products for ad tech.",
  // Home page greeting, written in Ogy's voice.
  intro:
    "I build data and AI products, the kind people actually use. For almost seven years I owned the ad revenue data behind HBO Max, CNN and more at Warner Bros. Discovery. Now I'm building things on the side, and looking for what's next.",
};

// The chat assistant shown on every page (see src/lib/twin.ts for its instructions).
export const assistant = {
  name: "Nellie",
  avatar: "/nellie.jpg",
  description: "Ogy's golden retriever",
  suggestions: [
    "What did Ogy do at Warner Bros. Discovery?",
    "What was Ogy's role on Olli Answers?",
    "How does Ogy build with AI tools?",
    "Tell me about the anomaly detection product",
  ],
};

// Headline impact numbers. CountUp animates the numeric part.
export const stats = [
  { value: "4", label: "Teams adopted my anomaly product" },
  { value: "3", label: "Major ad issues it caught in 2 months" },
  { value: "10K+", label: "AI assistant answers, 286 users" },
  { value: "~1", label: "Month to move core pipelines to Databricks" },
];

export const about = {
  lead: "I build data and AI products end to end, and I use AI tools to build them faster.",
  body: [
    "For almost seven years I owned the reporting stack behind Warner Bros. Discovery's digital video ad revenue: Snowflake and Databricks pipelines, the Looker semantic layer, and the dashboards Ad Sales, Finance, Yield and leadership used every day across HBO Max, CNN, TNT, Bleacher Report and more.",
    "In my last two years the work became products: an anomaly detection system that four teams adopted and that caught issues other monitoring missed, an automated daily Ad Health newsletter, and the Ad Sales side of the organization's first RAG assistant. I work AI-first, with Claude Code, Cursor and Databricks Assistant, and I keep the guardrails (freshness gates, parity checks, smoke tests) that make what I ship trustworthy.",
  ],
  pillars: [
    {
      code: "01",
      title: "End-to-end products",
      text: "From statistical model and pipeline to dashboard, automated delivery and adoption. Built for the people who use them every day.",
    },
    {
      code: "02",
      title: "Pipelines that fail loudly",
      text: "Snowflake, Databricks and Airflow with freshness gates, idempotent loads, parity checks and smoke tests, so bad data never reaches a dashboard quietly.",
    },
    {
      code: "03",
      title: "AI-first building",
      text: "Claude Code to plan and prototype, Cursor for production code, Databricks Assistant for model code, and RAG with MCP for assistants grounded in real docs.",
    },
  ],
};

export const stack = [
  {
    group: "Cloud & Warehouse",
    items: ["Snowflake", "Databricks", "Unity Catalog / Delta", "AWS"],
  },
  {
    group: "Engineering",
    items: ["Python", "PySpark / Spark", "SQL", "Airflow", "Docker", "GitHub Actions", "Ruby"],
  },
  {
    group: "Analytics & BI",
    items: ["Looker / LookML", "Looker API / SDK", "Semantic layer", "Metric design", "Self-service BI"],
  },
  {
    group: "AI & LLM",
    items: ["Claude Code", "Claude", "Cursor", "Databricks Assistant", "GitHub Copilot", "RAG + MCP", "LLM evaluation"],
  },
  {
    group: "Ad Tech",
    items: ["FreeWheel", "Google Ad Manager", "Operative One", "Salesforce", "STAQ", "IAS / Nielsen", "Programmatic SSP / DSP"],
  },
  {
    group: "Statistics & Quality",
    items: ["Anomaly detection", "Modified Z-scores", "Forecasting (Prophet)", "Incrementality", "Data observability"],
  },
];

export type Role = {
  company: string;
  title: string;
  start: string;
  end: string;
  duration: string;
  location?: string;
  summary: string;
  highlights?: string[];
  tags: string[];
  current?: boolean;
};

export const journey: Role[] = [
  {
    company: "Warner Bros. Discovery",
    title: "Senior Analytics Engineer",
    start: "Mar 2020",
    end: "Dec 2026",
    duration: "6 yrs 10 mos",
    location: "New York, NY",
    summary:
      "Owned the reporting stack behind digital video ad revenue and inventory for Digital Global Ad Sales (domestic, EMEA and LATAM): Snowflake and Databricks pipelines, the Looker semantic layer, and the dashboards the business used every day. Joined in 2020 when the business was part of Turner (WarnerMedia).",
    highlights: [
      "Built an end-to-end anomaly detection product for HBO Max ad delivery (Databricks model → Looker dashboards → automated daily newsletter). Adopted by Ad Tech, Ad Sales, Engineering and Yield, it caught three major device- and region-level issues in its first two months, including slow declines that Monte Carlo readiness checks missed.",
      "Prototyped the Ad Health newsletter with Claude, built it in Cursor and shipped it with GitHub Actions: a daily report with a revenue-at-risk KPI and links into a 90-day drilldown.",
      "Led the Ad Sales side of Olli Answers, the organization's first RAG assistant: started the partnership, interviewed global stakeholders, wrote all 20+ prompts and standardized 30+ product documents. 10,000+ responses across 286 active users.",
      "Migrated the GAM, Salesforce, Operative One and IAS pipelines from Snowflake to Databricks across two repositories in about a month with AI-assisted review, matching legacy impressions within 0.0001% per day, and wrote the migration playbook.",
      "Owned the 16-step pipeline reconciling Google Ad Manager delivery, programmatic revenue and Operative One bookings into the daily source of truth for ad revenue.",
      "Smaller wins: an information-schema query that found unused tables for admins to drop (~$900K a year saved), and concurrent jobs that cut two pipelines from ~90 to ~40 minutes.",
    ],
    tags: ["Snowflake", "Databricks", "Airflow", "Looker", "Claude Code", "Cursor", "FreeWheel"],
  },
  {
    company: "3Q Digital",
    title: "Senior Analyst, Decision Sciences",
    start: "Oct 2018",
    end: "Jan 2020",
    duration: "1 yr 4 mos",
    location: "New York, NY",
    summary:
      "Marketing measurement for enterprise advertisers on 3Q Digital's Decision Sciences team: forecasting, budgeting and incrementality.",
    highlights: [
      "Built forecasting and budgeting models for enterprise advertisers.",
      "Used Prophet-based forecasts to guide cross-channel budget allocation.",
      "Ran incrementality analyses to measure the true lift of paid media.",
    ],
    tags: ["Python", "Prophet", "Incrementality", "AdTech"],
  },
  {
    company: "EAT Club",
    title: "Planning Analyst",
    start: "Feb 2018",
    end: "Aug 2018",
    duration: "7 mos",
    location: "New York, NY",
    summary: "Supported planning and operations with data at a fast-moving food-tech business.",
    tags: ["Planning", "Analytics"],
  },
  {
    company: "MAXIMUS",
    title: "Appeals Specialist",
    start: "Feb 2017",
    end: "Jul 2017",
    duration: "6 mos",
    summary: "Detail-heavy case review in a regulated environment, the kind of rigor that carries into data quality work today.",
    tags: ["Operations"],
  },
];

// Early roles. Shown as a compact "origin story" strip. Delete to hide.
export const origins = [
  { company: "Scott Fuel Travel Plaza", title: "Retail Associate", years: "2012–2015" },
  { company: "Scranton/Wilkes-Barre RailRiders", title: "Parking Coordinator", years: "2011" },
  { company: "State Street Grill", title: "Dishwasher", years: "2010" },
];

export const education = {
  school: "Penn State University",
  degree: "B.S. Economics",
  years: "Class of 2016",
};

export const certifications = [
  { name: "Databricks Lakehouse Fundamentals", issuer: "Databricks" },
  { name: "Get Started With Data Engineering on Databricks", issuer: "Databricks" },
  { name: "Looker First Look", issuer: "Google Cloud" },
  { name: "Financial Analysis: Business Performance Analysis", issuer: "Professional certificate" },
  { name: "Toastmasters International", issuer: "Active member · Public speaking" },
];

export const languages = ["English", "Turkish"];

// ---------- Side projects ----------
// Things Ogy builds outside of work. Shown on the home page ("What I'm building") and at /projects,
// and Nellie knows about them. To add one, add an entry here (see docs/adding-a-project.md).
//   status: "live" (people can use it), "building" (in progress) or "idea" (planned)
//   url:    a page on this site ("/nellie") or the app's own address ("https://name.oguzcangoz.com")
export type SideProject = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  status: "live" | "building" | "idea";
  url?: string;
  repo?: string;
  tags: string[];
};

export const sideProjects: SideProject[] = [
  {
    slug: "nellie",
    name: "Nellie",
    tagline: "An AI version of my dog that answers questions about my work.",
    description:
      "A chatbot on this site, grounded in my career history, with a public live dashboard of what people ask her.",
    status: "live",
    url: "/nellie",
    repo: "https://github.com/OgyCan8163/ogy-site",
    tags: ["Next.js", "LLMs", "Postgres"],
  },
  {
    slug: "anomaly-detector",
    name: "Ad anomaly detector",
    tagline: "Catching slow declines that single-day alerts miss.",
    description:
      "A public rebuild of my anomaly detection approach on synthetic ad-delivery data: robust Z-scores, streaks, a small dashboard and a daily summary.",
    status: "idea",
    tags: ["Python", "Statistics"],
  },
  {
    slug: "docs-assistant",
    name: "Docs assistant",
    tagline: "A small assistant that answers from live docs through MCP.",
    description:
      "Retrieval from a docs folder through an MCP connector, with written guardrails and a cross-model comparison.",
    status: "idea",
    tags: ["RAG", "MCP"],
  },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  metrics: { value: string; label: string }[];
  overview: string;
  built: string[];
  impact: string[];
  stack: string[];
};

// Case studies. Each gets its own page at /work/<slug>.
export const projects: Project[] = [
  {
    slug: "ad-anomaly-detection",
    title: "Ad Health: Anomaly Detection",
    category: "AI Product · Monitoring",
    summary:
      "An end-to-end early-warning product for HBO Max ad delivery: a Databricks model, Looker dashboards and an automated daily newsletter that four teams adopted.",
    metrics: [
      { value: "4", label: "Teams adopted it" },
      { value: "3", label: "Major issues caught in 2 months" },
      { value: "~125", label: "KPI × dimension slices scored daily" },
      { value: "3", label: "Regions: US, EMEA, LATAM" },
    ],
    overview:
      "Capacity, revenue and delivery shocks in HBO Max ad inventory were caught by hand, and sometimes late: a sharp drop on a major connected-TV platform once went unnoticed for days. I built a product that turns \"someone happened to notice\" into a daily, automated early warning, from statistical model to dashboard to inbox.",
    built: [
      "Detect: a Databricks model scoring capacity, revenue, eCPM, sell-through and monetized ad views across every one-, two- and three-way combination of territory, device, ad unit and more, with standard and median-based (modified) Z-scores that hold up on skewed ad data.",
      "Streak detection: alerts fire when a measure stays out of bounds for two or more days, which catches slow declines a single-day check misses.",
      "Guardrails: a freshness gate stops the run on missing data, ratio metrics are recomputed from base components, and writes are idempotent with full score history.",
      "Visualize: Looker dashboards with a big-picture view, a daily drill, color-coded scores, active streaks and a 90-day drilldown linked from every value.",
      "Notify: the daily Ad Health newsletter, prototyped with Claude, built in Cursor and shipped with GitHub Actions. It reads the dashboard's own tiles, so email and dashboard always agree, and includes a revenue-at-risk KPI.",
    ],
    impact: [
      "Adopted by Ad Tech, Ad Sales, Engineering and Yield, and quickly became part of their daily routines.",
      "Caught three major device- and region-level issues in its first two months, including slow declines that the engineering team's Monte Carlo readiness checks missed.",
      "Became part of incident response: EMEA and LATAM teams escalated its alerts into cross-team incidents on their own.",
    ],
    stack: ["Databricks", "PySpark", "Unity Catalog", "Snowflake", "Looker SDK", "Airflow", "GitHub Actions", "Claude", "Cursor"],
  },
  {
    slug: "olli-answers",
    title: "Olli Answers",
    category: "AI & LLM",
    summary:
      "The organization's first RAG assistant. I led its Ad Sales side, from stakeholder interviews and every prompt to the knowledge base, MCP retrieval and model evaluation.",
    metrics: [
      { value: "10K+", label: "Responses in 12 months" },
      { value: "286", label: "Active users" },
      { value: "20+", label: "Prompts written" },
      { value: "30+", label: "Product docs standardized" },
    ],
    overview:
      "Ad Sales knowledge was scattered across decks, Looker, Slack and individual experts, and teams asked the same questions again and again. The data platform team built the assistant platform; I started the partnership that brought it to Ad Sales and owned the Ad Sales domain end to end.",
    built: [
      "Interviewed global ad sales stakeholders to define what the assistant needed to answer, and helped build the Looker metadata it uses to point people to the right explores.",
      "Wrote all 20+ prompts, and used Cursor to standardize 30+ ad product documents into an LLM-ready knowledge base.",
      "Moved retrieval to a Confluence folder through an MCP connector, so product teams' latest docs reach the assistant without manual reloads.",
      "Ran a cross-model evaluation of its answers and used Claude to turn the results into model-comparison documents.",
      "Defined guardrails: no revenue figures, pricing, query generation or client performance; link to official sources and never invent data.",
    ],
    impact: [
      "10,000+ responses across 286 active users in 12 months, about 840 a month.",
      "Presented the early version (\"Daisy\") at WBD Data Days to 150+ employees.",
      "Fewer repeat questions to the analytics team and product helplines, with answers anchored to official sources.",
    ],
    stack: ["RAG", "MCP", "Confluence", "Prompt design", "LLM evaluation", "Claude", "Cursor"],
  },
  {
    slug: "databricks-migration",
    title: "Snowflake → Databricks Migration",
    category: "Data Platform",
    summary:
      "Moving the core ad revenue pipelines to Databricks across two repositories in about a month, with AI-assisted review and validation designed up front.",
    metrics: [
      { value: "~1", label: "Month to migrate" },
      { value: "0.0001%", label: "Daily impression parity" },
      { value: "2", label: "Repositories moved together" },
      { value: "13", label: "Checklist items in the playbook" },
    ],
    overview:
      "The Looker-facing tables and jobs for Google Ad Manager, Salesforce, Operative One, IAS and more had to move from legacy Snowflake schemas to Databricks without breaking the revenue reporting the business ran on.",
    built: [
      "Used AI to review every change, trace the impact of shared functions on downstream jobs, and find inconsistencies across the ETL and Looker repositories.",
      "Root-caused early rollbacks: the new source re-encoded values while downstream filters stayed case-sensitive, so outputs emptied without any task failing. Fixed by normalizing at ingest.",
      "Absorbed a ~7× grain increase in the new GAM source with an aggregation layer, so downstream SQL barely changed.",
      "Validated on metric sums over closed windows, not row counts, with a shadow smoke test requiring zero differences before cutover.",
      "Wrote the migration playbook: a 13-point checklist, five failure modes and their guards, a validation standard and rollback rules.",
    ],
    impact: [
      "GAM, Salesforce, Operative One, IAS and other jobs running on Databricks.",
      "GAM impressions within 0.0001% per day of the legacy pipeline.",
      "A reusable playbook that turns three rollbacks into lessons for the next migration.",
    ],
    stack: ["Databricks", "Snowflake", "Airflow", "Looker", "GitHub", "AI code review"],
  },
  {
    slug: "bid-funnel",
    title: "Programmatic Bid Funnel",
    category: "Ad Tech · Analytics Engineering",
    summary:
      "One end-to-end view of programmatic demand on HBO Max inventory, from received bids to ad views, across every DSP, deal and piece of inventory.",
    metrics: [
      { value: "8", label: "KPI tiles" },
      { value: "4", label: "Funnel stages tracked" },
      { value: "7", label: "Global filters" },
      { value: "Hourly", label: "Refresh" },
    ],
    overview:
      "Programmatic performance lived in ad hoc explores and one-off queries. I built a Looker dashboard that follows demand through Received → Valid → Selected → Ad Views, so programmatic, yield, sales, ad engineering and finance teams can see where demand converts and where revenue leaks.",
    built: [
      "An eight-tile KPI strip with trends, demand-partner performance, inventory and content views, and funnel leakage by failure and filter reason.",
      "DSP and buyer performance, including win rates and bid versus clearing price.",
      "Yield by region, device, site, country, modality, genre and series.",
      "A deal grid flagging under-pacing (below 80% of goal) and over-pacing (above 99%).",
    ],
    impact: [
      "Replaced ad hoc explores and one-off queries with one self-serve, hourly-refreshed view.",
      "Every team works from the same metric logic, with seven global filters and a 14-day default window.",
    ],
    stack: ["Looker / LookML", "Snowflake", "FreeWheel", "Programmatic SSP / DSP"],
  },
  {
    slug: "looker-migration",
    title: "Looker Platform Migration",
    category: "BI Engineering",
    summary:
      "An automated migration of the legacy Turner Looker content into the Warner Bros. Discovery instance: nearly 1,160 dashboards and Looks across 60+ folders.",
    metrics: [
      { value: "399", label: "Dashboards migrated" },
      { value: "759", label: "Looks migrated" },
      { value: "1,169", label: "Files exported" },
      { value: "60+", label: "Team and business-unit folders" },
    ],
    overview:
      "After the merger, years of business-critical Looker content had to move from the legacy Turner instance to WBD. Instead of a manual lift, I built an automated, repeatable export, clean and import pipeline.",
    built: [
      "Export and import scripts on the gzr CLI, with full-folder and standalone exports.",
      "A Python cleaner that strips alert definitions from dashboard files to prevent import failures and unwanted notifications.",
      "A recursive importer that routes files by type, and a runner that aborts if either export or import fails.",
    ],
    impact: [
      "399 dashboards and 759 Looks moved across 60+ folders.",
      "An archive of every exported file, by team and folder, as the record of what moved.",
    ],
    stack: ["Looker", "gzr CLI", "Python", "Ruby", "JSON"],
  },
  {
    slug: "custom-pacing",
    title: "Custom Campaign Pacing",
    category: "Ad Ops Analytics",
    summary:
      "Turning sellers' custom delivery commitments into daily expected-delivery curves, so reporting compares actuals to the real promise, not a straight line.",
    metrics: [
      { value: "Daily", label: "Pacing targets per line item" },
      { value: "4", label: "Units: imps, qty, gross, net" },
      { value: "2", label: "Layered Snowflake views" },
      { value: "All", label: "Custom-paced line items covered" },
    ],
    overview:
      "Ad campaigns often commit to custom delivery curves (say 20% by one date, 50% by the next, 100% by month-end) rather than flat daily pacing. Reporting needed to judge whether a campaign was on, ahead of or behind its actual committed shape.",
    built: [
      "Parsed each line item's pacing checkpoints from Operative One, added 0% and 100% bookends at flight start and end, and built a day-by-day calendar.",
      "Mapped each day's committed percentage onto contracted totals to produce expected impressions, quantity, gross and net cost, plus running totals.",
      "Built as views, so upstream changes flow through immediately, and documented with lineage, gotchas and a decision log.",
    ],
    impact: [
      "Ad Ops and Finance can see whether a custom-paced campaign is ahead of, on or behind plan.",
      "A clean layer that Looker joins straight onto GAM, FreeWheel and STAQ actuals.",
    ],
    stack: ["Snowflake", "SQL", "Operative One", "Looker"],
  },
];
