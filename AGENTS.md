# Flowmatic Repository Instructions

## Mandatory strategic communications rule

Before creating or editing any Flowmatic investor pitch, IR deck, business plan, proposal, application narrative, executive report, market/competition analysis, company profile, or strategic website copy:

1. Read `STRATEGIC_COMMUNICATIONS_CONTRACT.md`.
2. Select the required profile: `strategic-report` for pitch/IR/report materials, `public-web` for website copy.
3. Apply the formal report-style heading, competition-analysis, target-account, claim-state and evidence rules in that contract.
4. When the output is text/HTML available in the repository or runtime, run `python tools/validate_strategic_copy.py --profile <profile> <files...>` before delivery.
5. Do not patch individual phrases while leaving the underlying narrative style unchanged. If a style violation appears, normalize the entire artifact/section against the contract.

This rule is fail-closed for external strategic communication. Conversational presentation narration, rhetorical headings, first-person promotional framing, subjective competitor praise/attack, and internal battle slang are prohibited unless the owner explicitly requests an internal-only working note.

## Mandatory corporate identity rule

Before creating or editing any presentation, PDF, proposal, report, application, company profile, business card, social graphic, marketing image, website visual, or other Flowmatic-branded material:

1. Read `BRANDING.md` and `brand-policy.json`.
2. Select the locale-appropriate asset only from `assets/branding/canonical/`.
3. Apply the relevant placement/integrity rules in `BRANDING.md`.
4. Run `python tools/validate_brand_contract.py` before delivery.

Use of the legacy 2×2 square assets directly under `assets/branding/` is prohibited for new material. Do not redraw, regenerate, approximate, recolor, or substitute the corporate CI. If the canonical asset cannot be used exactly, stop and report the blocker instead of exporting a branded deliverable.

This rule is fail-closed and takes precedence over local visual styling, templates, generated layouts, and convenience fallbacks.

## Mandatory website release rule

The public homepage authority is the **owner-directed compact product homepage** (`2026.12.01-r1-product-home`). On 2026-12-01, the owner requested an update centered on actual functions, removal of mixed older material and Imagination messaging, and a shorter scroll. That instruction supersedes the previous hero-copy hierarchy and long four-stage scroll layout. It does not relax the strategic-copy, brand, evidence, privacy or release checks.

- Canonical build command: `python tools/build_stc_r5_site.py`
- Canonical QA implementation: `python tools/product_home_qa.py --browser`
- Compatible existing QA entry point: `python tools/stc_r5_qa.py --browser`
- Canonical release metadata: `release.json`
- Canonical home surfaces: `index.html`, `ko/index.html`, `en/index.html`, `ar/index.html`
- Homepage copy: `content/product_home.py`
- Homepage builder: `tools/build_investor_home.py`
- Homepage stylesheet and interaction: `flowmatic-home.css`, `investor-home.js`

Do **not** use `python build_site.py` as the public website release command. That file remains the legacy/detail-page generator and still contains a superseded homepage narrative. The canonical wrapper rebuilds detail pages, then generates current home surfaces from `content/product_home.py` through `tools/build_investor_home.py`. `content/investor_home.py` is historical copy and must not overwrite the current homepage.

`homepage-declaration.json` is legacy-generator compatibility data only. Historical brand slogans and layouts must not be restored as the public homepage unless the owner explicitly requests them.

The current homepage has four primary sections:

1. `hero`: concise function-led headline and current product film.
2. `product`: six selectable feature tabs—process planning, NC/work instructions, fixtures/BOM, production/logistics, CT/SCADA, and quality/measurement correction.
3. `resources`: current overview documents, NC/CT proof links, and accurately bounded module-adoption evidence.
4. `contact`: one-product/one-line pilot scope, commercial proposal, three implementation steps and contact form.

Feature selection replaces the mandatory four-screen scroll sequence. Normal scrolling must remain available. Detailed Factory Stack, Design → Build → Run → Improve and long-range TARGET architecture belong in platform detail content, reached through a modest homepage link.

Any homepage change must preserve these requirements unless explicitly instructed otherwise:

- Current product evidence has priority over architecture or long-range vision. Do not regenerate Imagination or Zero to One as the homepage narrative.
- Explicit CURRENT / PILOT / TARGET claim boundaries wherever those states are discussed. TARGET content does not require a separate homepage section.
- A scoped one-product/one-line **8-week, US$10,000 paid pilot proposal**, reflecting the latest approved commercial records; schedule and deliverables are agreed for the selected scope. Keep baseline, KPI comparison, ROI decision and an evidence-based expansion path within the compact pilot account.
- Primary users and budget owners must be visible in the public narrative.
- Existing NC/CT proof routes and locked corporate identity.
- The owner's 2026-11-02 instruction prohibits STC and STC-lite on every public surface, including technical details, images, PDFs, metadata and linked asset names. Use Flowmatic Factory OS for the public product name.
- The approved public copy omits AI terminology. Keep implementation details below the approved company and product explanation.
- Module adoption must be identified at module scope. Keep the adopting manufacturing company anonymous; do not infer paid revenue, a full-platform deployment or production gains from dashboard selection and handover preparation.
- Fixture assembly/BOM demonstrations do not establish completed fabrication drawings. Model-based production/logistics results and rendered camera input must remain identified, and measurement-correction proposals must not imply autonomous physical execution.
- Public STEP-based work-instruction samples contain only the required product-output pages and previews. Do not publish source STEP files, customer identifiers, or internal engineering appendices. Planned NC and internal output examples do not establish physical cutting, collision clearance, integrated desktop operation, or shop-floor approval.
- Public copy must not expose other internal labels such as Blueprint R2, L3–L6 CORE, CORE/OPTIONAL, INFERRED, manifest, hash, or Safety Contract outside an explicitly technical-detail context.
