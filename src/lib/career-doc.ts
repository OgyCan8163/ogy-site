// Nellie's main source: a public-safe edit of Ogy's private Master Career Document (Dec 2026).
// Left out on purpose: resume/cover-letter coaching, unconfirmed ("VERIFY") items, internal system
// names, colleague names, and any WBD revenue, CPM or impression figures.
// Written in Ogy's voice: "I" means Ogy. Dates for 3Q Digital and earlier roles come from content.ts.
export const careerDoc = `
## Snapshot
- Location: Greater New York City area.
- Experience: nearly nine years in analytics and data, including almost seven at Warner Bros. Discovery (March 2020 to December 4, 2026), and before that the Decision Sciences team at 3Q Digital.
- Most recent title: Senior Analytics Engineer, Ad Analytics / Revenue Analytics, Warner Bros. Discovery, supporting Digital Global Ad Sales.
- Education: BS in Economics, The Pennsylvania State University, 2016.
- Positioning: I build data and AI products end to end, from statistical model and pipeline to semantic layer, dashboard, automated delivery and adoption, and I use AI tools to build them faster.
- Core domain: advertising technology and ad revenue data for streaming, digital video, news and sports: HBO Max / Max, CNN, TNT, TBS, Bleacher Report, Discovery networks, NBA and March Madness inventory.
- Core stack: SQL, Snowflake, Databricks (PySpark, Unity Catalog), Python, Airflow, Looker / LookML, AWS, Docker, GitHub and GitHub Actions.
- AI stack: Claude Code, Cursor, Databricks Assistant, GitHub Copilot; Anthropic Claude; RAG assistants with MCP-based retrieval from Confluence; prompt writing and cross-model evaluation.
- Current status: I left Warner Bros. Discovery on December 4, 2026 after accepting a voluntary separation (buyout) offer, and I'm actively interviewing.
- Looking for: analytics engineering roles; AI-enabled analytics and data product roles; analytics-focused data engineering; marketing or product analytics. Open to roles beyond ad tech and to mission-driven companies.

## Summary
I'm an analytics engineer who builds data products end to end and uses AI tools to build them faster. At Warner Bros. Discovery I owned the ad revenue and inventory reporting stack for digital video, from Snowflake and Databricks pipelines to the Looker semantic layer. I shipped an anomaly detection product, from statistical model to dashboards to an automated daily newsletter, that Ad Tech, Ad Sales, Engineering and Yield adopted within weeks, and I led the Ad Sales side of the organization's first RAG assistant. I work AI-first: Claude Code for planning and prototyping, Cursor for production code across two repositories, and Databricks Assistant for model code.

Career arc: my work moved steadily upstream, from writing SQL and answering business questions, to designing enterprise data models, to data engineering and cloud architecture, and finally to building AI-enabled data products and analytics platforms. In 2025 and 2026 the way I build changed as much as what I build: I moved to an AI-first workflow, and the busiest, most product-heavy year of my career followed.

## Signature achievements
- Anomaly detection product: built end to end (statistical model in Databricks, Looker dashboards, automated newsletter shipped with GitHub Actions). Adopted by Ad Tech, Ad Sales, Engineering and Yield; caught three major device- and region-level capacity issues in its first two months; flagged slow declines that the engineering team's Monte Carlo readiness checks missed.
- Ad Health newsletter: prototyped with Claude, built in Cursor, put into production with GitHub Actions; a daily health summary with a revenue-at-risk KPI and links into a 90-day drilldown.
- Olli Answers, the organization's first RAG assistant: I led the Ad Sales side. I started the partnership with the data platform team, interviewed global ad sales stakeholders, wrote all 20+ prompts, standardized 30+ ad product documents, moved retrieval to Confluence through MCP, and compared models. 10,000+ responses, 286 active users.
- Snowflake to Databricks migration: moved the GAM, Salesforce, Operative One, IAS and other Looker-facing jobs across two repositories in about a month with AI-assisted review; GAM impressions matched the legacy pipeline within 0.0001% per day; I wrote the migration playbook.
- AI-first engineering: Claude Code for planning, prototyping and analysis; Cursor across two production repositories; Databricks Assistant for model code and guardrail checks.
- Looker platform migration: 399 dashboards and 759 Looks (nearly 1,160 assets) across 60+ folders moved from the Turner Looker instance to Warner Bros. Discovery with an automated pipeline.
- Viewability integrity fix: found and removed a join fan-out that was inflating published viewability metrics, and added a pre-deployment smoke test.
- Sustained delivery: about 1,100 distinct pieces of work (1,745 non-merge commits) across two repositories over six and a half years.
- Smaller wins (real, but simple): a Snowflake information-schema query I wrote found unused tables and views; the admin team dropped them, saving about $900K a year. Running two high-priority pipelines' jobs concurrently instead of one after another cut daily processing from about 90 to about 40 minutes.

## Warner Bros. Discovery (March 2020 to December 4, 2026)
I joined in March 2020 when the business was part of Turner (WarnerMedia); it became Warner Bros. Discovery after the April 2022 WarnerMedia–Discovery merger. Team: Ad Analytics / Revenue Analytics within Data & Analytics, supporting Digital Global Ad Sales across domestic, EMEA and LATAM ad sales.

Brands and inventory: HBO Max / Max, CNN (including CNN International, CNN Business, CNN Español), TNT, TBS, Bleacher Report, Discovery networks (Food Network, HGTV, Travel Channel), discovery+, WBD Stream, NBA and March Madness.

Stakeholders: Ad Sales, Pricing and Inventory, Digital Ad Operations, Business Operations, Programmatic, Finance, Research, Client Success, Yield, Ad Strategy, Ad Engineering, and executive leadership.

Systems: Operative One (orders, booked and contracted revenue), FreeWheel (video ad server), Google Ad Manager (display and video ad server), STAQ (programmatic revenue), Salesforce (opportunities), IAS and Moat (viewability), Nielsen, YouTube Studio, Celtra, Xandr.

Scope: I owned the reporting stack behind the company's digital video ad revenue and inventory: direct-sold campaigns booked in Operative One, delivery in FreeWheel and Google Ad Manager, programmatic revenue from STAQ and the exchanges, and the Looker explores and dashboards the business used every day. The work lived in two repositories that moved together: an ETL repository (Airflow DAGs, Snowflake transformation SQL and a shared library of Snowflake classification functions) and a Looker repository (the semantic layer and, from 2025, Databricks jobs). A typical change touched both. Day to day I kept ingestion healthy, monitored the team's support channel to help Ad Sales users with pacing reports and Looker questions, and partnered with stakeholders on projects.

Ten recurring workstreams: Operative One order management and pacing (the longest-running); FreeWheel ad-server revenue and capacity; Google Ad Manager (the single most-touched pipeline, 231 commits); viewability (IAS, Moat, attention); programmatic and international (Xandr, Magnite/Rubicon, STAQ, OpenWeb, prebid, Open Bidding, EMEA/LATAM); YouTube; Salesforce; HBO Max product, targeting and frequency; CNN reporting; and new analytics products in 2026 (Ad Health newsletter, anomaly detection, Nielsen and bids dashboards).

By the numbers: commit history April 2020 to December 2026; 1,904 commits across both repositories (1,745 non-merge); about 1,100 distinct pieces of work; 832 ETL commits (735 touching Airflow DAGs); 913 Looker commits with about 1,900 LookML file touches; 84 Databricks job commits, almost all in 2026. Busiest year: 2026, with 492 non-merge commits.

## Project: HBO Max ad delivery anomaly detection and the daily Ad Health newsletter (2026)
Tools: Databricks (PySpark, Unity Catalog), Snowflake, Looker, Airflow, Looker SDK, GitHub Actions, AWS; built with Claude, Cursor and Databricks Assistant.
- Problem: capacity, revenue and delivery shocks in HBO Max FreeWheel inventory were caught by hand, and sometimes late. A sharp capacity drop on a major connected-TV platform had gone unnoticed for several days and cost real revenue. The goal was to turn "someone happened to notice" into a daily, automated early-warning system.
- What I built, end to end, in four stages: Detect (Databricks), Visualize (Looker), Notify (automated newsletter) and Track to resolution (planned).
- How I used AI: prototyped the newsletter with Claude before building it; wrote the anomaly model code and guardrail checks with Databricks Assistant; built the newsletter, jobs and dashboards in Cursor and shipped the newsletter with GitHub Actions. The engineering team set up the AWS trigger that starts the newsletter job.
- Detect: a freshness gate aborts the run if yesterday's source data is missing, so statistics are never built on partial data. It pulls about 91 days of FreeWheel data for HBO Max, adds content hours viewed by device, territory and date, and scores capacity, net revenue, eCPM, sell-through rate and monetized ad views (later also capacity per hour and hours viewed). Ratio metrics like eCPM are recomputed from base components rather than averaging averages.
- Slices: every single, pairwise and triple combination of the business dimensions. The original version used territory, ad unit, device, utilization type and day of week: 25 groupings × 5 measures, about 125 KPI-dimension combinations scored daily.
- Statistics: a standard Z-score and a robust modified Z-score (based on the median absolute deviation), which holds up better on skewed ad-serving data. |Z| above 2 is Severe, above 3 is Critical. Streak counters track consecutive days beyond ±2, and a streak of two or more days is the alert condition; that is what catches slow declines a single-day check misses.
- Persist and deploy: idempotent writes to a Unity Catalog Delta table with a full score history, mirrored to Snowflake for Looker; deployed as a Databricks bundle through GitHub Actions with per-environment catalogs and secrets.
- Visualize: a "big picture" dashboard (anomaly volume, severity mix, top offenders, observed versus expected) and a "Today" drill, with color-coded Z-scores, streak tiles, and a 90-day drilldown linked from every value.
- Notify: a daily Airflow job pulls the dashboard's own tiles through the Looker SDK and sends an HBO Max-branded HTML email plus an editable Word document, so email and dashboard always agree. One failing tile degrades gracefully, a dry-run mode tests the whole pipeline, and failures alert on Slack. Through 2026 it gained a Word attachment and a revenue-at-risk KPI, a redesign and wider recipient list, the "Ad Health" retitle, and links from every segment value into the 90-day dashboard.
- Track (planned): a lightweight tracker moving each Critical or Severe anomaly from Open to Acknowledged to Resolved.
- Ownership: built it end to end and owned the data pipeline; defined the trusted eCPM and dollar-impact (revenue-at-risk) method. Worked with a product lead and an analytics partner; FreeWheel Ad Ops handled remediation under a RACI.
- Outcomes: adopted by four teams (Ad Tech, Ad Sales, Engineering and Yield) and quickly became part of their daily routines, with very positive feedback. Caught three major device- and region-level ad tech issues that reduced capacity in its first two months, including a major CTV platform declining every day through September. Caught slow, multi-day declines that the engineering team's Monte Carlo readiness checks and the ad tech teams' own monitoring did not flag. Became part of incident response: EMEA and LATAM teams monitored it and escalated on their own, and an alert led to a cross-team incident to find the cause.
- Lessons: simple, well-chosen statistics (median-based scores plus multi-day streaks) beat more complex monitoring on skewed data; thresholds, the two-day streak rule and a minimum-capacity filter keep alerts meaningful at scale; fail loudly on bad inputs; prototype first so stakeholders agree on the format early.

## Project: Olli Answers (formerly "Daisy"), the organization's first RAG assistant
- My role, precisely: the data platform team built the assistant platform. I was the key stakeholder who made it happen for Ad Sales: I started the partnership, gathered requirements, wrote every prompt, built and maintained the knowledge base, ran the model comparison, and kept the ad product teams engaged. I led the Ad Sales domain; I did not build the platform.
- Problem: advertising spans dozens of products, several platforms (HBO Max, discovery+, CNN and others) and several analytics systems (Looker, FreeWheel, GAM, Operative One). Knowledge was scattered across decks, Looker, Slack and individual experts; teams asked the same questions repeatedly; product details changed often.
- What I did: reached out to the data platform team to bring the assistant to Ad Sales; interviewed global ad sales stakeholders; helped develop the Looker metadata it uses to point people to the right explores; wrote all 20+ prompts (drafted with help from Cursor); collected the ad product teams' latest documents and used Cursor to standardize 30+ of them into an LLM-ready knowledge base, converting decks, PDFs and spreadsheets into text-first guides and adding curated Q&A where sources had gaps.
- MCP retrieval: just before I left, we moved to a new iteration where spec documents live in a Confluence folder and the assistant retrieves them through a Confluence MCP connector, so product teams' latest documentation flows in without manual reloads.
- Model evaluation: tested Olli's answers across several LLMs and used Claude to analyze the results into model-comparison documents.
- Guardrails: Olli deliberately does not answer revenue and delivery questions, generate Looker queries, quote pricing or rate cards, or discuss client campaign performance; it points people to the right source instead. Design principle: link to sources, never invent URLs or data.
- Outcomes: 10,000+ responses across 286 active users in the 12 months to fall 2026, about 840 a month. Presented the early version ("Daisy") at WBD Data Days to 150+ employees, and most recently presented Olli Answers with the data platform team and an ad product stakeholder.

## Project: Snowflake to Databricks migration and the migration playbook (July 2026)
- In about a month, with follow-up fixes into September, I migrated the Looker-facing tables and jobs for GAM, Salesforce, Operative One, IAS and other workflows from legacy Snowflake schemas to Databricks, across both repositories, without breaking the revenue reporting the business ran on.
- AI on the migration: used AI to review every change, trace the impact of shared functions on downstream jobs, and find code inconsistencies across the two repositories.
- Operative One: inventoried every reference to legacy objects (the first pass alone touched 47 SQL files across 18 workflow folders) and repointed about 35 view definitions. Early passes rolled back three times; I found the root cause: the new layer re-encoded source values (for example lowercase to uppercase) while downstream filters stayed case-sensitive, so outputs emptied without any task failing. Fixed by normalizing at the earliest ingest point, using partial reverts before full reverts. The final pass landed and held in late July 2026.
- Google Ad Manager: replaced several legacy views with a single new impressions table plus an aggregation layer that restored the legacy grain, so downstream SQL barely changed. Validated on metric sums, not row counts: the new source had about 7× the rows because of finer grain, which was correct. Accepted parity: impressions within 0.0001% per day, revenue about 0.0002%. Found the source of row inflation with progressive GROUP BY isolation, and required zero differences in a shadow smoke test before cutover.
- The playbook I wrote: a 13-item pre-flight checklist, five failure modes and their guards (value re-encoding, column renames, grain change, type-system change, lookup-elimination overreach), a validation standard built on metric sums over closed windows, and rollback rules.
- Lesson: a large row-count difference is not evidence of a defect, and matching row counts are not evidence of correctness. The GAM migration went cleanly because the lessons from the Operative rollbacks were applied.

## Project: Google Ad Manager revenue pipeline (2020–2026, named owner)
A 16-step Snowflake SQL pipeline that turns raw Google Ad Manager logs into the single source of truth for ad revenue, programmatic share and video performance. It reconciles GAM delivery, STAQ programmatic revenue and Operative One bookings so Finance, Yield and Sales never stitch them together in Excel. Nine SQL sensors gate freshness; a rolling backfill reloads the last three days (eight on the weekend run); tables are built with clone, delete and insert and promoted with an atomic swap. Design choices include allocating impressions in proportion to STAQ's deal mix where sources disagree, to avoid double-counting. Also added the EMEA/LATAM pipeline (2024) and folded international data into the domestic aggregate.

## Project: Viewability (2020–2026)
Built the Moat and IAS viewability ETL and Looker explore in 2020. Later built a unified IAS pipeline merging GAM display and FreeWheel video viewability into one Snowflake table with atomic clone-and-swap loads, a four-day rolling reload to absorb vendor revisions, and a vendor-arrival health check, replacing a recurring multi-hour spreadsheet reconciliation. In September 2026 I diagnosed a join fan-out and NULL-match defect that was inflating published GAM viewability metrics, removed the faulty join, restored the advertiser relabeling it had been providing, and added a pre-deployment smoke test and handoff README.

## Project: Operative One order management and custom pacing (2020–2026)
The longest-running stream: booked versus delivered (pacing), contracted revenue snapshots, historical order snapshots, targeting, sponsorship goals, premium products, make-goods and the 2026 source migration. After the WarnerMedia–Discovery merger I helped build a unified revenue pacing framework. Custom pacing views: sellers commit to custom delivery curves (for example 20% by one date, 50% by another, 100% by month-end), so I built Snowflake views that parse each line item's checkpoints, add 0% and 100% bookends, build a day-by-day calendar, and turn the curve into daily expected impressions, quantity, gross and net cost with running totals, so Ad Ops and Finance can see whether a campaign is ahead of, on, or behind its committed shape.

## Project: Looker semantic layer and the 2026 dashboard suite
- Stewarded the LookML semantic layer (913 commits) for Ad Sales, Pricing and Inventory, Ad Ops, Business Ops, Programmatic, Finance, Research and Client Success. 2024 was a sprint year delivering stakeholder requests (targeting fields, audience segments, premium products, sponsorship tracking, upfront fields, make-goods, programmatic vendor and eCPM fields).
- Global FreeWheel Bid Funnel dashboard: one end-to-end view of programmatic demand on HBO Max inventory (received, valid, selected, ad views): who bids and wins, where monetization happens, and where demand and revenue leak. An eight-tile KPI strip, seven global filters, hourly refresh, and a deal grid flagging under-pacing (below 80% of goal) and over-pacing (above 99%). Replaced ad hoc explores and one-off queries.
- Nielsen Competitive Landscape dashboard (June 2026): a governed leadership view of HBO Max against a dozen-plus streaming and CTV competitors on Nielsen's weekly reach panel, with aggregation guardrails that prevent household double-counting.
- Also: anomaly dashboards, a content section on the advertiser-frequency dashboard, and a FreeWheel bids dashboard.

## Project: Looker platform migration, Turner to Warner Bros. Discovery
Moved Looker content from the legacy Turner instance to the new WBD instance with an automated export, clean and import pipeline built on the gzr CLI, Ruby and Python: a cleaner that strips alert definitions to prevent import failures, a recursive importer that routes files by type, and a runner that aborts if either step fails. Result: 399 dashboards and 759 Looks across 60+ folders (1,169 files), with an archive of everything moved.

## Data quality, reliability and engineering practices
- Automated monitoring: row counts, completeness checks, duplicate detection, revenue validation and Slack alerts; Airflow SQL sensors on every upstream delivery; readiness checks that fail a run rather than publish a partial day; deterministic reruns keyed to the execution date with dates stored in UTC.
- Ran looker-doctor AI-readiness audits (a tool someone else built) on the team's core Looker models ahead of Looker's AI assistant.
- Documentation standard: long-form docs for core pipelines with lineage, step-by-step logic, schema, freshness and SLAs, gotchas, a decision log and a change log; AI coding-assistant instruction files for both repositories.
- CI/CD: GitHub Actions deploys for the newsletter and Databricks jobs, environment-specific Unity Catalog targets and secrets, a Dockerized local Airflow environment. Took part in the July 2022 production Airflow upgrade. An early generative-AI experiment in 2023 summarized FreeWheel testing documentation.

## AI-first development workflow (2025–2026)
- Claude Code: project planning, prototyping and analysis of reports before committing to a build.
- Claude: prototyped the Ad Health newsletter; analyzed Olli's cross-model test results into comparison documents.
- Cursor: managed the two production repositories (generalized code, added documentation, built workflows, jobs and dashboards); built the newsletter and shipped it with GitHub Actions; helped write Olli's prompts and standardize its documents.
- Databricks Assistant: wrote the anomaly detection code and its guardrail checks.
- GitHub Copilot: instruction files for the repositories (2025).
- AI code review: reviewed changes and traced function impacts during the Databricks migration.
- My approach: I plan and prototype first, review everything that ships, and keep the guardrails (freshness gates, parity checks, smoke tests) that make AI-written code safe to deploy.

## Personal project: this website and Nellie
I built this portfolio site with an AI coding assistant (Claude Code). It runs on Next.js and Vercel. Nellie is an AI chatbot that answers questions about my work from this career brief, using a free open model through OpenRouter. Questions are logged anonymously to Postgres (Neon) and summarized on a public live stats page at /nellie. The source code is public on GitHub.

## Year by year
- 2020: foundations: viewability, Xandr programmatic, audience and CNN pipelines; the Looker viewability explore.
- 2021: DFP-to-GAM cutover, YouTube capacity, ad classification moved into shared Snowflake functions.
- 2022: production Airflow upgrade, GAM intraday and backfills at scale, HBO Max capacity and sell-through in Looker.
- 2023: aligned pipelines to the new Warner Bros. Discovery after the merger; Operative custom pacing; first generative-AI experiment.
- 2024: the Looker sprint year (218 Looker commits) and a new GAM EMEA/LATAM pipeline; the "Daisy" assistant alpha.
- 2025: viewability rebuild, Nielsen refresh, the Max-to-HBO Max rename, YouTube Studio, the first Databricks integration, documentation and Copilot instruction files.
- 2026: the busiest year (492 commits): anomaly detection, the Ad Health newsletter and dashboards, the Snowflake-to-Databricks migration and playbook, the viewability fan-out fix, Nielsen and bid-funnel dashboards, and Olli's move to MCP retrieval. Last day December 4, 2026.

## Skills (evidenced)
- AI tools: Claude Code, Cursor, Databricks Assistant, GitHub Copilot.
- AI and LLMs: Anthropic Claude, RAG assistant design, MCP connectors (Confluence), prompt writing (20+ prompts), knowledge-base curation, cross-model evaluation, guardrail design.
- Data warehousing: Snowflake (SQL transformations, views, user-defined functions, zero-copy clones, atomic swaps, grant management, information schema).
- Lakehouse and Spark: Databricks, PySpark, Delta tables, Unity Catalog, job clusters, asset bundles.
- Orchestration: Apache Airflow (DAGs, SQL sensors, branching, backfill and intraday DAGs, Slack alerts, concurrent tasks).
- BI and semantic layer: Looker, LookML, Looker SDK / API, gzr CLI.
- Programming: Python, advanced SQL (window functions, CTEs, regex parsing, PIVOT), Ruby.
- Statistics: Z-scores, median absolute deviation and modified Z-scores, streak detection, rolling windows, forecasting with Prophet, incrementality analysis.
- Cloud and DevOps: AWS (email delivery, Secrets Manager), GitHub, GitHub Actions, Docker.
- Data quality: freshness gating, arrival checks, parity validation on metric sums, smoke tests, idempotent backfills.
- Ad tech and media: FreeWheel, Google Ad Manager / DFP, Operative One, Salesforce, STAQ, programmatic (DSP, SSP, prebid, Open Bidding, bid funnels), IAS and Moat viewability, Nielsen, YouTube Studio, Celtra; metrics like capacity, sell-through rate, eCPM, pacing, programmatic share, viewability, reach and frequency.

## Leadership and how I work
- Leadership on the technical track: presenting to large audiences, mentoring, driving technical standards, leading architecture discussions, building reusable frameworks and promoting self-service analytics.
- Influence without authority: brought another team's RAG assistant to Ad Sales and led its requirements, prompts and content.
- Driving adoption: the anomaly product went into daily use by four teams and into incident response in three regions (US, EMEA, LATAM).
- Standards and reusable frameworks: the pipeline documentation format, the migration playbook, shared classification functions and the clone-and-swap load pattern.
- How I work: partner with stakeholders on requirements, then ship in small, reviewable increments; pair every pipeline change with the semantic-layer and dashboard change that exposes it; write down the "why" (decision logs, gotchas); prefer systems that fail loudly over silent drift.

## 3Q Digital (Decision Sciences team)
3Q Digital is a digital marketing agency serving enterprise advertisers. My focus was marketing measurement: forecasting and budgeting models, Prophet-based cross-channel budget allocation, and incrementality analysis for enterprise clients. That marketing-measurement foundation pairs with the metric-definition and monitoring work I did later at Warner Bros. Discovery.
`;
