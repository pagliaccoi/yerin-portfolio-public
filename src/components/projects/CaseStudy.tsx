import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  SectionHeading,
  type ElementProps,
  type HeadingProps,
} from "../ui/Content";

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
