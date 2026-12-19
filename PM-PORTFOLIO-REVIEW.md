# Product management portfolio — review draft

## Audit, 19 December 2026
Reviewed the live homepage, main branch source, README and FAQ; relevant public project README files (growth analytics, forecast dashboard, cloud and local RAG, media automation); and the candidate's Product Manager (17 Dec), Data Product Owner and Product Analyst (15 Dec) resumes.

| Finding | Change in review draft |
|---|---|
| PM headline existed, but cases emphasized tools/implementation | Professional role-based case studies first |
| PRD and user stories listed as skills but no artifacts visible | Six detailed case pages with direct links to each document |
| Growth copy said checkout friction despite largest observed drop being view-to-cart | Distinguish the observational funnel from experiment hypotheses |
| Forecasting summary implied walk-forward validation | Correct to historical holdout; explain leakage/uncertainty limitations |
| AI assistant description mixed local and cloud architecture | Document actual cloud architecture and earlier local prototype |
| Existing site included contact, FAQ, repositories and chat | Preserve existing URLs, FAQ, assets and unchanged chatbot code/API |

## Evidence and labeling
- Professional case evidence: candidate-provided CVs, not employer-audited documentation. All new PRDs, personas, journeys, prioritization, acceptance criteria, roadmaps and measurement designs are portfolio reconstructions. They are not original employer documents.
- Repository evidence: links on the independent cases. Proposed enhancements are not presented as shipped. No invented impact figures or numerical target claims.
- Use 4+ years based on listed dated experience rather than rounding to five. Do not imply target roles are official titles.
- Rwazi and Solera: all three available resumes show Product Analyst, as does current website. The separate chatbot knowledge base currently says Product Owner for both. Owner must confirm official employment titles before syncing cloud knowledge.
- LocoNav: PM and Data Product Owner resumes use Associate; Product Analyst resume and current site use Business Analyst. Engagement uplift differs (18% vs 25%). Draft uses company/dates and responsibilities; excludes disputed title and uplift.
- Contact: current public website has amitr2k15@gmail.com, resumes show amitranjan2k27@gmail.com. Existing public contact retained until owner confirms preferred email and resume link. No resume uploaded publicly.
- Actual experimental sample sizes, design details, attribution and baselines have not been independently validated; ask Amit to substantiate before claiming more.

## Preview locally (no deployment)
Clone this review branch, then run `python -m http.server 5500` from the checkout and open http://localhost:5500. Existing images and FAQ remain in the same repository.

## Before merging
- [ ] Review all six case narratives, claims, titles and artifact labels.
- [ ] Confirm public email and resume attachment destination.
- [ ] Confirm Rwazi/Solera/LocoNav official employment titles; align FAQ, resume and separate cloud knowledge base only after approval.
- [ ] Confirm no proprietary details, actual employer docs or client data included.
- [ ] Test desktop/mobile navigation, keyboard focus, linked case sections, and existing images.
- [ ] Exercise a real chatbot question on production origin; confirm open/close, error handling, preset and Enter submit. Confirm public FAQ fallback.
- [ ] Verify live forecasting link and resume/contact links; update if needed.
- [ ] Review GitHub Pages deployment configuration; merge only after approval.

The review branch must not be merged/deployed until Amit approves. No backend, Render, or other repository mutation is included.

## Review checks performed
- Static link and fragment validation passed on all eight HTML pages using the existing image assets and FAQ.
- Inline chatbot JavaScript syntax check passed; original widget block and API endpoint were preserved verbatim.
- Browser render and interactive smoke test could not run because the workspace lacks a working Chromium binary. Visual and real API tests remain release gates; no claim of live chat verification is made.


## Interactive studio revision
- Recruiter hiring lens (PM, AI PM, Data Product Owner) with relevant product evidence and case links.
- Three local, original conceptual prototypes: campaign AI/reliability, fleet constraint handling, data-quality exception review.
- Interactive RICE calculator and growth scenario simulator. All prototype data and scenario inputs are synthetic/illustrative; baseline funnel rates are repository-reported.
- Searchable product artifact index, case reading progress, responsive styling and reduced-motion support.
- Merged the latest main chatbot block (including 120-second timeout, cold-start guidance and FAQ fallback) verbatim into the redesigned home; no backend or API key changes.
- Preserve existing CV-backed claims and detailed case pages, no published Figma or Notion assets created, no employer-system replica.
- Review branch only; do not merge without owner approval. Browser-based desktop/mobile QA and actual API testing remain release gates.

Revision verification: all internal links, fragments, IDs, and inline JavaScript passed static checks across eight HTML pages. New JavaScript syntax and mocked DOM interaction tests passed for all three prototype flows, role lenses, RICE, growth calculator and artifact filtering. Browser rendering and real API smoke tests remain pending.


## Three-view release
Owner approved organizing the interactive studio as the landing page, the documentation snapshot under /product/, and the original technical portfolio under /data/. All original case and demo links are kept. The shared version selector works across all HTML pages; latest chatbot fallback is retained across homepages. Static validation passed on 18 HTML documents, including relative asset/document links, anchors, unique IDs, version navigation and inline JavaScript. Browser/API validation still needs a live smoke check after Pages deployment.


## Resume synchronization — December 19, 2026
Updated all three views and FAQ/fallback text using the newly supplied Product Manager CV. The rounded five-year experience summary includes KloudOne trainee experience (Feb–Jul 2021); independent projects from Jan 2026 are not employment. Rwazi is listed as Product Owner in this CV; Solera is Product Analyst (Jun 2022–Jan 2023). LocoNav dates are Aug 2021–May 2022; the portfolio retains the previously confirmed official designation Operation Associate, with business-analysis/product scope. B.E. dates corrected to 2013–2017. The public resume download was replaced with the updated PDF with Amit's approval. All PM artifacts remain labeled retrospective or conceptual; outcomes remain resume-reported.
