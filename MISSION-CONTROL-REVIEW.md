# Amit Product Mission Control — review only
Base: main commit e08fe062aac698fec0fe10a16a4b857c07d28a21 (22 December 2026).
This branch is deliberately separate from the deployed portfolio. Do not merge or change GitHub Pages deployment settings until Amit approves.

## Review locally (Windows PowerShell)
```powershell
git clone --single-branch --branch review/product-mission-control https://github.com/amitr2k11/amit.git amit-mission-control
cd amit-mission-control
python -m http.server 5500
```
Then open **http://localhost:5500/**. Alternatively download the full branch as ZIP, extract it, open PowerShell in the extracted directory, start the server, and open the same URL. Stop the server with Ctrl+C. GitHub Pages remains the intended free host after approval; the review branch itself is not deployed.

## What's new
- Original navy / warm neutral / lime visual identity using the existing approved portrait, prominent CV link and resume-reported proof strip.
- Five-step self-paced recruiter tour, four hiring lenses (PM, AI PM, Technical PM, Data PO), relevant evidence links and mission launch.
- Three original case visuals showing conceptual workflow summaries, not employer screenshots.
- Full-viewport mission dialogs wrap the existing campaign, fleet and quality studio controls; prior deep links continue opening the corresponding demo. Synthetic data, explicit objective, rationale and metrics.
- Role matcher checks recognized capability groups locally, distinguishes professional evidence, independent project evidence, and requirements requiring validation. Explicitly not a hiring-fit probability or full semantic analysis. Unknown text is shown for manual review.
- Optional AI commentary uses the existing public cloud assistant only after a visitor clicks Request AI commentary; sends a bounded JD excerpt and matched evidence labels. Output is labeled AI-generated and never replaces local evidence. The tool remains usable when the endpoint is slow/unavailable. No API key, new storage, analytics, subscription or backend changes.
- Enduring content: existing six detailed cases, all PM artifact anchors, RICE and growth controls, original experience and independent project sections, CV, alternate PM/Data pages and repositories. The existing chatbot block is retained byte-for-byte. Exact previous homepage is available at studio-legacy.html.

## Claims and privacy
All professional outcomes remain resume-reported and are not employer-audited. Rwazi records are analysis scope rather than user count or uplift. Simulated decisions, data and retrospective PM artifacts explicitly remain conceptual. Official titles and dates mirror the current published portfolio. The new homepage avoids a specific notice period because joining availability should be confirmed at contact. The original archived homepage is unchanged. No confidential employer files, customer data, fabricated outcomes or new personal data are introduced.
The local matcher is a curated capability-taxon demonstration, not a candidate selection system. Requirements not recognized or not evidenced must be assessed manually, including years, tools, seniority and regulated integrations.

## Verification
- Local static HTML checks: 104 unique IDs, no duplicate IDs, all same-page links resolve; existing assets present; case and artifact fragments checked, original chatbot block exact.
- Node syntax checks passed for both old and new JavaScript.
- `node tests/mission-control.test.cjs` passed 32 deterministic simulated interaction checks: four lenses, five tour screens/back/finish, all three prototype decisions, four example JDs, gap handling/unrecognized input, copy summary, explicit mocked AI success/failure, no automatic network request, RICE and growth.
- A complete real browser test was attempted. The local Chromium binary was absent and managed browser preview timed out. Visual layout and actual mobile rendering, real cloud API requests/CORS, CV download, keyboard/accessibility and production smoke test remain pre-release gates. Mocked API responses do not establish service availability or answer quality.
- Preview only: no main merge, publish or Pages configuration change.

## Release gate
1. Review hero, case evidence, availability, target role labels, and the four role lenses.
2. Check desktop/mobile sizes, keyboard focus/Escape, original archive pages, CV and all existing links.
3. Test the real public assistant and requested AI commentary; check origin/CORS and fallback.
4. Verify that the public portfolio remains on its existing deployment.
5. Merge only after explicit approval.

## Personal brand refinement — 24 December 2026

The proposed landing page is now explicitly branded **Amit Ranjan — Product · Data · AI**, with a name-led hero, the original authentic portrait, outcome-first case stories, a four-stage product operating model linked to actual PM artifacts, and direct email/LinkedIn contact. This is an original interpretation of the reference portfolios' strongest attributes (clear metrics, enterprise documentation, interactive storytelling and commercial positioning), not a copy of their layouts or work. An editable four-page Canva brand/recruiter deck was created separately in Amit's Canva account using the same navy, ivory, lime and cyan identity; it is not embedded in the public site or included in Git. No unverifiable social proof, booking availability, experience or outcomes were added. Existing professional claims retain their resume-reported status and synthetic projects remain labeled.

QA: 32 deterministic interaction checks passed; no duplicate HTML IDs or missing same-page anchors; JS parses successfully. The existing chatbot markup and script are unchanged. Browser rendering and live chatbot/AI endpoint behavior still need a real browser review before publishing. The review branch remains isolated; the live GitHub Pages branch is not changed.
