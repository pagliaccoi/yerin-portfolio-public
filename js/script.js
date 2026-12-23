/* Small interaction layer. HTML links work even without JavaScript. */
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
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
    window.matchMedia("(min-width: 761px)").addEventListener("change", (e) => {
      if (e.matches) closeMenu();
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
    dialogImage.removeAttribute("src");
    priorFocus?.focus();
  });
});
