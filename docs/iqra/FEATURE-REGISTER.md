# IQRA Feature Register

**Namespace:** `IQRA` — independent of the DAI Feature/Slot namespace.
**Rule:** Each Surah corpus work receives its own stable IQRA Feature ID and Work Package ID. IDs are not DAI slots and must not be remapped into the 5,000-feature blueprint.

| Feature ID | Work Package | Surah / outcome | Batch | State |
|---|---|---|---|---|
| `IQRA-0001` | `IQRA-0001-WP01` | 114-Surah Journey inventory and progress accounting | Foundation | Existing |
| `IQRA-0002` | `IQRA-0002-WP01` | An-Nasr (110:001–003) complete ayah corpus | BATCH-003 | Merged #285; unverified |
| `IQRA-0003` | `IQRA-0003-WP01` | Al-Ikhlas (112:001–004) complete ayah corpus | BATCH-003 | Merged #285; unverified |
| `IQRA-0004` | `IQRA-0004-WP01` | Quraysh (106:001–004) complete ayah corpus | BATCH-003 | Merged #285; unverified |
| `IQRA-0005` | `IQRA-0005-WP01` | Al-Falaq (113:001–005) complete ayah corpus | BATCH-003 | Merged #285; unverified |

| `IQRA-0006` | `IQRA-0006-WP01` | Al-Qari'ah (101:001–101:011) complete ayah corpus | BATCH-004 | Merged #286; unverified |
| `IQRA-0007` | `IQRA-0007-WP01` | At-Takathur (102:001–102:008) complete ayah corpus | BATCH-004 | Merged #286; unverified |
| `IQRA-0008` | `IQRA-0008-WP01` | Al-Humazah (104:001–104:009) complete ayah corpus | BATCH-004 | Merged #286; unverified |
| `IQRA-0009` | `IQRA-0009-WP01` | Al-Fil (105:001–105:005) complete ayah corpus | BATCH-004 | Merged #286; unverified |
| `IQRA-0010` | `IQRA-0010-WP01` | Al-Ma'un (107:001–107:007) complete ayah corpus | BATCH-004 | Merged #286; unverified |
| `IQRA-0011` | `IQRA-0011-WP01` | Al-Kafirun (109:001–109:006) complete ayah corpus | BATCH-004 | Merged #286; unverified |
| `IQRA-0012` | `IQRA-0012-WP01` | Al-Masad (111:001–111:005) complete ayah corpus | BATCH-004 | Merged #286; unverified |
| `IQRA-0013` | `IQRA-0013-WP01` | An-Nas (114:001–114:006) complete ayah corpus | BATCH-004 | Merged #286; unverified |

PR-pending means records are proposed in an open review and are not merged, read, understood, or human-verified by that status. New ayah records start with `verified=false`; quiz questions remain deferred until human review.


| `IQRA-OFFLINE-001` | `IQRA-OFFLINE-001-WP01` | Free PWA reader: 114 Surahs / 6,236 Tanzil ayahs available offline | Offline Mode | PR #298 MERGED 2027-01-02; merge commit `dbcae4fd346e645625aee0e3b47ae9efcec10fdc`; verification false |

| `IQRA-0014` | `IQRA-0014-WP01` | IQRA — THE QURAN (4) + ONE AYAH (26): two-tier Quran-wide and per-Ayah study framework | `IQRA-MASTER-001` | PR #299 MERGED 2027-01-02; merge commit `98dd715b165abf663af7fa0eb62861a702ff8ecb` (design only; no Quran verification). PR #300 OPEN / DRAFT / UNMERGED (first Gate implementation). Mother #53 mirror remains NOT SYNCHRONIZED / DEFERRED (protected; no write/comment/branch/file action). |
