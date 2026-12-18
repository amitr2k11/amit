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
