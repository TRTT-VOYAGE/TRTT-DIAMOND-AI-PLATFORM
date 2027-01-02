from __future__ import annotations

import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class IqraGateTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.gate = (ROOT / "assets/iqra-gate-content.html").read_text(encoding="utf-8")
        cls.script = (ROOT / "assets/iqra-gate.js").read_text(encoding="utf-8")
        cls.app = (ROOT / "assets/app.js").read_text(encoding="utf-8")
        cls.reader = (ROOT / "assets/iqra-reader.js").read_text(encoding="utf-8")
        cls.index = (ROOT / "index.html").read_text(encoding="utf-8")
        cls.catalogue = (ROOT / "docs/iqra/IQRA-114.html").read_text(encoding="utf-8")
        cls.sources = (ROOT / "docs/iqra/IQRA-GATE-SOURCES.md").read_text(encoding="utf-8")
        cls.worker = (ROOT / "service-worker.js").read_text(encoding="utf-8")

    def test_all_four_global_dimensions_are_present(self):
        for heading in (
            "ওহীর ইতিহাস ও অবতরণের স্থান",
            "নাসিখ-মানসুখ",
            "আয়াত-আয়াত সংযোগ জাল",
            "বিজ্ঞান ও বাস্তব ব্যবহার",
        ):
            with self.subTest(heading=heading):
                self.assertIn(heading, self.gate)
                self.assertIn(heading, self.sources)

    def test_adab_and_exact_owner_attribution_are_present(self):
        self.assertIn("আল্লাহর প্রতি সম্মান ও কুরআনের আদব", self.gate)
        self.assertIn("কুরআনের আরবি মূল পাঠ হুবহু সংরক্ষণ করুন", self.gate)
        self.assertIn(
            "কুরআনের ইতিহাস, সম্মান ও আদবের এই দরজাটি TRTTVOYAGE-এর পক্ষ থেকে বিনয়ের সঙ্গে উপস্থাপন করা হয়েছে। "
            "এটি কোনো ধর্মীয় কর্তৃত্ব বা আলেমদের বিকল্প দাবি করে না; কুরআনের প্রতি সম্মান রেখে শেখার একটি সহায়ক প্রবেশপথ মাত্র।",
            self.gate,
        )

    def test_exact_start_action_is_locked_until_end(self):
        self.assertIn("বিসমিল্লাহ, পড়া শুরু করি", self.gate)
        self.assertRegex(self.gate, r'data-iqra-gate-start disabled')
        self.assertIn("scrollTop + scrollArea.clientHeight >= scrollArea.scrollHeight - 3", self.script)
        self.assertIn("scrollArea.clientHeight === 0", self.script)
        self.assertIn("requestAnimationFrame", self.script)
        self.assertIn("startButton.disabled = true;", self.script)
        self.assertIn("if (!loaded || startButton?.disabled) return;", self.script)

    def test_gate_is_the_first_iqra_destination_in_app(self):
        gate_pos = self.index.index("data-iqra-gate-mount")
        reader_pos = self.index.index('id="iqra-reader-workspace"')
        self.assertLess(gate_pos, reader_pos)
        self.assertRegex(self.index[reader_pos:reader_pos + 180], r"hidden")
        self.assertIn("assets/iqra-gate.js", self.index)
        self.assertIn("assets/iqra-gate.css", self.index)
        self.assertIn("iqra:gate:open", self.app)
        self.assertIn("hashchange", self.script)
        self.assertIn("popstate", self.script)
        self.assertIn("bookmark", self.script)
        self.assertIn("notification", self.script)
        self.assertIn("bookmarks", self.script)
        self.assertIn("notifications", self.script)
        self.assertNotIn("localStorage", self.script)
        self.assertNotIn("sessionStorage", self.script)
        self.assertNotIn("if(name==='iqra')window.dispatchEvent(new Event('iqra:open'))", self.app)

    def test_reader_cannot_auto_open_and_resets_to_surah_index(self):
        self.assertIn('window.addEventListener("iqra:open", openReader);', self.reader)
        self.assertIn('window.addEventListener("iqra:reset", resetReader);', self.reader)
        self.assertIn('$("#iqra-reader-content").hidden = true;', self.reader)
        self.assertNotIn('if (document.querySelector("#page-iqra")?.classList.contains("active")) openReader();', self.reader)

    def test_direct_surah_catalogue_is_gated_and_retains_all_114_rows(self):
        mount = self.catalogue.index("data-iqra-gate-mount")
        catalogue = self.catalogue.index('id="iqra-catalogue"')
        self.assertLess(mount, catalogue)
        self.assertRegex(self.catalogue[catalogue:catalogue + 180], r"hidden")
        self.assertIn("data-iqra-gated-content", self.catalogue)
        self.assertIn("../../assets/iqra-gate.js", self.catalogue)
        self.assertEqual(len(re.findall(r'data-surah="\d+"', self.catalogue)), 114)

    def test_gate_content_has_sources_and_explicit_uncertainty(self):
        for url in (
            "https://sunnah.com/bukhari:3",
            "https://sunnah.com/bukhari:4986",
            "https://sunnah.com/bukhari:4987",
            "https://research.kuleuven.be/portal/en/project/3H120588",
            "https://journals.alqasimia.ac.ae/index.php/ssis/en/article/view/375",
            "https://www.cambridge.org/core/elements/abs/islam-and-pseudoscience/D233C9A3D11F1B04398BDE94E006E313",
        ):
            with self.subTest(url=url):
                self.assertIn(url, self.gate)
                self.assertIn(url, self.sources)
        self.assertIn("নির্ভরযোগ্য প্রমাণ পাওয়া যায়নি", self.gate)
        self.assertIn("unverified", self.sources.lower())
        self.assertIn("No Ayah-to-Ayah edge is declared verified", self.sources)

    def test_gate_assets_are_precached_for_offline_first_open(self):
        for asset in (
            "./assets/iqra-gate.css",
            "./assets/iqra-gate.js",
            "./assets/iqra-gate-content.html",
        ):
            with self.subTest(asset=asset):
                self.assertIn(asset, self.worker)

    def test_site_build_checks_gate_assets_and_regressions(self):
        build = (ROOT / "scripts/build_site.py").read_text(encoding="utf-8")
        workflow = (ROOT / ".github/workflows/build.yml").read_text(encoding="utf-8")
        self.assertIn("iqra-gate.js", build)
        self.assertIn("IQRA Gate content exists", build)
        self.assertIn("test_iqra_gate.py", build)
        self.assertIn("node --check assets/iqra-gate.js", workflow)

    def test_gate_does_not_change_quran_verification_or_corpus(self):
        self.assertNotIn("verified=true", self.gate.lower())
        self.assertIn("data/iqra-ayahs/", self.sources)
        self.assertIn("verification.verified", self.sources)


if __name__ == "__main__":
    unittest.main()
