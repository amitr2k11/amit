# Amit Ranjan — Product Mission Control (review branch)

This is the proposed new outcome-led personal brand and interactive portfolio home. **Do not merge/deploy until Amit approves.** Read [MISSION-CONTROL-REVIEW.md](MISSION-CONTROL-REVIEW.md) for scope, local preview and QA results.

- `index.html`: new Mission Control homepage.
- `studio-legacy.html`: unchanged previous homepage.
- Original `product/`, `data/`, case studies, artifacts, public resume and chatbot are retained.

Run `python -m http.server 5500` from the repository checkout, then visit http://localhost:5500/. Run `node tests/mission-control.test.cjs` for simulated interaction checks.

---

## Previous portfolio README (reference)

# Amit Ranjan | Product Management & Data Portfolio

One GitHub Pages repository with three role-specific views:

- [Interactive Product Studio](https://amitr2k11.github.io/amit/) — main landing page for Product Manager, AI PM and Data Product Owner roles.
- [Product Case Studies](https://amitr2k11.github.io/amit/product/) — detailed documentation, PRDs, stories, prioritization and roadmaps.
- [Data & AI Projects](https://amitr2k11.github.io/amit/data/) — original portfolio, emphasizing technical work and independent projects.

Use the Portfolio views menu to switch between them. The original page assets are preserved in their respective directories. All three homepages use the existing cloud chatbot with FAQ fallback; the backend is unchanged. Professional metrics are resume-reported and prototype data is labeled synthetic or illustrative.

## Local preview
Clone the repository and run `python -m http.server 5500` from the repository root. Open http://localhost:5500/, /product/ or /data/. Relative links are portable to GitHub Pages project hosting.

## Review and release
See [the PM portfolio audit](PM-PORTFOLIO-REVIEW.md) for source caveats and review notes. Original template attribution: [Colorlib](https://colorlib.com).
