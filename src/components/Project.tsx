import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type ImgHTMLAttributes,
  type ReactNode,
} from "react";
import {
  SectionHeading,
  type ElementProps,
  type HeadingProps,
} from "./Content";

// Figma: Case heading and original evidence boards. These retain original node IDs.
export function CaseHeading(props: HeadingProps) {
  return <SectionHeading {...props} />;
}
export function CaseBoard(props: ElementProps<HTMLElement>) {
  return <section {...props} />;
}
export function DesktopBoard({ style, ...props }: ElementProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const board = ref.current;
    if (!board) return;
    const fit = () => {
      const w = board.getBoundingClientRect().width;
      if (w > 0) board.style.setProperty("--board-scale", String(w / 1920));
    };
    fit();
    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(fit);
      observer.observe(board);
      return () => observer.disconnect();
    }
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  return <div {...props} ref={ref} style={style} />;
}

type Reading = { active: boolean; forced: boolean; toggle: () => void };
const ReadingContext = createContext<Reading>({
  active: false,
  forced: false,
  toggle: () => {},
});
export function ProjectMain({
  children,
  hasReading,
  className,
  ...props
}: ElementProps<HTMLElement> & { hasReading: boolean }) {
  const [reading, setReading] = useState(false);
  const [forced, setForced] = useState(false);
  const probe = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (!hasReading || !probe.current) return;
    const p = probe.current;
    function check() {
      const st = getComputedStyle(p),
        font = parseFloat(st.fontSize),
        line = parseFloat(st.lineHeight),
        letter = parseFloat(st.letterSpacing) || 0,
        word = parseFloat(st.wordSpacing) || 0;
      setForced(
        line >= font * 1.45 || letter >= font * 0.11 || word >= font * 0.15,
      );
    }
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.head, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    const resize =
      "ResizeObserver" in window ? new ResizeObserver(check) : null;
    resize?.observe(p);
    return () => {
      observer.disconnect();
      resize?.disconnect();
    };
  }, [hasReading]);
  const active = reading || forced;
  return (
    <ReadingContext.Provider
      value={{
        active,
        forced,
        toggle: () => {
          if (!forced) setReading((x) => !x);
        },
      }}
    >
      <main
        {...props}
        className={(className ?? "") + (active ? " reading-mode" : "")}
      >
        {children}
        {hasReading && (
          <p className="text-spacing-probe" aria-hidden="true" ref={probe}>
            Reading preferences sample
          </p>
        )}
      </main>
    </ReadingContext.Provider>
  );
}
export function ReadingControls() {
  const { active, forced, toggle } = useContext(ReadingContext);
  return (
    <div
      className="reading-controls"
      role="group"
      aria-label="상세 자료 보기 방식"
    >
      <button
        type="button"
        className="reading-toggle"
        aria-pressed={active}
        aria-describedby={forced ? "reading-spacing-note" : "reading-help"}
        disabled={forced}
        onClick={toggle}
      >
        읽기 편한 보기
      </button>
      {forced && (
        <span id="reading-spacing-note" className="sr-only">
          텍스트 간격 설정이 감지되어 읽기 편한 보기를 사용합니다.
        </span>
      )}
      <span id="reading-help">
        본문 중심 보기로 전환하면 설명과 원본 자료를 한 번에 읽을 수 있습니다.
      </span>
    </div>
  );
}

type ImageSelection = { src: string; alt: string; caption: string };
type Evidence = {
  selected: ImageSelection | null;
  open: (img: HTMLImageElement) => void;
  close: () => void;
};
const EvidenceContext = createContext<Evidence>({
  selected: null,
  open: () => {},
  close: () => {},
});
export function EvidenceProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<ImageSelection | null>(null);
  const priorFocus = useRef<HTMLElement | null>(null);
  const open = useCallback((img: HTMLImageElement) => {
    if (!img.src) return;
    priorFocus.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setSelected({
      src: img.currentSrc || img.src,
      alt: img.alt || "프로젝트 상세 이미지",
      caption:
        img.alt ||
        img.closest("[data-name]")?.getAttribute("data-name") ||
        "프로젝트 자료",
    });
  }, []);
  const close = useCallback(() => {
    setSelected(null);
    priorFocus.current?.focus();
  }, []);
  return (
    <EvidenceContext.Provider value={{ selected, open, close }}>
      {children}
    </EvidenceContext.Provider>
  );
}
export function EvidenceImage({
  className,
  alt,
  ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
  const { open } = useContext(EvidenceContext);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <img
      {...props}
      alt={alt}
      className={
        ready
          ? (className ?? "")
              .split(/\s+/)
              .filter((c) => c && c !== "pointer-events-none")
              .join(" ") + " image-zoomable"
          : className
      }
      tabIndex={ready ? 0 : undefined}
      role={ready ? "button" : undefined}
      aria-label={ready ? (alt || "프로젝트 자료") + " 확대" : undefined}
      onClick={(e) => open(e.currentTarget)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open(e.currentTarget);
        }
      }}
    />
  );
}
export function ZoomMedia(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { open } = useContext(EvidenceContext);
  return (
    <button
      {...props}
      onClick={(e) => {
        const img = e.currentTarget.querySelector("img");
        if (img) open(img);
      }}
    />
  );
}
const placeholder =
  "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221%22%20height%3D%221%22%2F%3E";
export function ImageDialog() {
  const { selected, close } = useContext(EvidenceContext);
  const ref = useRef<HTMLDialogElement>(null),
    button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (selected && dialog && !dialog.open) {
      dialog.showModal();
      button.current?.focus();
    }
  }, [selected]);
  return (
    <dialog
      ref={ref}
      id="image-dialog"
      aria-label="프로젝트 이미지 확대"
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      onClose={close}
    >
      <button
        ref={button}
        className="dialog-close"
        aria-label="닫기"
        onClick={() => ref.current?.close()}
      >
        ×
      </button>
      <img
        alt={selected?.alt ?? ""}
        src={selected?.src ?? placeholder}
        hidden={!selected}
        data-zoom-placeholder={placeholder}
      />
      <p className="dialog-caption">{selected?.caption ?? ""}</p>
    </dialog>
  );
}
