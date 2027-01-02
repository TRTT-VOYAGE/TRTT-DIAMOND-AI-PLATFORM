# PR Merge Authority & Evidence Ledger

**Project:** TRTT DIAMOND KING AI PLATFORM  
**Repository:** TRTT-VOYAGE/TRTT-DIAMOND-AI-PLATFORM  
**Human Owner:** Abu Taher  
**Operating seal:** 🔥🦅👑💎🤖🦅🔥

## Active Owner delegation

The Human Owner delegates day-to-day engineering execution in this repository to DIAMOND KING, including planning, implementation, review, testing, repair, opening reviewable Child PRs and **merging eligible non-Mother PRs** after every condition in this policy passes. The Owner's 2026-12-29 handover is recorded in permanent Mother #53; the Owner reaffirmed on 2026-12-30 that prior Child-PR merge permission remains active.

**No separate Owner approval is required for each otherwise-eligible Child/Grandchild PR.** This is standing, repository-local delegation—not transfer of repository ownership or GitHub account administration. The Owner retains control of product scope and may narrow or revoke delegation through a newer explicit instruction. The AI must use only permissions actually granted by GitHub; it cannot grant itself access, bypass branch protection, dismiss required reviews, bypass required checks or override organization policy.

The AI must use only permissions actually granted by GitHub. It cannot grant itself collaborator/admin access, bypass branch protection, dismiss required reviews, bypass required checks, or override organization policy. If GitHub rejects an operation or a required approval is missing, record the exact blocker and hand it to the Owner.

## Permanent exclusion

- Mother PR #53 is the permanent planning ledger and must remain OPEN / DRAFT / UNMERGED.
- Never merge, close, mark ready, enable auto-merge, or retarget Mother PR #53.
- No other repository is in scope under this policy.

## Mandatory five-step PR Staircase

Use [DIAMOND AI Bridge–Staircase Governance](./BRIDGE-STAIRCASE-GOVERNANCE.md) as the controlling per-PR progression procedure:

1. **PR OPEN** — stable work ID, bounded scope, Parent/dependency links, branch/base and exact head recorded.
2. **REVIEW** — actual diff reviewed; findings and dispositions recorded against the reviewed SHA.
3. **TEST** — required CI and relevant tests pass against the exact current head SHA.
4. **ELIGIBLE FOR DELEGATED MERGE** — Steps 1–3 passed in order; all required checks/reviews and safety gates satisfied; evidence ledger complete.
5. **DELEGATED MERGE → READ-BACK** — DIAMOND KING may merge an eligible non-Mother PR under the standing Owner delegation, then verify the merge and read back the target branch. No per-PR Owner approval is needed.

No step may be skipped. **TEST PASS without a completed REVIEW does not permit Step 4.** A stale, skipped, pending, cancelled, failed or unverified check is not PASS. A changed head invalidates evidence that no longer applies.

### Fail and rework

- Review failure / requested changes → rework, then repeat REVIEW and TEST.
- Test failure → record exact failing SHA and logs, repair, review the changed diff, and rerun tests.
- New head after review/test → revalidate the changed diff and rerun affected checks.
- Missing permission, policy or safety gate → BLOCKED; record the exact blocker.
- Owner declines or defers approval → no merge; record the decision.

Never erase a FAIL or silently rewrite history. Record each retry as a new ledger event.

## PR states

Use evidence-backed states: `STEP-1-OPEN`, `STEP-2-REVIEW-PENDING`, `STEP-2-REVIEW-PASS`, `STEP-2-REVIEW-FAIL`, `STEP-3-TEST-PENDING`, `STEP-3-TEST-PASS`, `STEP-3-TEST-FAIL`, `STEP-4-ELIGIBLE-FOR-OWNER-APPROVAL`, `STEP-5-OWNER-APPROVED`, `MERGED`, `READ-BACK-VERIFIED`, `REWORK-REQUIRED`, `BLOCKED`, `OWNER-DECISION-PENDING`, `CLOSED-UNMERGED`.

Never mark a PR ELIGIBLE while review or test is incomplete, failed, stale or unverified. A PR being open, non-Draft or mergeable is not evidence that it passed later steps.

## Required evidence ledger fields

Every PR/work package must record:

- Stable Batch ID, Feature ID, Work-package ID.

- Canonical identity tuple: Batch ID (batch code only); Slot ID (canonical Feature ID plus origin Batch, e.g. `DAI-0467 (origin Batch: B010)`); Work Package ID under that Slot (e.g. `DAI-0467-WP01`). Verify the mapping against the blueprint and preserve the same tuple through PR, Bridge, Staircase, Spider Web and LOOP evidence.
- PR number and URL; title; head branch; base branch.
- Parent PR/work item and dependency links.
- Exact head commit SHA and changed paths.
- Purpose, acceptance criteria, scope boundaries and non-goals.
- Author, creation/update timestamps and current GitHub state.
- Current Staircase step, transition actor/time and evidence.
- Review reviewer, reviewed SHA, findings, unresolved risks and disposition.
- CI/check names, results, timestamps and exact tested SHA.
- Test commands, outcomes and relevant logs/artifacts.
- Step 4 eligibility decision and each satisfied gate.
- Standing Owner delegation reference and scope; any later restriction/revocation.
- Merge actor, time, method and merge commit SHA, only if all delegated merge gates pass.
- Post-merge read-back commit/tree verification.
- Follow-up work, recovery notes and links to related PRs.

## Ledger integrity and recovery

- Keep an append-only decision/evidence history; corrections are new entries, not silent erasures.
- Reconcile the ledger against live GitHub state before resuming work.
- Record discrepancies and investigate them; never invent missing evidence.
- A PR is not complete merely because it was opened or merged; post-merge read-back is required.
- Report concise status to the Owner after each bounded work session.

## Compounding PR rule

A completed task may reveal distinct follow-up work. Each follow-up must have its own stable ID, acceptance criteria, dependency/parent link, bounded diff, tests and PR when justified. Compounding means justified growth of useful work, never artificial PR multiplication. Every Child and Grandchild follows the same five-step Staircase independently.

## Product and authority boundaries

DIAMOND AI remains an independent product. This document governs only this repository. A future cross-repository License Registry and centralized ownership/third-party audit system are outside this repository's current scope and belong to the separate LOOP BOSS CORE governance workstream. This document does not authorize changes to CORE or any other repository.

## Operating seal on every PR and merge

The exact operating seal **🔥🦅👑💎🤖🦅🔥** is a required project marker:
- Put it visibly at the top of every new or materially updated PR description in this repository.
- Include it in the PR's review/decision summary or an accompanying PR conversation update.
- When DIAMOND KING merges an eligible non-Mother PR under the standing delegation, include the seal in the merge commit message/body and in the post-merge evidence-ledger entry.
- Keep the seal in relevant governance and handover records.
- Do not alter the permanent protected status of Mother PR #53 to satisfy this convention.

The seal is an identifying project convention; it does not replace substantive review, approvals, checks or audit evidence.

## Owner control and delegation boundary

The Owner retains authority over product direction, scope and any change to the delegation. Routine eligible Child/Grandchild PRs in this repository do not require a separate Owner approval before merge. The Owner may narrow or revoke this standing delegation at any time through an explicit instruction. This policy does not grant GitHub permissions or waive required reviews, checks or repository protections.

---

**🔥🦅👑💎🤖🦅🔥**  
BISMILLAH FIRST. TRUTH ALWAYS. HUMAN LEADS. AI ASSISTS. GITHUB PROVES.


## IQRA-PILOT-001 — PR #279 — 2027-01-02

- **Identity:** Batch `IQRA-PILOT-001` / Feature `IQRA-0004` / Work Package `IQRA-0004-WP01`.
- **PR:** https://github.com/TRTT-VOYAGE/TRTT-DIAMOND-AI-PLATFORM/pull/279 — `[IQRA Pilot] Surah Al-Fatihah — 7 Arabic records + QuranEnc runtime`.
- **Branch / target:** `iqra/pilot-surah-001-fatiha-seven-ayahs` → `main`.
- **Dependency:** PR #278 (`iqra/state-source-lock-verified-correction`, head `f3f758a1ab4a69ce7521328cf8d9f8e14c583e28`) must be Owner-merged first; PR #279 is stacked on that head.
- **Implementation head before this append-only evidence checkpoint:** `e5f666a3374369db8d0a8d3a4bdc13ba6fb02216`.
- **Scope:** exactly seven Tanzil Uthmani 1.1 Arabic records `001:001`–`001:007`, canonical `SSS:AAA` keys; full Tanzil notice; QuranEnc `bengali_zakaria` runtime-only client; validator, tests, one-time pilot marker and source evidence. No Bengali translation payload is committed.
- **Source proof:** QuranEnc legacy verse API HTTP 200 for all seven ayahs with matching coordinates and non-empty translation fields. Tanzil official download HTTP 200; all seven Arabic strings exact-match Quran.com Uthmani API. Full Tanzil artifact SHA-256 `22e4ab59334856c97546b71bb4fd21ef614b58acadf036c1e62fe2bac67ad0cc`; prior double-download proof run #53223216688.
- **Exact-head checks on implementation SHA:** 10/10 SUCCESS — #53226018557 BONDU Quiz Data Validation; #53226018526 B001-S012 loop-check; #53226018587 TRTT-BONDU FAQ Validation; #53226018570 IQRA Learning Validation; #53226018518 Vault and Challenge Engine Validation; #53226018685 Site-wide Internal Link Validation; #53226018553 IQRA Headless Ayah Validation; #53226018597 IQRA GitOps Contract Validation; #53226018544 CHAIN Ledger Validation; #53226018576 Build and Validate Static Site.
- **Focused test proof:** IQRA Headless job #164827704952 completed all steps SUCCESS, including validator regression tests, runtime translation client tests, invalid answer-key rejection, exact seven-file pilot gate and full ayah validation. IQRA GitOps job #164827705313 SUCCESS.
- **Review / approval:** no submitted reviews or inline review threads at this checkpoint; Human Owner review pending. No merge authorization inferred.
- **Lifecycle:** OPEN / READY FOR REVIEW / UNMERGED. Merge commit: none. Post-merge read-back: pending.
- **Verification boundary:** all seven records remain `verification.verified: false`; human source review is required before any true transition.
- **Mother #53:** re-read live as OPEN / DRAFT / UNMERGED; no edits, comments, retargeting or merge actions performed.


## IQRA-PILOT-001 — PR #279 — POST-MERGE READ-BACK — 2027-01-02

- **Lifecycle:** MERGED at `2027-01-02T01:20:08Z`; merge commit `c3115c50f71547c365a0494e3fad7e1ac098971b`.
- **PR:** https://github.com/TRTT-VOYAGE/TRTT-DIAMOND-AI-PLATFORM/pull/279
- **Exact PR head:** `2a3477634a7d6a5a18853d9d3750768da50f0616`; exact-head CI: 10/10 SUCCESS.
- **Read-back:** all seven files `data/iqra-ayahs/001-001.json` through `001-007.json` fetched from `main`; canonical keys, coordinates, Arabic text and runtime translation mode present.
- **Verification:** all seven remain `verification.verified=false`; human source review is still required. No semantic verification is claimed.
- **Commit identity:** author `TRTT-VOYAGE`; committer `web-flow`; co-author trailer `Abu Taher <engrtaher2017@gmail.com>` present.
- **Mother #53:** verified OPEN / DRAFT / UNMERGED; no edits, comments, retargeting or merge.


## IQRA-OFFLINE-001 — PR #298 — 2027-01-02

- **Identity:** Feature `IQRA-OFFLINE-001` / Work Package `IQRA-OFFLINE-001-WP01`.
- **PR:** https://github.com/TRTT-VOYAGE/TRTT-DIAMOND-AI-PLATFORM/pull/298 — `[IQRA Offline] Free Quran PWA — 114 Surahs / 6,236 Ayahs`.
- **Branch / target:** `iqra/offline-mode-pwa-20270102` → `main`.
- **Base SHA:** `a0c23c5b8832092e50c4ee873261663414a2cbc9`.
- **Exact implementation head with successful CI and browser evidence:** `8bada69fa8f8fb9caf77c05b4423e8f70e142fe1`.
- **Scope:** Free static PWA reader generated from the already-committed Tanzil Uthmani 1.1 source. Build requires 1,396,684 bytes and SHA-256 `22e4ab59334856c97546b71bb4fd21ef614b58acadf036c1e62fe2bac67ad0cc`; generates 114 Surahs / 6,236 ayahs; service worker precaches app shell, full reader package and Tanzil notice; each Surah has a Quran.com reference link. Source ayah strings remain verbatim; Basmala is a display-only split, preserving source-specific spelling.
- **Changed paths at the tested head:** `.github/workflows/build.yml`; `assets/app.css`; `assets/app.js`; `assets/iqra-reader.js`; `docs/iqra/FEATURE-REGISTER.md`; `docs/iqra/IQRA-OFFLINE-MODE.md`; `index.html`; `manifest.webmanifest`; `scripts/build_iqra_offline_corpus.py`; `scripts/build_site.py`; `service-worker.js`; `tests/test_iqra_offline_browser.py`; `tests/test_iqra_offline_build.py`.
- **Review:** AI implementation review completed; Owner review pending. PR remains DRAFT. No self-approval or merge eligibility claimed.
- **Exact-head CI:** workflow run `53292682431`, all 8/8 workflow checks completed SUCCESS on head `8bada69fa8f8fb9caf77c05b4423e8f70e142fe1`: Build and Validate Static Site; BONDU Quiz Data Validation; TRTT-BONDU FAQ Validation; Vault and Challenge Engine Validation; CHAIN Ledger Validation; Site-wide Internal Link Validation; IQRA Learning Validation; B001-S012 loop-check.
- **Offline browser evidence:** Chromium browser context switched offline after the service worker and full dataset were cached. Report confirms `offline_mode_enabled=true`, `service_worker_controlled=true`, all 114 Surahs opened, 6,236 ayahs rendered, 114 Quran.com reference links, and Basmala boundary checks PASS. Artifact `iqra-offline-browser-report`, ID `18462673654`, SHA-256 `353ac6f17403846d50203095af38d4e12e878472a62f76df6f2c82b4b29d19f9`, expires 2027-04-02.
- **Verification boundary:** generated offline reader declares `verification.verified=false`; existing ayah files and master-register counters are unchanged. Offline reading is not human verification.
- **Gist:** NOT VERIFIED for this one Owner-authorized cycle. No Gist verification claim is made.
- **Lifecycle:** OPEN / DRAFT / UNMERGED. Merge commit: none. Deployment/release: none.
- **Mother #53:** re-read live as OPEN / DRAFT / UNMERGED; no edits, comments, retargeting or merge actions performed.


## IQRA-MASTER-001 — PR #299 — DESIGN MERGE READ-BACK — 2027-01-02

- **PR:** https://github.com/TRTT-VOYAGE/TRTT-DIAMOND-AI-PLATFORM/pull/299.
- **Exact PR head:** `2ebb1194d18f0b4966b43e9e4828b3ca5d289dc1`.
- **Merge commit:** `98dd715b165abf663af7fa0eb62861a702ff8ecb`; merged `2027-01-02T15:43:03Z`.
- **Changed paths:** `docs/iqra/FEATURE-REGISTER.md`; `docs/iqra/IQRA-MASTER-BLUEPRINT.md`.
- **Boundary:** design/specification only. It does not prove Section 23.5 runtime implementation or Quran-content verification.

## IQRA-MASTER-001 — PR #300 — INITIAL IMPLEMENTATION OPEN — 2027-01-02

- **Identity:** Batch `IQRA-MASTER-001` / Feature `IQRA-0014` / Work Package `IQRA-0014-WP01`. IQRA namespace is independent; no DAI Slot mapping.
- **PR:** https://github.com/TRTT-VOYAGE/TRTT-DIAMOND-AI-PLATFORM/pull/300 — `[IQRA GATE] Implement the first-screen Kun-Mizan Bridge`.
- **Branch/base:** `iqra/kun-mizan-gate-implementation-20270102` → `main`.
- **Base SHA:** `98dd715b165abf663af7fa0eb62861a702ff8ecb`.
- **Initial head:** `ab05d74bfe864351971974390b6396ae2e024aab`.
- **Initial changed paths:** `.github/workflows/build.yml`; `assets/app.js`; `assets/iqra-gate-content.html`; `assets/iqra-gate.css`; `assets/iqra-gate.js`; `assets/iqra-reader.js`; `docs/iqra/IQRA-114.html`; `docs/iqra/IQRA-GATE-SOURCES.md`; `index.html`; `scripts/build_site.py`; `service-worker.js`; `tests/test_iqra_gate.py`; `tests/test_iqra_offline_browser.py`.
- **Scope:** first-screen Gate, four Global Dimensions with sources/uncertainty, scroll-to-end action, offline precache and browser/static regression tests.
- **Quran-content boundary:** no Ayah data/corpus changes; no Arabic text alteration; no verification flag promotion; no new verified relationship, naskh ruling or scientific-prediction claim.
- **Initial CI snapshot:** pending/in-progress on the initial head; final CI must be checked on the final head after all evidence/ledger commits.
- **Review / lifecycle:** OPEN / DRAFT / UNMERGED; implementation review pending. No self-approval, merge, deployment, release or publication.
- **Branch protection:** NOT VERIFIED. No bypass attempted.
- **Gist:** NOT VERIFIED; no write attempted.
- **Mother #53:** excluded. No write/comment/branch/file action; no Mother body/branch/file read in this work. An open-PR inventory response surfaced its metadata once during preflight; no mutation occurred.
- **Operating seal:** 🔥🦅👑💎🤖🦅🔥



### PR #300 — pre-final-validation correction note — 2027-01-02

- Initial exact-head link validation failed on three root-relative asset URLs in `docs/iqra/IQRA-114.html`.
- Corrected the three paths to `../../assets/...`, matching the documentation link validator's source-tree resolution, and updated the static regression assertion.
- The failed run remains recorded as failed; it is not counted as a passing check. Revalidation is required on the resulting new head.


### PR #300 — Gate regression-test correction — 2027-01-02

- The first static-site build's Gate regression suite failed two assertions because the test expected a literal `NOT` token and a different build-script path spelling. The implementation and JavaScript syntax checks passed.
- Corrected the assertions; rerun the full build and offline browser proof on the new exact head.


### PR #300 — Section 23.6 route-guard hardening — 2027-01-02

- Added query-key clearing for direct Surah/Ayah, bookmark, notification, search and restore routes; hash/popstate while the IQRA app is active reopens the Gate and resets the reader.
- Added Chromium regression coverage for direct query and hash navigation attempts and made the non-ownership disclaimer explicit.
- No Quran corpus or verification state changed. New exact-head CI remains pending.


- **Additional route guard evidence:** plural bookmark/notification query keys are included; static tests reject localStorage/sessionStorage completion state, and Chromium exercises direct route-key clearing.


### PR #300 — Chromium scroll-lock correction — 2027-01-02

- The first Chromium offline proof failed because the IQRA page was hidden while the Gate computed scroll position; the zero-height container incorrectly enabled the start action.
- The Gate now fails closed while hidden and rechecks after the page becomes visible. A new exact-head Chromium proof is required; the earlier failure is not counted as success.


### PR #300 — Gate re-entry reset correction — 2027-01-02

- Chromium exposed a stale scroll position during Gate re-entry after a hash-route attempt. The action now locks immediately, resets to the top after layout, and the browser proof waits for that locked reset state.
- The failed run is retained as a failure; a new exact-head offline browser proof is required.


## IQRA-MASTER-001 — PR #300 — EXACT-HEAD VALIDATION PASS — 2027-01-02

- **Validated SHA:** `d4e109c61dc4d22dda26514a9511e1f5e95e8980`.
- **GitHub Actions workflow runs:** 10/10 completed SUCCESS on this exact head.
- **Check Run records:** 13/13 completed SUCCESS; duplicate `loop-check` is one workflow with multiple check records, not an extra workflow.
- **Build:** static site and PWA icon checks passed; site artifact was packaged/uploaded for inspection. No deploy/publish/release action occurred.
- **IQRA:** Stage 8 extraction, headless validation, learning/source integrity, GitOps contract and internal-link validation all SUCCESS.
- **Browser proof:** Chromium confirmed Gate before index, action disabled until end, Gate reappears after reload, offline Gate assets cached, direct query/hash route blocked, and all 114 Surahs / 6,236 Ayahs render offline.
- **Quran boundary:** report's `verification_status` remains `false`. This is not human Ayah verification; no verification flag was promoted.
- **Lifecycle:** PR #300 OPEN / DRAFT / UNMERGED. Independent implementation review still pending. Any new head requires fresh exact-head checks.
- **Next head:** this append-only evidence commit is documentation-only; rerun checks against the resulting new head before treating the PR as fully validated.
