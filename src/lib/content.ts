// All site copy lives here. Edit this file to update the website.

export const profile = {
  name: "Ogy Cangoz",
  firstName: "Ogy",
  lastName: "Cangoz",
  // Positioning (the level Ogy is targeting). Actual past titles live in `journey`.
  role: "Staff Data & Analytics Engineer",
  // Most recent employer and title. Left on Dec 4, 2026.
  previousCompany: "Warner Bros. Discovery",
  previousTitle: "Senior Analytics Engineer",
  status: "Open to Staff-level roles",
  location: "New York City Metro",
  email: "ocangoz2@gmail.com",
  linkedin: "https://www.linkedin.com/in/ocangoz",
  headline: "Staff Data & Analytics Engineer",
  tagline: "AI-driven data products & ad tech systems.",
  intro:
    "Seven-plus years building AI-driven analytics products, scalable data platforms, experimentation frameworks and decision intelligence for high-volume ad tech, owning the work end to end from architecture to business outcome.",
};

// The chat assistant shown on every page (see src/lib/twin.ts for its instructions).
export const assistant = {
  name: "Nellie",
  avatar: "/nellie.jpg",
  description: "Ogy's golden retriever",
  suggestions: [
    "What did Ogy do at Warner Bros. Discovery?",
    "Tell me about Olli Answers",
    "How did Ogy cut ~$900K in Snowflake spend?",
    "What's Ogy's tech stack?",
  ],
};

// Headline impact numbers. CountUp animates the numeric part.
export const stats = [
  { value: "$900K", label: "Annual Snowflake spend cut" },
  { value: "55%", label: "Faster ETL on priority pipelines" },
  { value: "10K+", label: "AI assistant answers in year one" },
  { value: "399", label: "Dashboards migrated, zero loss" },
];

export const about = {
  lead: "I turn ambiguous, cross-team business problems into data platforms and products that move product strategy, operations and revenue.",
  body: [
    "My work sits where data engineering meets ad tech. I partner with Product, Sales, Marketing and Engineering to define metrics, build trusted datasets, set governance standards and put self-service analytics in people's hands, across enterprise-scale platforms serving brands like HBO Max, CNN and Bleacher Report.",
    "Lately that means shipping AI into the workflow: LLM-powered assistants, anomaly detection systems and automated reporting that cut the ticket queue and get answers to stakeholders faster. Underneath it all is the unglamorous part I care about most: experimentation, causal measurement, attribution and data quality that make the numbers trustworthy.",
  ],
  pillars: [
    {
      code: "01",
      title: "Scalable platforms",
      text: "Cloud pipelines and dimensional models tuned for cost and speed. Snowflake, Databricks and Airflow, built to grow with the business.",
    },
    {
      code: "02",
      title: "Trusted metrics",
      text: "Metric standardization, data quality, observability and governance, so every number in the room means the same thing.",
    },
    {
      code: "03",
      title: "AI in production",
      text: "LLM assistants, anomaly detection and automated insight, layered on clean data and shipped to real users.",
    },
  ],
};

export const stack = [
  {
    group: "Cloud & Warehouse",
    items: ["Snowflake", "Databricks", "Unity Catalog / Delta", "AWS", "GCP"],
  },
  {
    group: "Engineering",
    items: ["Python", "PySpark / Spark", "SQL", "Scala", "Airflow", "Docker", "Git", "Django"],
  },
  {
    group: "Analytics & BI",
    items: ["Looker / LookML", "Dimensional modeling", "Metric design", "Self-service BI", "Data governance"],
  },
  {
    group: "AI & LLM",
    items: ["LLM assistants", "Anomaly detection", "Automated insight", "GitHub Copilot", "Cursor"],
  },
  {
    group: "Ad Tech",
    items: ["FreeWheel", "Google Ad Manager", "Operative One", "Salesforce", "Programmatic SSP / DSP"],
  },
  {
    group: "Science & Methods",
    items: ["A/B testing", "Causal measurement", "Attribution", "Forecasting (Prophet)", "Statistical modeling"],
  },
];

export const marquee = [
  "Snowflake", "Databricks", "PySpark", "Airflow", "LookML", "FreeWheel", "Google Ad Manager",
  "LLMs", "Anomaly Detection", "A/B Testing", "Attribution", "Python", "AWS", "GCP",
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
      "Reporting, predictive modeling and self-service analytics for Ad Sales. Turning raw ad-platform data into usable insight, and improving platform-health dashboards and A/B readouts through standardized metrics, data quality and observability.",
    highlights: [
      "Cut annual Snowflake spend by ~$900K through warehouse optimization, schema rationalization and data lifecycle governance.",
      "Sped up two high-priority ETL pipelines by ~55% (90 → 40 min) with redesigned transformations and Airflow/Databricks parallelization.",
      "Built and launched a 0→1 LLM-powered analytics assistant for Ad Sales: 10,056 answers for 286 users in 12 months, presented to 150+ stakeholders at WBD Data Days.",
      "Built a daily PySpark anomaly pipeline in Databricks monitoring 125 KPI–dimension combinations across HBO Max ad delivery.",
      "Automated recurring ad hoc reporting into governed Looker explores with Product, Ad Ops, HBO Max, CNN and Bleacher Report teams.",
    ],
    tags: ["Snowflake", "Databricks", "Airflow", "Looker", "LLMs", "FreeWheel"],
  },
  {
    company: "3Q Digital",
    title: "Senior Analyst, Decision Sciences",
    start: "Oct 2018",
    end: "Jan 2020",
    duration: "1 yr 4 mos",
    location: "New York, NY",
    summary:
      "Built data science models and delivered insights to enterprise clients on 3Q Digital's Decision Sciences team, a specialized analytics group.",
    highlights: [
      "Built Python statistical models for forecasting, budgeting and incrementality analysis that shaped client decisions.",
      "Used Prophet forecasting to optimize cross-channel media allocation and improve quarterly spend efficiency.",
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
    slug: "olli-answers",
    title: "Olli Answers",
    category: "AI & LLM",
    summary:
      "A 0→1 LLM-powered knowledge and analytics assistant that gives ad sales teams instant, governed answers instead of a ticket queue.",
    metrics: [
      { value: "10,056", label: "Answers in 12 months" },
      { value: "286", label: "Active users" },
      { value: "~838", label: "Interactions / month" },
      { value: "150+", label: "Stakeholders at WBD Data Days" },
    ],
    overview:
      "Advertising teams were losing time to repetitive Slack requests, Jira tickets and documentation hunts. Olli Answers is an internal AI assistant that consolidates ad product knowledge, analytics resources and strategic guidance into one conversational interface, augmenting Slack-based support for sales, strategy and operations.",
    built: [
      "Consolidated knowledge across the ad suite (Max, discovery+, streaming, interactive, pause ads and more) with direct links to go-to-market resources and official product specs.",
      "Defined supported use cases (product guidance, strategy comparisons, Looker wayfinding) with clear escalation paths for pricing, campaign performance and sponsorship questions.",
      "Translated complex product and targeting information into clear, multilingual guidance for non-technical global teams.",
    ],
    impact: [
      "10,056 responses across 286 active users in the first 12 months.",
      "Reduced repetitive Slack requests, Jira tickets and manual documentation searches.",
      "Presented outcomes to 150+ stakeholders at WBD Data Days.",
    ],
    stack: ["LLMs", "Slack", "Knowledge retrieval", "Governance guardrails"],
  },
  {
    slug: "ad-anomaly-detection",
    title: "Ad Delivery Anomaly Radar",
    category: "Data Science · Monitoring",
    summary:
      "A daily PySpark pipeline that scores ad-delivery anomalies across 125 KPI–dimension combinations and alerts leadership before revenue is hit.",
    metrics: [
      { value: "125", label: "KPI × dimension combos" },
      { value: "25", label: "Dimension groupings" },
      { value: "4", label: "Global regions covered" },
      { value: "Daily", label: "Automated cadence" },
    ],
    overview:
      "Ad-serving data is skewed and noisy, and simple thresholds miss real problems while flagging false ones. I built an end-to-end detection system on Databricks that monitors capacity, revenue, monetized ad views, eCPM and sell-through for HBO Max inventory, then surfaces the results in Looker and in an automated summary for ad product leadership.",
    built: [
      "Dual scoring with standard Z-scores and MAD-based Modified Z-scores (Iglewicz & Hoaglin thresholds) to stay robust on skewed data.",
      "25 multi-dimensional groupings across territory, device, ad unit, utilization type and day of week for granular root-cause analysis.",
      "Ratio KPIs (eCPM, sell-through) recomputed from base components to remove aggregation bias.",
      "Idempotent daily inserts into Unity Catalog Delta tables with schema evolution and full audit metadata per row.",
      "Curated outputs mirrored to Snowflake for Looker, with reconciliation checks against raw source aggregates.",
    ],
    impact: [
      "Ad Health summary giving ad product leadership visibility into delivery anomalies across US, EMEA, LATAM and APAC.",
      "Capacity-per-hour and baseline frameworks that separate operational capacity issues from revenue-impacting incidents.",
      "Safe re-runs and traceable results, so alerts can be trusted and audited.",
    ],
    stack: ["Databricks", "PySpark", "Unity Catalog", "Snowflake", "Looker", "Airflow"],
  },
  {
    slug: "bid-funnel",
    title: "Programmatic Bid Funnel",
    category: "Ad Tech · Analytics Engineering",
    summary:
      "One source of truth for programmatic demand, from received bids to ad views, across every DSP, deal and piece of HBO Max inventory.",
    metrics: [
      { value: "8", label: "Core KPIs defined" },
      { value: "4", label: "Funnel stages tracked" },
      { value: "Hourly", label: "Self-serve refresh" },
      { value: "1", label: "Unified source of truth" },
    ],
    overview:
      "Programmatic performance lived in fragmented queries and one-off explores. I built a unified LookML dashboard that follows demand through Received → Valid → Selected → Ad Views, so ad ops, programmatic, sales and yield teams can see where demand converts and where revenue leaks.",
    built: [
      "Eight core KPIs including Valid Bid Rate, Win/Selection Rate, Clearing vs. Bid CPM and deal pacing, with automated alerts for under- and over-pacing deals.",
      "DSP-level performance grids and failure/filter-reason leaderboards to isolate demand leakage across ad-serving paths.",
      "Self-service filtering by DSP, region, country, site, deal type and priority so every team works from consistent metric logic.",
      "An executive summary translating funnel and revenue signals into leadership-ready insight.",
    ],
    impact: [
      "Replaced fragmented queries with an hourly-refreshed, self-serve reporting layer.",
      "Eliminated recurring ad hoc requests via multi-dimensional yield analysis by region, device, country, site, genre and series.",
      "Gave demand partners clear accountability through win-rate and clearing-price benchmarks.",
    ],
    stack: ["Looker / LookML", "Snowflake", "FreeWheel", "Programmatic SSP / DSP"],
  },
  {
    slug: "snowflake-optimization",
    title: "Warehouse Cost & Speed",
    category: "Data Platform",
    summary:
      "Re-engineering warehouse usage and core pipelines to cut ~$900K in annual Snowflake spend and more than halve ETL runtimes.",
    metrics: [
      { value: "~$900K", label: "Annual spend reduced" },
      { value: "55%", label: "Faster ETL" },
      { value: "90→40", label: "Minutes per run" },
      { value: "2", label: "Priority pipelines rebuilt" },
    ],
    overview:
      "As analytics workloads grew, so did the bill and the wait times. I attacked both: rationalizing schemas and warehouse configuration for cost, and redesigning transformations and orchestration on the pipelines the business depends on most.",
    built: [
      "Warehouse optimization, schema rationalization and data lifecycle governance across analytics workloads.",
      "Redesigned transformations using UDFs, CTEs and better join strategies.",
      "Parallelized orchestration across Airflow and Databricks.",
      "Readiness and health checks on key Looker explores covering cost, reliability and PDT configuration.",
    ],
    impact: [
      "~$900K reduction in annual Snowflake spend.",
      "ETL on two high-priority pipelines dropped from ~90 to ~40 minutes.",
      "A leaner, more scalable platform for every downstream dashboard.",
    ],
    stack: ["Snowflake", "SQL", "Airflow", "Databricks", "Looker"],
  },
  {
    slug: "looker-migration",
    title: "Looker Platform Migration",
    category: "BI Engineering",
    summary:
      "An automated, auditable migration of an entire legacy Turner Looker estate into the Warner Bros. Discovery BI platform.",
    metrics: [
      { value: "399", label: "Dashboards migrated" },
      { value: "759", label: "Looks migrated" },
      { value: "1,232", label: "Versioned JSON artifacts" },
      { value: "60+", label: "Business-unit folders" },
    ],
    overview:
      "Post-merger, years of business-critical Looker content had to move from the legacy Turner instance to WBD without breaking anything. Instead of a manual lift, I built an automated, repeatable pipeline with full traceability and rollback readiness.",
    built: [
      "An automated gzr-based export, clean and import pipeline across 60+ business-unit folders.",
      "Python and Ruby tooling for recursive folder traversal, artifact classification and filename-based routing.",
      "A versioned archive of 1,232 JSON artifacts for validation, traceability and rollback.",
    ],
    impact: [
      "399 dashboards and 759 Looks migrated with complete data integrity.",
      "Manual migration effort and operational errors eliminated.",
      "Every batch auditable and reversible.",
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
      "Ad campaigns often commit to custom delivery curves (say 20% by one date, 50% by the next) rather than flat daily pacing. Reporting needed to judge whether a campaign was on, ahead of or behind its actual committed shape.",
    built: [
      "Parsed custom pacing commitments from the order management system into a calendar-filled daily pacing curve.",
      "Mapped each day's curve onto contracted totals to produce expected impressions, quantity, gross and net cost, plus running totals.",
      "Exposed the results to Looker so Ad Ops, Finance and sales teams can see delivery against the committed curve.",
    ],
    impact: [
      "Accurate on-, ahead- or behind-pace reporting for custom-paced campaigns.",
      "A clean, reusable layer that downstream dashboards join straight onto actuals.",
    ],
    stack: ["Snowflake", "SQL", "Operative One", "Looker"],
  },
];
