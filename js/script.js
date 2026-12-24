/* Small interaction layer. HTML links work even without JavaScript. */
document.documentElement.classList.add("js-ready");
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  function closeMenu() {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  }
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("open", open);
    });
    nav
      .querySelectorAll("a")
      .forEach((a) => a.addEventListener("click", closeMenu));
    document.querySelector(".site-header .wordmark")?.addEventListener("click", closeMenu);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 761px)").addEventListener("change", (e) => {
      if (e.matches) closeMenu();
    });
  }
  // Select an opaque, high-contrast header surface based on the section
  // passing underneath it, sampling the outer page rather than cards/images.
  const header = document.querySelector(".site-header");
  if (header) {
    let frame = 0;
    const channel = (n) => {
      const s = n / 255;
      return s <= .04045 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4;
    };
    const surfaceAt = (x, y) => {
      for (const el of document.elementsFromPoint(x, y)) {
        if (el === header || header.contains(el) || el.closest(".skip-link")) continue;
        // At the outer edges, only full-width section surfaces are sampled.
        const color = getComputedStyle(el).backgroundColor;
        const values = color.match(/[\d.]+/g)?.map(Number);
        if (!values || values.length < 3 || (values.length === 4 && values[3] < .9)) continue;
        return .2126 * channel(values[0]) + .7152 * channel(values[1]) + .0722 * channel(values[2]);
      }
      return 1;
    };
    const updateHeader = () => {
      frame = 0;
      const scrolled = window.scrollY > 2;
      let dark = false;
      if (scrolled) {
        const rect = header.getBoundingClientRect();
        const y = Math.max(1, Math.min(window.innerHeight - 1, rect.top + rect.height / 2));
        const left = Math.max(2, rect.left + 4);
        const right = Math.min(window.innerWidth - 4, rect.right - 4);
        const a = surfaceAt(left, y);
        const b = surfaceAt(right, y);
        dark = (a + b) / 2 < .25;
      }
      const tone = dark ? "dark" : "light";
      if (header.dataset.tone !== tone) header.dataset.tone = tone;
      if (header.dataset.scrolled !== String(scrolled)) header.dataset.scrolled = String(scrolled);
    };
    const requestUpdate = () => { if (!frame) frame = requestAnimationFrame(updateHeader); };
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });
    window.addEventListener("pageshow", requestUpdate);
    window.addEventListener("load", requestUpdate, { once: true });
    updateHeader();
  }
  // Keep artboards as visual references. A native readable layout is available
  // at narrower widths, without JavaScript, or when text spacing is increased.
  const page = document.querySelector(".project-page");
  const readingToggle = page?.querySelector(".reading-toggle");
  if (page && readingToggle) {
    let userReading = false;
    let increasedSpacing = false;
    function syncReading() {
      const reading = userReading || increasedSpacing;
      page.classList.toggle("reading-mode", reading);
      readingToggle.setAttribute("aria-pressed", String(reading));
    }
    readingToggle.addEventListener("click", () => {
      if (increasedSpacing) return;
      userReading = !userReading;
      syncReading();
    });
    // The probe uses typography properties that a user's text-spacing
    // stylesheet can override. Observe real changes, not a specific tool.
    const probe = document.createElement("p");
    probe.className = "text-spacing-probe";
    probe.setAttribute("aria-hidden", "true");
    probe.textContent = "Reading preferences sample";
    page.append(probe);
    const checkSpacing = () => {
      const st = getComputedStyle(probe);
      const font = parseFloat(st.fontSize);
      const line = parseFloat(st.lineHeight);
      const letter = parseFloat(st.letterSpacing) || 0;
      const word = parseFloat(st.wordSpacing) || 0;
      increasedSpacing = line >= font * 1.45 ||
        letter >= font * 0.11 || word >= font * 0.15;
      syncReading();
      readingToggle.disabled = increasedSpacing;
      if (increasedSpacing) {
        readingToggle.setAttribute("aria-describedby", "reading-spacing-note");
        if (!page.querySelector("#reading-spacing-note")) {
          const note = document.createElement("span");
          note.id = "reading-spacing-note";
          note.className = "sr-only";
          note.textContent = "텍스트 간격 설정이 감지되어 읽기 편한 보기를 사용합니다.";
          readingToggle.after(note);
        }
      } else {
        readingToggle.setAttribute("aria-describedby", "reading-help");
      }
    };
    checkSpacing();
    if ("ResizeObserver" in window) new ResizeObserver(checkSpacing).observe(probe);
    new MutationObserver(checkSpacing).observe(document.head, {
      childList: true, subtree: true, characterData: true
    });
  }
  // Native reference boards scale proportionally. Mobile has a separate readable flow.
  const boards = [...document.querySelectorAll(".desktop-board")];
  function fit(board) {
    const w = board.getBoundingClientRect().width;
    if (w > 0) board.style.setProperty("--board-scale", String(w / 1920));
  }
  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver((entries) =>
      entries.forEach(({ target }) => fit(target)),
    );
    boards.forEach((b) => {
      fit(b);
      observer.observe(b);
    });
  } else {
    const fitAll = () => boards.forEach(fit);
    fitAll();
    window.addEventListener("resize", fitAll);
  }
  // Project evidence image enlargement with keyboard and focus restoration.
  const dialog = document.querySelector("#image-dialog");
  if (!dialog) return;
  const dialogImage = dialog.querySelector("img");
  const caption = dialog.querySelector(".dialog-caption");
  let priorFocus;
  function openImage(el) {
    if (!el || !el.src) return;
    priorFocus = document.activeElement;
    dialogImage.src = el.currentSrc || el.src;
    dialogImage.hidden = false;
    dialogImage.alt = el.alt || "프로젝트 상세 이미지";
    caption.textContent =
      el.alt ||
      el.closest("[data-name]")?.getAttribute("data-name") ||
      "프로젝트 자료";
    dialog.showModal();
    dialog.querySelector(".dialog-close").focus();
  }
  document.querySelectorAll(".zoom-media").forEach((button) => {
    button.addEventListener("click", () =>
      openImage(button.querySelector("img")),
    );
  });
  document
    .querySelectorAll(
      '.desktop-board [data-name*="원본 이미지"] img, .desktop-board [data-name*="Evidence /"] img',
    )
    .forEach((img) => {
      if (img.closest("a")) return;
      img.classList.remove("pointer-events-none");
      img.classList.add("image-zoomable");
      img.setAttribute("tabindex", "0");
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", (img.alt || "프로젝트 자료") + " 확대");
      img.addEventListener("click", () => openImage(img));
      img.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openImage(img);
        }
      });
    });
  dialog
    .querySelector(".dialog-close")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    dialogImage.hidden = true;
    dialogImage.src = dialogImage.dataset.zoomPlaceholder;
    priorFocus?.focus();
  });
});
