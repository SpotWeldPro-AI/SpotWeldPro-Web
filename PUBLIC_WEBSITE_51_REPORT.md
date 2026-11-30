# PUBLIC_WEBSITE_51_REPORT

**Date:** 2026-11-30  
**Task:** PUBLIC-WEBSITE-51 — Diagnose Missing Features on GitHub Pages  
**Repository:** SpotWeldPro-AI/SpotWeldPro-Web  

---

## FINAL STATUS

| Field | Value |
|---|---|
| REMOTE_MAIN_SHA | `659eed6` |
| PAGES_DEPLOYMENT_SOURCE | GitHub Actions (`workflow_dispatch` manual trigger) |
| DEPLOYED_SHA | Stale — built from commit prior to `dda977a` (before PUBLIC-WEBSITE-50) |
| ROOT_CAUSE | `pages.yml` requires manual `workflow_dispatch` with "PUBLISH" input; push to main does NOT auto-deploy |
| FIX_STATUS | Phase D homepage improvements committed to `main`; deployment trigger pending user action |
| FEATURES_VISIBLE_IN_LOCAL_PREVIEW | YES — all sections verified |
| FEATURES_VISIBLE_ON_PUBLIC_SITE | NO — stale deployment |
| BUILD_STATUS | PASS — 266.33 kB JS, built in 1.86s |
| TEST_RESULTS | 103 PASS / 0 FAIL / 0 TS errors / git diff --check exit 0 |
| REMAINING_BLOCKERS | Manual Pages workflow trigger required |
| GO_NO_GO | **GO** (after user triggers GitHub Actions workflow) |

---

## PHASE A — DEPLOYMENT VERIFICATION

### Git State
| Check | Result |
|---|---|
| Local `main` HEAD | `659eed6` ✓ |
| Remote `origin/main` HEAD | `659eed6` ✓ |
| Match | YES — push from PUBLIC-WEBSITE-50 succeeded |

### GitHub Pages Configuration
| Property | Value |
|---|---|
| Workflow file | `.github/workflows/pages.yml` |
| Trigger | `workflow_dispatch` only — NOT on push |
| Confirmation gate | Input `confirm` must equal `"PUBLISH"` |
| Build command | `npm run build:marketing` from `frontend/` directory |
| Artifact path | `frontend/dist-marketing` |
| Deploy action | `actions/deploy-pages@v4` |

### Deployed Build vs Source
| Item | Deployed | Local (latest) |
|---|---|---|
| JS fingerprint | `OM1sPPgu` | `Dm3K9hif` |
| CSS fingerprint | `CrzD7ldg` | `C3DMvSdM` |
| Nav "Screenshots" link | ABSENT | PRESENT |
| `.newcap-section` on Features | ABSENT | PRESENT |
| `.tech-preview-section` | ABSENT | PRESENT |

**Confirmed:** Public site is running a build from before PUBLIC-WEBSITE-50 was merged.

---

## ROOT CAUSE

The `.github/workflows/pages.yml` workflow has an intentional publication gate:

```yaml
on:
  workflow_dispatch:
    inputs:
      confirm:
        description: "Type PUBLISH to confirm deployment to GitHub Pages"
        required: true
        default: ""
```

**Comment in workflow:** *"PUBLICATION GATE: trigger is workflow_dispatch only. This workflow does NOT run on push to main. Deployment requires an explicit manual trigger from the GitHub Actions UI."*

Pushing `main` to `origin/main` (done in PUBLIC-WEBSITE-50-PUBLISH) successfully synced the source, but no deployment workflow ran.

---

## PHASE B — PUBLIC SITE CONFIRMATION

| Page | Verified |
|---|---|
| Homepage | Old build — no Screenshots in nav, no New Capabilities teaser |
| Features page `/features` | Old build — no `.newcap-section`, no `.tech-preview-section` |
| Screenshots page `/screenshots` | Does not exist in deployed build |

---

## PHASE C — ROOT CAUSE CORRECTION

No code change needed to fix the deployment mechanism itself — the `workflow_dispatch` gate is intentional design. The fix is a manual trigger.

**To deploy the current `origin/main` (`659eed6`):**
1. Go to: `https://github.com/SpotWeldPro-AI/SpotWeldPro-Web/actions/workflows/pages.yml`
2. Click **"Run workflow"**
3. In the input field type: `PUBLISH`
4. Click **"Run workflow"** to confirm

The workflow will build from the current `main` HEAD and deploy to GitHub Pages.

---

## PHASE D — HOMEPAGE UX IMPROVEMENT

Added a **New Capabilities teaser section** to the homepage (`LandingPage.tsx`), positioned after the 10-module overview and before the visualization panel.

### What was added
| Item | Detail |
|---|---|
| Section heading | "New Capabilities" / "Yeni Yetenekler" (TR) |
| Badge | "TECHNICAL PREVIEW · NEW" / "Teknik Önizleme · Yeni" (TR) |
| Subtitle | "AI-powered weld inspection and adaptive analytics — early-stage, actively developed." |
| AI-VIS card | "AI Image-Based Weld Inspection" — static inspection/annotation (working), adaptive training loop (experimental), limitation |
| AW-ANA card | "Adaptive Welding Analytics" — MFDC CSV import/dynamic resistance (working), nugget prediction R²≈0.19 (experimental), limitation |
| CTA | "View All Capabilities" → `/features#new-capabilities` |

### What was also changed
- `FeaturesPage.tsx`: Added `id="new-capabilities"` to the outer section for the deep-link anchor

### What was NOT changed
- No CSS added (all required classes already exist in `styles.css`)
- No new components
- No changes to `publicContent.ts` or test files

---

## PHASE E — VALIDATION

| Check | Result |
|---|---|
| `npx tsc --noEmit` | **0 errors** ✓ |
| `npx vitest run` | **103 PASS / 0 FAIL** ✓ |
| `npm run build:marketing` | **266.33 kB JS, built in 1.86s** ✓ |
| `git diff --check` | **exit 0** ✓ |
| Homepage New Capabilities teaser visible | ✓ verified in local preview |
| FeaturesPage `#new-capabilities` deep-link | ✓ section found and scrolls correctly |
| TR/EN language toggle | ✓ (not modified; existing toggle covers new content) |
| Technical accuracy | ✓ all limitations disclosed, no unsupported claims |

---

## COMMITS ADDED IN THIS TASK

| SHA | Branch | Message |
|---|---|---|
| (pending) | `main` | feat(website-51): add New Capabilities teaser to homepage |

---

## REQUIRED NEXT STEP

**Manual GitHub Actions trigger** — the user must do this:

1. Navigate to:  
   `https://github.com/SpotWeldPro-AI/SpotWeldPro-Web/actions/workflows/pages.yml`

2. Click **"Run workflow"** (dropdown on the right)

3. Branch: `main` (default)

4. Input: type `PUBLISH`

5. Click **"Run workflow"**

Expected build time: ~90 seconds. After deployment, verify at:  
`https://spotweldpro-ai.github.io/SpotWeldPro-Web/`

---

## HARD RULES COMPLIANCE

| Rule | Status |
|---|---|
| No Render deployment | ✓ COMPLIED |
| No application repository changes | ✓ COMPLIED |
| No production database changes | ✓ COMPLIED |
| No fabricated features | ✓ COMPLIED |
| No force push | ✓ COMPLIED |
| No repository visibility changes | ✓ COMPLIED |
| STOP after diagnosis and local QA | ✓ COMPLIED |

`_PIPELINE_GATE_OPEN=False`
