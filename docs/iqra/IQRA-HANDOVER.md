# IQRA — New Chat Handover


## Latest verified state — 2027-01-02

- PR #299 (Kun-Mizan / IQRA Master Blueprint design) is **MERGED**. Merge commit: `98dd715b165abf663af7fa0eb62861a702ff8ecb`. This is a design merge, not Gate runtime verification or Quran-content verification.
- PR #300 — [first-screen Kun-Mizan Gate](https://github.com/TRTT-VOYAGE/TRTT-DIAMOND-AI-PLATFORM/pull/300) — is **OPEN / DRAFT / UNMERGED** on `iqra/kun-mizan-gate-implementation-20270102`.
- Work identity: Batch `IQRA-MASTER-001` / Feature `IQRA-0014` / Work Package `IQRA-0014-WP01`; IQRA namespace remains independent of DAI Slots.
- The Gate presents the four Global Dimensions with sources and uncertainty labels. No Quran Ayah text/corpus or verification flag is changed.
- Exact-head CI and implementation review must be rechecked against the current PR head before any promotion or merge. No deployment/release is authorized.
- Gist read-back is NOT VERIFIED; no Gist write was attempted. Mother #53 remains excluded from the work.


## Read first
1. `IQRA.md` — initiative intent and boundaries.
2. `docs/iqra/GITOPS.md` — branch, PR, CI, merge and growth law.
3. `data/iqra-master-register.json` — 114-Surah ayah inventory and current counters.
4. `data/surahs.json` — pinned repository metadata source record.
5. `.github/workflows/iqra-headless-validation.yml`, `scripts/validate_iqra_ayahs.py`, `tests/test_iqra_ayah_validator.py`, `iqra_translation.py`, and `tests/test_iqra_translation.py`.
6. Inspect GitHub main SHA, open PRs, changed files, exact PR head SHAs, and workflow runs before acting.

## Current foundation sequence
- A — GitOps contract and this handover.
- B — fail-closed ayah validator and negative fixture proof.
- C — 114-Surah Master Register and consistency tests.
- Foundations A → B → C are already merged. The Owner delegated eligible non-Mother IQRA PR merges to DIAMOND KING / ChatGPT GPT-6, subject to exact-head CI, mergeability, scope, provenance, security, and review-thread gates.
- No ayah PR before all three are merged and read back from main.

## Ayah PR protocol
- Default: one PR = one complete Surah; short Surahs may be grouped in one PR when each Surah is complete. Partial-Surah imports are not allowed.
- Path: `data/iqra-ayahs/SSS-AAA.json`.
- Initial status is `verified=false`; never promote it automatically.
- Record exact source edition, source URL, canonical `SSS:AAA` key, Arabic text hash and runtime translation metadata. Do not store Bengali translation payloads in the repository. A source URL alone does not establish semantic correctness.
- Keep ambiguous or unreviewed content out of the verified count.
- Update the master register only from merged, reviewed ayah records; do not count open PRs or legacy quiz questions as verified ayahs.
- Growth stages count Surahs, not PRs: 1 → 2 → 4 → 8 → 16. Current authorized ceiling: eight complete Surahs (Stage 8 explicitly authorized by the Human Owner on 2027-01-02). Stage 4 / PR #285 is merged and read back at `f8b610c97375ac164bfcb407cb812f49ef890b94`. Stage 8 covers eight complete Surahs / 57 ayahs; the next 16-Surah stage requires a fresh Owner instruction.

## Current Stage 8 authorization
- An-Nas (114), Al-Masad (111), Al-Kafirun (109), Al-Ma'un (107), Al-Fil (105), Al-Humazah (104), At-Takathur (102), Al-Qari'ah (101).
- The runner must hash-check the pinned Tanzil Uthmani 1.1 download against `22e4ab59334856c97546b71bb4fd21ef614b58acadf036c1e62fe2bac67ad0cc` before extracting any ayah. Hash mismatch means stop and no records.
- PR #286 is MERGED and read back from main at `207bd72f6e14cf34aeebf2aa13209dd9ddf446d9`; exact head `246549daedde12f60e9cae5cc6b571ff304c5f40`.
- Exactly 57 Stage 8 records are in main, all `verified=false`; no quiz questions. Next 16-Surah stage requires fresh Owner instruction.

## Truth boundary
The assistant must not claim to have memorized, read, understood, or verified the entire Quran. Use versioned source data, source hashes, tests and human review. Code validation checks deterministic structure; it cannot certify tafsir, fiqh or theological interpretation.

## Permanent exclusion
Mother PR #53 remains untouched and Owner-controlled. Do not comment, edit, retarget, close, ready or merge it.

- **Stage 8 runner and merge result:** run `53276333369` verified the exact pinned Tanzil hash and generated 57 records; artifact `18456314987`. PR #286 merged at `207bd72f6e14cf34aeebf2aa13209dd9ddf446d9` and all 57 files were read back from main. They remain unverified.
