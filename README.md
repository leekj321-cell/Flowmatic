# Flowmatic Website

Static Flowmatic website for GitHub Pages and `flowmatic-os.com`.

## Current public homepage

The public homepage follows the **owner-directed compact product homepage** (`2026.12.18-r1-cowork`), recorded in `release.json`. The 2026-12-01 request replaces mixed older material, Imagination messaging and the long product-scroll layout with actual functions and current product evidence across Korean, English and Arabic.

The four primary sections are:

1. `hero`: function-led headline and current product film.
2. `product`: six selectable tabs for process planning, NC/work instructions, fixtures/BOM, production/logistics, CT/SCADA and quality/measurement correction. Co-work connects capacity to approval, workload and retained improvements.
3. `resources`: current overview PDFs, NC/CT proof links and module-adoption status.
4. `contact`: the scoped one-product/one-line, 8-week US$10,000 paid pilot proposal, three application steps and inquiry form.

Schedule and deliverables are agreed for the selected pilot scope. Detailed architecture and long-range TARGET material remain in platform detail content. Current implementation, pilot validation and target capability retain separate claim boundaries.

Canonical homepage surfaces:

- `/`: locale entry, preserving the Korean default.
- `/ko/`: Korean product homepage with the current Korean product film.
- `/en/`: English product homepage.
- `/ar/`: Arabic product homepage with RTL layout.
- `content/product_home.py`: current multilingual copy and release identifier.
- `flowmatic-home.css` / `investor-home.js`: compact layout and product navigation.
- `release.json`: public homepage release authority.

Existing product, platform and compatibility routes remain in place, including `/ko/{product}/`, `/en/{product}/`, `/ar/{product}/`, `/nc.html`, `/ct.html`, `/quality.html`, `/work-standard.html`, `/tms.html`, and `/amr.html`.

## Canonical build

Do **not** use `python build_site.py` as the public release command. `build_site.py` is the legacy/detail-page generator and still contains the superseded R4 homepage narrative.

Use:

```bash
python tools/build_stc_r5_site.py
```

The wrapper rebuilds detail pages and then generates the current home surfaces from `content/product_home.py` through `tools/build_investor_home.py`, including current release metadata. `content/investor_home.py` and historical declaration files do not define the current homepage.

Canonical QA:

```bash
python tools/validate_strategic_copy.py --profile public-web ko/index.html en/index.html ar/index.html
python tools/validate_brand_contract.py
python tools/validate_public_terms.py --self-test
python tools/validate_public_terms.py
python tools/product_home_qa.py
python tools/product_home_qa.py --browser
```

`tools/stc_r5_qa.py` remains a compatibility entry point to `tools/product_home_qa.py`; existing release callers can retain the historical command. `tools/web_declaration_qa.py` and `tools/web_release_qa.py` also preserve compatibility entry points. The homepage QA covers compact structure, feature/media interactions, localized routes, contact behavior and evidence integrity; contact tests intercept submissions without sending inquiries. The public-terminology check requires Poppler and Tesseract; it covers HTML, public evidence metadata, full PDF text and English OCR of product captures. Korean image text also requires visual review.

## Working demos

The current homepage evidence includes:

- Korean master: `media/product-tour/Flowmatic_Product_Tour_KO_20261201_Master.mp4`.
- English film: `media/product-tour/Flowmatic_V28_Quality_Restored_EN_20261126.mp4`, used by the English and Arabic pages.
- Six feature captures and source provenance under `media/product-20261201/`.
- Localized overview PDFs under `media/briefs/`. Run `python tools/build_cowork_brief.py` only when the brief or media change. The print step uses Chromium, the approved production fonts and `content/overview.txt`. It also records the assets in the provenance manifest. Review all three outputs before publishing.
- The localized Co-work examples use `content/cowork.txt`, `cowork.js` and `cowork.css`. The standalone delivery film in `media/cowork/` has English audio and three WebVTT tracks. The delivery and workload calculations are illustrative. Only the Thursday-start allocation cases have internal test coverage in the product.
- Public NC 3D browser demo and CT product demonstration.
- Existing Machining, Quality, Operations and Logistics detail routes.

Production/logistics comparisons are modeled results, and the SCADA example uses rendered camera input processed by actual state-tracking software. Fixture component assembly/fabrication details remain under development; measurement-correction proposals require review. Module dashboard selection and handover preparation remain anonymous, module-level evidence and do not establish a full-platform customer deployment or revenue.

The work-instruction example uses actual STEP geometry and linked planned NC. The public PDF is the first nine pages of a 21-page product export; page content is preserved, internal engineering appendices are omitted, and source STEP files are not published. The overview and orientation previews are rendered from that excerpt. Historical PDF links serve the same current excerpt. Cutting, collision clearance and shop-floor approval remain unverified.

## Co-work review examples · 2026-12-18

- `#co-work` opens the delivery example. Bookmarks `#team-tasks` and `#workforce` remain valid. `#cw-capacity`, `#wf-gap` and `#wf-assignment` select the other views.
- The 123-second English film is a fictional schedule comparison with localized WebVTT. The 12-hour manual response and ten-second draft measure different scopes. The three permitted calendars each contain three 6,000-piece slots. Only the Thursday-start calendar reflects the internal allocation exercise. No equipment command or shipment is issued.
- The independent cell and working-time examples use 4,000 minutes/week, 3,840 minutes machining and ten changes, and the mixed-production L4 order workload of 538.3 staff hours/year. They are not measured customer results.
- The December 2026 Misk Launchpad Cohort 10 graduation is recorded separately from dashboard selection. The four-week machining assessment is distinct from the standard eight-week pilot.

## Branding

All new Flowmatic presentations, PDFs, proposals, reports, applications, company profiles, business cards, generated visuals and website revisions must follow `BRANDING.md` and `brand-policy.json` and use the locked assets in `/assets/branding/canonical/`.

Validate the corporate identity contract with:

```bash
python tools/validate_brand_contract.py
```

## Contact

The site displays `contact@flowmatic-os.com`. The inquiry form uses the existing Formspree endpoint.

## Architecture notes

- `script.js`: shared navigation, interaction and demo behavior.
- `style-v5.20.css` / `web-refresh.css`: shared site styling.
- `build_site.py`: legacy/detail-page generator; not the canonical public-home build command.
- `tools/build_stc_r5_site.py`: canonical build entry point.
- `tools/build_investor_home.py`: current deterministic product-home builder; filename retained for compatibility.
- `content/product_home.py`: current KO/EN/AR product copy.
- `tools/product_home_qa.py`: current homepage static/browser regression and proof integrity.
- `tools/stc_r5_qa.py`: compatible entry point to the current homepage QA.
- `homepage-declaration.json`: historical R4 generator compatibility only; it is no longer public-homepage authority.
- `.github/workflows/web-release-20260910.yml`: canonical build, QA and official-domain verification pipeline, including hashes of served evidence files.

To refresh only the QR contact signature from the locked CI:

```bash
python tools/generate_brand_assets.py --qr-only
```
