import { useEffect, useRef, useState, type HTMLAttributes } from "react";
import { rootPrefix, type Page } from "../../page-data";

const homeLabel = "YERIN PARK · 박예린 포트폴리오 홈";

export function SkipLink({ target }: { target: string }) {
  return (
    <a className="skip-link" href={target}>
      본문으로 건너뛰기
    </a>
  );
}

function luminance(n: number) {
  const x = n / 255;
  return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
}

function useAdaptiveHeader(header: React.RefObject<HTMLElement>) {
  const [tone, setTone] = useState<"light" | "dark">("light");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const el = header.current;
    if (!el) return;
    let frame = 0;
    function surfaceAt(x: number, y: number) {
      for (const node of document.elementsFromPoint(x, y)) {
        if (node === el || el!.contains(node) || node.closest(".skip-link"))
          continue;
        const values = getComputedStyle(node)
          .backgroundColor.match(/[\d.]+/g)
          ?.map(Number);
        if (
          !values ||
          values.length < 3 ||
          (values.length === 4 && values[3] < 0.9)
        )
          continue;
        return (
          0.2126 * luminance(values[0]) +
          0.7152 * luminance(values[1]) +
          0.0722 * luminance(values[2])
        );
      }
      return 1;
    }
    const update = () => {
      frame = 0;
      const nextScrolled = window.scrollY > 2;
      let dark = false;
      if (nextScrolled) {
        const rect = el.getBoundingClientRect();
        const y = Math.max(
          1,
          Math.min(window.innerHeight - 1, rect.top + rect.height / 2),
        );
        dark =
          (surfaceAt(Math.max(2, rect.left + 4), y) +
            surfaceAt(Math.min(window.innerWidth - 4, rect.right - 4), y)) /
            2 <
          0.25;
      }
      setTone(dark ? "dark" : "light");
      setScrolled(nextScrolled);
    };
    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });
    window.addEventListener("pageshow", requestUpdate);
    window.addEventListener("load", requestUpdate);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      window.removeEventListener("pageshow", requestUpdate);
      window.removeEventListener("load", requestUpdate);
    };
  }, [header]);
  return { tone, scrolled };
}

export function ResumeIcon() {
  return (
    <svg
      className="nav-resume-icon"
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M14.6667 4H10.6667V0L14.6667 4ZM9.33333 5.33333V0H1.33333V16H14.6667V5.33333H9.33333Z" />
    </svg>
  );
}
// Lucide Palette icon (ISC): assets/icons/LICENSE-lucide.txt.
export function PaletteIcon() {
  return (
    <svg
      className="nav-palette"
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
    </svg>
  );
}

// Figma: Portfolio / Header, Theme=Light | Dark (374:30154).
export function SiteHeader({ page }: { page: Page }) {
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const { tone, scrolled } = useAdaptiveHeader(header);
  const [open, setOpen] = useState(false);
  const prefix = rootPrefix(page);
  const home = page.id === "Home" ? "" : prefix + "index.html";
  const close = () => setOpen(false);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        button.current?.focus();
      }
    };
    const media = window.matchMedia("(min-width: 761px)");
    const change = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    document.addEventListener("keydown", key);
    media.addEventListener("change", change);
    return () => {
      document.removeEventListener("keydown", key);
      media.removeEventListener("change", change);
    };
  }, [open]);
  return (
    <header
      ref={header}
      className="site-header"
      data-tone={tone}
      data-scrolled={String(scrolled)}
    >
      <div className="container header-inner">
        <a
          className="wordmark"
          href={home + "#home"}
          aria-label={homeLabel}
          title="홈으로 이동"
          onClick={close}
        >
          <span className="nav-label">YERIN PARK</span>
        </a>
        <button
          ref={button}
          className="menu-toggle"
          type="button"
          aria-controls="primary-nav"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          Menu <span aria-hidden="true">≡</span>
        </button>
        <nav
          id="primary-nav"
          className={"primary-nav" + (open ? " open" : "")}
          aria-label="주 메뉴"
        >
          {(["Work", "About", "Skill"] as const).map((label) => (
            <a
              key={label}
              href={home + "#" + label.toLowerCase()}
              onClick={close}
            >
              <span className="nav-label">{label}</span>
            </a>
          ))}
          <a
            href={prefix + "pages/resume.html"}
            className="resume-link"
            aria-label="Resume (이력서)"
            title="Resume (이력서)"
            aria-current={page.id === "Resume" ? "page" : undefined}
            onClick={close}
          >
            <span className="nav-label">
              <ResumeIcon />
            </span>
          </a>
          <a
            href={prefix + "pages/design-system.html"}
            className="palette-link"
            aria-label="Design System (디자인 시스템)"
            title="Design System"
            aria-current={page.id === "DesignSystem" ? "page" : undefined}
            onClick={close}
          >
            <span className="nav-label">
              <PaletteIcon />
            </span>
          </a>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter({
  href,
  message,
}: {
  href: string;
  message: string;
}) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="wordmark" href={href} aria-label={homeLabel}>
          YERIN PARK
        </a>
        <p>{message}</p>
      </div>
    </footer>
  );
}
export function DetailNavigation(props: HTMLAttributes<HTMLElement>) {
  return <nav {...props} />;
}
