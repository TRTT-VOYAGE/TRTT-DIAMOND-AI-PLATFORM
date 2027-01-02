(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const state = { corpus: null, currentSurah: null };
  let offlineReady = false;
  const status = $("#iqra-offline-status");
  const list = $("#iqra-surah-list");
  const search = $("#iqra-surah-search");
  function setStatus() {
    const offline = !navigator.onLine;
    status.classList.toggle("offline", offline);
    status.classList.toggle("online", !offline);
    status.textContent = offline ? "অফলাইন মোড · সংরক্ষিত কুরআন থেকে পড়ছেন"
      : (offlineReady ? "অনলাইন · সম্পূর্ণ অফলাইন প্যাকেজ সংরক্ষিত" : "অনলাইন · অফলাইন প্যাকেজ সংরক্ষণ হচ্ছে");
  }
  async function loadCorpus() {
    if (state.corpus) return state.corpus;
    const response = await fetch("./iqra-reader.json");
    if (!response.ok) throw new Error("Offline Quran package could not be loaded.");
    const corpus = await response.json();
    if (corpus.total_surahs !== 114 || corpus.total_ayahs !== 6236 ||
        corpus.surahs?.length !== 114 ||
        corpus.surahs.reduce((sum, surah) => sum + surah.ayah_count, 0) !== 6236) {
      throw new Error("Offline Quran package failed its 114 / 6,236 integrity gate.");
    }
    state.corpus = corpus;
    window.__IQRA_SURAH_COUNTS__ = corpus.surahs.map((surah) => surah.ayah_count);
    window.__IQRA_OFFLINE_STATE__ = {
      sourceSha256: corpus.source.sha256, totalSurahs: corpus.total_surahs,
      totalAyahs: corpus.total_ayahs, verified: corpus.verification.verified
    };
    return corpus;
  }
  function renderList() {
    if (!state.corpus) return;
    const term = (search.value || "").trim().toLowerCase();
    list.replaceChildren();
    for (const surah of state.corpus.surahs) {
      if (term && !String(surah.number).includes(term) && !surah.name.toLowerCase().includes(term)) continue;
      const row = document.createElement("div");
      row.className = "iqra-surah-row";
      row.dataset.surahRow = String(surah.number);
      if (state.currentSurah === surah.number) row.classList.add("active");
      const open = document.createElement("button");
      open.type = "button";
      open.className = "iqra-surah-open";
      open.dataset.surah = String(surah.number);
      const name = document.createElement("strong");
      name.textContent = String(surah.number).padStart(3, "0") + " · " + surah.name;
      const count = document.createElement("small");
      count.textContent = surah.ayah_count + " আয়াত";
      open.append(name, count);
      const reference = document.createElement("a");
      reference.className = "iqra-quran-ref";
      reference.href = "https://quran.com/" + surah.number;
      reference.target = "_blank";
      reference.rel = "noopener noreferrer";
      reference.textContent = "Read on Quran.com";
      reference.setAttribute("aria-label", surah.name + " — Read on Quran.com");
      row.append(open, reference);
      list.append(row);
    }
  }
  function renderSurah(number) {
    const surah = state.corpus.surahs.find((item) => item.number === number);
    if (!surah) return;
    state.currentSurah = number;
    $("#iqra-reader-empty").hidden = true;
    $("#iqra-reader-content").hidden = false;
    $("#iqra-surah-number").textContent = "SURAH " + String(number).padStart(3, "0");
    $("#iqra-surah-title").textContent = surah.name;
    $("#iqra-quran-link").href = "https://quran.com/" + number;
    const basmala = $("#iqra-basmala");
    basmala.hidden = !surah.basmala_arabic;
    basmala.textContent = surah.basmala_arabic || "";
    const ayahs = $("#iqra-ayahs");
    ayahs.replaceChildren();
    for (const verse of surah.verses) {
      const item = document.createElement("div");
      item.className = "iqra-ayah";
      item.dataset.ayah = String(verse.ayah_number);
      item.lang = "ar";
      item.dir = "rtl";
      const text = document.createTextNode(verse.display_text_arabic);
      const marker = document.createElement("span");
      marker.className = "iqra-ayah-number";
      marker.textContent = String(verse.ayah_number);
      item.append(text, marker);
      ayahs.append(item);
    }
    renderList();
    window.__IQRA_OPENED_SURAH__ = number;
  }
  async function openReader() {
    try { await loadCorpus(); renderList(); setStatus(); }
    catch (error) { status.classList.add("offline"); status.textContent = error.message; }
  }
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-surah]");
    if (button) renderSurah(Number(button.dataset.surah));
  });
  search.addEventListener("input", renderList);
  window.addEventListener("iqra:open", openReader);
  window.addEventListener("online", setStatus);
  window.addEventListener("offline", setStatus);
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./service-worker.js")
      .then(() => navigator.serviceWorker.ready)
      .then(async () => {
        const cache = await caches.open("iqra-offline-v1");
        offlineReady = !!(await cache.match("./iqra-reader.json"));
        setStatus();
      })
      .catch(() => { status.textContent = "এই browser-এ offline caching চালু করা যায়নি।"; });
  }
  setStatus();
  function resetReader() {
    state.currentSurah = null;
    list.replaceChildren();
    search.value = "";
    $("#iqra-reader-empty").hidden = false;
    $("#iqra-reader-content").hidden = true;
    window.__IQRA_OPENED_SURAH__ = null;
  }
  window.addEventListener("iqra:reset", resetReader);

})();