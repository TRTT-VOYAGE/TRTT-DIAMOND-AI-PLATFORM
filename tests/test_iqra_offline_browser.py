from __future__ import annotations
import json, socket, subprocess, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
REPORT = ROOT / "reports" / "iqra-offline-browser-report.json"


def pass_iqra_gate(page):
    page.locator("[data-iqra-gate]").wait_for(state="visible")
    page.wait_for_function("""() => { const s = document.querySelector("[data-iqra-gate-scroll]"); const b = document.querySelector("[data-iqra-gate-start]"); return !!s && s.scrollTop === 0 && !!b && b.disabled; }""")
    if not page.locator("#iqra-reader-workspace").is_hidden():
        raise AssertionError("Reader/index became visible before the Gate was completed")
    button = page.locator("[data-iqra-gate-start]")
    if not button.is_disabled():
        raise AssertionError("Gate start action was enabled before the end was reached")
    page.locator("[data-iqra-gate-scroll]").evaluate("(el) => { el.scrollTop = el.scrollHeight; }")
    page.wait_for_function("() => { const b = document.querySelector('[data-iqra-gate-start]'); return !!b && !b.disabled; }")
    button.click()
    page.locator("#iqra-surah-list button[data-surah='1']").wait_for()
    if not page.locator("[data-iqra-gate]").is_hidden():
        raise AssertionError("Gate remained visible after the user activated the final action")

def free_port():
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        return sock.getsockname()[1]

def main():
    if not (DIST / "iqra-reader.json").is_file():
        raise SystemExit("FAIL: run scripts/build_site.py before offline browser test")
    port = free_port()
    server = subprocess.Popen([sys.executable, "-m", "http.server", str(port), "--directory", str(DIST)],
                              cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    report = {
        "test": "IQRA offline PWA browser proof", "browser": "Chromium",
        "server": "local static HTTP", "offline_mode_enabled": False,
        "service_worker_controlled": False, "all_114_surahs_opened_offline": False,
        "gate_shown_before_index": False, "gate_locked_until_end": False,
        "gate_reopens_after_reload": False, "gate_available_offline": False,
        "gate_assets_cached_offline": False, "direct_deep_link_blocked": False,
        "surahs_opened_offline": 0, "ayahs_rendered_offline": 0,
        "quran_com_reference_links": 0, "tanzil_notice_cached_offline": False,
        "pwa_icons_cached_offline": False,
        "navigator_online_after_disconnect": None, "basmala_boundaries": "NOT TESTED",
        "source_sha256": None, "verification_status": "false; offline reading is not human verification"
    }
    try:
        for _ in range(50):
            try:
                with socket.create_connection(("127.0.0.1", port), timeout=0.2): break
            except OSError: time.sleep(0.1)
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(headless=True)
            context = browser.new_context(service_workers="allow")
            page = context.new_page()
            page.goto("http://127.0.0.1:" + str(port) + "/index.html?surah=1&ayah=1&bookmark=1&bookmarks=1&notification=1&notifications=1&search=1&restore=1", wait_until="networkidle")
            page.evaluate("() => navigator.serviceWorker.ready")
            page.reload(wait_until="networkidle")
            page.locator("[data-page='iqra']").click()
            page.locator("[data-iqra-gate]").wait_for(state="visible")
            report["gate_shown_before_index"] = page.locator("#iqra-reader-workspace").is_hidden()
            report["gate_locked_until_end"] = page.locator("[data-iqra-gate-start]").is_disabled()
            page.wait_for_function("() => location.search === ''")
            pass_iqra_gate(page)
            page.evaluate("() => { location.hash = 'surah=1&ayah=1'; }")
            page.locator("[data-iqra-gate]").wait_for(state="visible")
            page.wait_for_function("() => location.hash === ''")
            report["direct_deep_link_blocked"] = page.locator("#iqra-reader-workspace").is_hidden()
            pass_iqra_gate(page)
            page.locator("#iqra-surah-list button[data-surah='1']").click()
            page.locator("#iqra-reader-content").wait_for(state="visible")
            page.wait_for_function("() => !!navigator.serviceWorker.controller")
            page.wait_for_function("""async () => {
              const cache = await caches.open('iqra-offline-v1');
              return !!(await cache.match('./iqra-reader.json')) && !!(await cache.match('./TANZIL-NOTICE.md')) &&
                !!(await cache.match('./assets/iqra-gate.js')) && !!(await cache.match('./assets/iqra-gate.css')) &&
                !!(await cache.match('./assets/iqra-gate-content.html')) &&
                !!(await cache.match('./assets/icons/iqra-icon-192.svg')) &&
                !!(await cache.match('./assets/icons/iqra-icon-512.svg'));
            }""")
            context.set_offline(True)
            report["offline_mode_enabled"] = True
            report["navigator_online_after_disconnect"] = page.evaluate("() => navigator.onLine")
            if report["navigator_online_after_disconnect"] is not False:
                raise AssertionError("Browser did not report an offline network state")
            page.reload(wait_until="domcontentloaded")
            page.locator("[data-page='iqra']").click()
            page.locator("[data-iqra-gate]").wait_for(state="visible")
            report["gate_reopens_after_reload"] = True
            report["gate_available_offline"] = page.locator("[data-iqra-gate]").is_visible()
            report["gate_assets_cached_offline"] = page.evaluate("""async () => {
              const cache = await caches.open("iqra-offline-v1");
              return !!(await cache.match("./assets/iqra-gate.js")) && !!(await cache.match("./assets/iqra-gate.css")) &&
                !!(await cache.match("./assets/iqra-gate-content.html"));
            }""")
            pass_iqra_gate(page)
            page.locator("#iqra-surah-list button[data-surah]").first.wait_for()
            report["service_worker_controlled"] = page.evaluate("() => !!navigator.serviceWorker.controller")
            report["tanzil_notice_cached_offline"] = page.evaluate("""async () => {
              const cache = await caches.open("iqra-offline-v1");
              return !!(await cache.match("./TANZIL-NOTICE.md"));
            }""")
            report["pwa_icons_cached_offline"] = page.evaluate("""async () => {
              const cache = await caches.open("iqra-offline-v1");
              return !!(await cache.match("./assets/icons/iqra-icon-192.svg")) &&
                !!(await cache.match("./assets/icons/iqra-icon-512.svg"));
            }""")
            if not report["tanzil_notice_cached_offline"]:
                raise AssertionError("Tanzil copyright/licence notice was not available offline")
            if not report["pwa_icons_cached_offline"]:
                raise AssertionError("192px and 512px PWA icons were not available offline")
            state = page.evaluate("() => window.__IQRA_OFFLINE_STATE__")
            if not state or state["sourceSha256"] != "22e4ab59334856c97546b71bb4fd21ef614b58acadf036c1e62fe2bac67ad0cc":
                raise AssertionError("Offline page did not load the exact pinned Tanzil corpus")
            report["source_sha256"] = state["sourceSha256"]
            buttons = page.locator("#iqra-surah-list button[data-surah]")
            links = page.locator("#iqra-surah-list a.iqra-quran-ref")
            if buttons.count() != 114: raise AssertionError("Expected 114 Surahs, got " + str(buttons.count()))
            if links.count() != 114: raise AssertionError("Expected 114 Quran.com references, got " + str(links.count()))
            report["quran_com_reference_links"] = links.count()
            total_rendered = 0
            for number in range(1, 115):
                page.locator("#iqra-surah-list button[data-surah='" + str(number) + "']").click()
                count = page.locator("#iqra-ayahs .iqra-ayah").count()
                expected = page.evaluate("(n) => window.__IQRA_SURAH_COUNTS__[n - 1]", number)
                if count != expected: raise AssertionError("Surah " + str(number) + ": rendered " + str(count) + ", expected " + str(expected))
                if count <= 0: raise AssertionError("Surah " + str(number) + " did not open offline")
                total_rendered += count
                visible = not page.locator("#iqra-basmala").is_hidden()
                if number in (1, 9) and visible: raise AssertionError("Surah " + str(number) + " must not show separate Basmala")
                if number not in (1, 9) and not visible: raise AssertionError("Surah " + str(number) + " missing separate Basmala")
            if total_rendered != 6236: raise AssertionError("Expected 6,236 ayahs, got " + str(total_rendered))
            report["surahs_opened_offline"] = 114
            report["ayahs_rendered_offline"] = total_rendered
            report["all_114_surahs_opened_offline"] = True
            report["basmala_boundaries"] = "PASS: 1:1 remains the Basmala ayah; Surah 9 has no opening Basmala; other 112 Surahs show a separate Basmala line"
            browser.close()
    finally:
        server.terminate()
        server.wait(timeout=10)
        REPORT.parent.mkdir(parents=True, exist_ok=True)
        REPORT.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False, indent=2))
    if (not report["all_114_surahs_opened_offline"] or not report["service_worker_controlled"]
            or not report["gate_shown_before_index"] or not report["gate_locked_until_end"]
            or not report["gate_reopens_after_reload"] or not report["gate_available_offline"]
            or not report["gate_assets_cached_offline"] or not report["direct_deep_link_blocked"]):
        raise SystemExit("FAIL: offline browser proof incomplete")

if __name__ == "__main__": main()
