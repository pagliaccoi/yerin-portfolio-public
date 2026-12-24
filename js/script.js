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
