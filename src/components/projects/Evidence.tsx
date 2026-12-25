import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type ImgHTMLAttributes,
  type ReactNode,
} from "react";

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
