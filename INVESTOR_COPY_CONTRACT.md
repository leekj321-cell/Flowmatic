# Flowmatic Public Website Copy Contract

> **Writing authority:** This website-specific contract inherits `STRATEGIC_COMMUNICATIONS_CONTRACT.md`. If wording or tone guidance conflicts, the strategic communications contract governs. In particular, external headings must use analytical/report-style language rather than presentation narration.

**Public homepage release:** `2026.12.01-r1-product-home` (owner-directed compact product homepage)

**Current owner direction, 2026-12-01:** Reorganize the website around actual functions, remove mixed older material and Imagination messaging, and shorten the scroll. This supersedes the former hero-copy hierarchy and mandatory four-stage scroll layout. Korean remains the copy authority; English and Arabic preserve its factual scope and meaning.

This contract governs the compact product homepage and related public copy. The filename is retained for repository compatibility. Strategic writing rules, canonical CI, claim boundaries and evidence integrity remain mandatory.

## Narrative order

The homepage contains four primary sections:

1. **Hero:** a concise function-led headline and current product film, with product and pilot actions.
2. **Product:** six selectable feature tabs with an actual screen, concise function description, outputs and relevant scope note.
3. **Resources:** current overview PDFs, NC/CT proof routes and bounded module-adoption evidence.
4. **Contact:** scoped paid-pilot terms, three implementation steps, users and adoption owners, and the inquiry form.

Feature order is process planning → NC/work instructions → fixtures/BOM → production/logistics → CT/SCADA → quality/measurement correction. Feature selection must not impose a long scroll sequence. Detailed architecture, Factory Stack and Design → Build → Run → Improve material belong in platform detail content, with a homepage link for further reading. Do not restore Imagination, Zero to One or another retired slogan as the current homepage narrative.

## Claim boundaries

- **CURRENT:** features that can be demonstrated now.
- **PILOT:** value or integration that must be validated in a customer environment.
- **TARGET:** long-range Factory OS scope.

Do not present PILOT or TARGET capability as completed CURRENT functionality.

- Product films contain actual software operation and simulations. Identify model-based capacity/logistics figures and the rendered camera input used by the SCADA demonstration.
- Fixture configuration and design BOMs do not establish finished component assembly specifications or fabrication drawings; detail development remains in progress.
- Measurement-based correction is a review/proposal capability; do not imply autonomous machine-side correction.
- The defect-rate monitoring module has been selected for a manufacturing company's regular dashboard, with source-code handover preparation. Keep the company anonymous and the claim at module scope. Do not infer paid revenue, full-platform deployment or productivity gains.
- Preserve evidence provenance and existing public proof routes. Do not publish source STEP files, customer identifiers or internal engineering appendices. Planned NC and public work-instruction examples do not establish cutting performance, collision clearance or shop-floor approval.

## Required business language

The public homepage must make these visible:

- Primary users: manufacturing/process engineering, quality, line operations.
- Budget owners: plant/manufacturing leadership, operations executive, CEO.
- One product or one line as the initial scope.
- An **8-week, US$10,000 paid pilot proposal**, consistent with the latest approved commercial records; schedule and deliverables agreed for the selected scope.
- Three concise steps: scope/baseline → workflow application → KPI/ROI review and expansion decision.
- No unsupported performance percentages.

## Public forbidden terms

Do not expose these terms in normal public copy:

- STC-lite
- STC as a public product name
- Blueprint R2
- L3–L6 CORE
- CORE / OPTIONAL
- INFERRED
- manifest
- hash
- Safety Contract

Technical implementation terms belong in explicitly separated technical-detail content only.

Use Flowmatic Factory OS as the public product name. The existing prohibition on AI terminology in public marketing remains in force. Internal repository filenames are not public product names.

## Typography and hierarchy

- Hero H1 should remain dominant but must not crowd out the product proof.
- Actual product proof begins in the hero and receives stronger visual emphasis than architecture.
- Section headings must use analytical/report-style labels or conclusions; conversational outcome narration is prohibited.
- Long paragraphs are avoided; supporting text is generally one short paragraph.
- The homepage uses six feature controls and three pilot steps, without the former six-card pilot or long architecture section.
- Mobile and short viewports must preserve readable media, controls and contact actions.
- CURRENT / PILOT / TARGET badges are visually distinct but subordinate to the main headline.

## Multilingual rule

Korean approved copy is the source of truth. English and Arabic must preserve the same CURRENT / PILOT / TARGET boundaries, pilot model, and business meaning without adding performance claims.


## Product visual and interaction contract

The hero uses the current product film. Feature panels use actual captures with traceable source media and timestamps. Korean uses the current Korean master; English and Arabic use the current English film, with the language of media resources described accurately. Do not substitute invented interface imagery or mix older demonstrations into the primary product sequence.

- Six feature tabs must have clear selected states, semantic tab/panel relationships and keyboard support.
- Feature selection must not hijack wheel/touch scrolling. No-JavaScript browsers must retain access to all feature evidence.
- Images can be enlarged. Captions describe the displayed screen accurately without claiming unshown module operation.
- Film playback is user-initiated. Chapter controls and feature scene links target the corresponding recorded operation.
- Internal simulations and demonstration data must never be presented as customer outcomes.
- Respect reduced-motion preferences and preserve canonical locale CI.
- Desktop headlines are designed as two concise lines; narrower layouts reflow without clipping.

## Build and release contract

- Canonical build entry point: `python tools/build_stc_r5_site.py`.
- Homepage source: `content/product_home.py`; builder: `tools/build_investor_home.py`.
- Release metadata: `release.json`; historical copy and declaration files do not override it.
- Current homepage QA: `python tools/product_home_qa.py --browser`; `tools/stc_r5_qa.py` remains a compatibility entry point to the same checks.
- Run the strategic-copy, public-terminology and canonical-brand checks before delivery. The compact layout changes only superseded presentation requirements; unrelated evidence, privacy and CI gates remain in force.
