(() => {
  "use strict";

  const mount = document.querySelector("[data-iqra-gate-mount]");
  if (!mount) return;

  const gatedContent = document.querySelector("[data-iqra-gated-content]");
  const source = mount.dataset.iqraGateSource;
  const manualOpen = mount.hasAttribute("data-iqra-gate-manual-open");
  let gate = null;
  let scrollArea = null;
  let startButton = null;
  let status = null;
  let loaded = false;
  let openRequested = false;

  function clearDeepLink() {
    const url = new URL(window.location.href);
    let changed = Boolean(url.hash);
    url.hash = "";
    ["surah", "ayah", "bookmark", "bookmarks", "notification", "notifications", "restore", "restored", "search", "q"].forEach((key) => {
      if (url.searchParams.has(key)) {
        url.searchParams.delete(key);
        changed = true;
      }
    });
    if (changed) window.history.replaceState(null, "", url.pathname + url.search);
  }

  function isIqraAppActive() {
    return Boolean(document.querySelector("#page-iqra.active"));
  }

  function updateEndState() {
    if (!scrollArea || !startButton) return;
    if (scrollArea.clientHeight === 0) {
      startButton.disabled = true;
      if (status) status.textContent = "সম্পূর্ণ বিষয়বস্তুর শেষ পর্যন্ত স্ক্রল করলে শুরু করার বোতাম সক্রিয় হবে।";
      return;
    }
    const atEnd = scrollArea.scrollTop + scrollArea.clientHeight >= scrollArea.scrollHeight - 3;
    startButton.disabled = !atEnd;
    if (status) {
      status.textContent = atEnd
        ? "আপনি Gate-এর শেষ পর্যন্ত পৌঁছেছেন। এখন চাইলে ১১৪ সূরার সূচিতে যেতে পারেন।"
        : "সম্পূর্ণ বিষয়বস্তুর শেষ পর্যন্ত স্ক্রল করলে শুরু করার বোতাম সক্রিয় হবে।";
    }
  }

  function showGate() {
    openRequested = true;
    if (!loaded || !gate) return;
    startButton.disabled = true;
    if (gatedContent) gatedContent.hidden = true;
    gate.hidden = false;
    clearDeepLink();
    updateEndState();
    window.dispatchEvent(new Event("iqra:reset"));
    gate.querySelector("#iqra-gate-title")?.focus({ preventScroll: true });
    window.requestAnimationFrame(() => {
      scrollArea.scrollTop = 0;
      updateEndState();
      window.requestAnimationFrame(updateEndState);
    });
  }

  function startJourney() {
    updateEndState();
    if (!loaded || startButton?.disabled) return;
    gate.hidden = true;
    if (gatedContent) gatedContent.hidden = false;
    clearDeepLink();

    if (gatedContent?.matches("[data-iqra-reader-workspace]")) {
      window.dispatchEvent(new Event("iqra:open"));
      gatedContent.querySelector("#iqra-surah-search")?.focus({ preventScroll: true });
    } else {
      gatedContent?.querySelector("h1, h2, [data-iqra-index-focus]")?.focus({ preventScroll: true });
    }
  }

  async function loadGate() {
    try {
      if (!source) throw new Error("IQRA Gate content source is not configured.");
      const response = await fetch(source);
      if (!response.ok) throw new Error("IQRA Gate content could not be loaded.");
      const html = await response.text();
      mount.innerHTML = html;

      gate = mount.querySelector("[data-iqra-gate]");
      scrollArea = gate?.querySelector("[data-iqra-gate-scroll]");
      startButton = gate?.querySelector("[data-iqra-gate-start]");
      status = gate?.querySelector("[data-iqra-gate-status]");
      if (!gate || !scrollArea || !startButton || !gatedContent) {
        throw new Error("IQRA Gate is incomplete. Navigation remains locked.");
      }

      startButton.disabled = true;
      scrollArea.addEventListener("scroll", updateEndState, { passive: true });
      window.addEventListener("resize", updateEndState);
      startButton.addEventListener("click", startJourney);
      loaded = true;

      if (!manualOpen || openRequested) showGate();
      else {
        gate.hidden = true;
        updateEndState();
      }
    } catch (error) {
      mount.innerHTML = '<div class="iqra-gate-error" role="alert"><strong>IQRA Gate লোড করা যায়নি।</strong><p>নিরাপত্তার জন্য সূরা ও আয়াতের সূচি বন্ধ রাখা হয়েছে। অনলাইন/অফলাইন সংযোগ যাচাই করে আবার চেষ্টা করুন।</p></div>';
      if (gatedContent) gatedContent.hidden = true;
      console.error("IQRA Gate fail-closed:", error);
    }
  }

  window.addEventListener("iqra:gate:open", showGate);
  window.addEventListener("hashchange", () => { if (isIqraAppActive()) showGate(); });
  window.addEventListener("popstate", () => { if (isIqraAppActive()) showGate(); });
  loadGate();
})();
