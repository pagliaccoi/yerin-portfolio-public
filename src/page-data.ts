// The published routes and their Figma page masters.
export const pages = [
  {
    id: "Home",
    path: "index.html",
    figmaNode: "365:28245",
    bodyClass: "home-page",
    title: "박예린 | UX/UI Web & App Planner",
    meta: [
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#58705E" },
      {
        name: "description",
        content:
          "박예린 UX/UI Web & App Planner 포트폴리오. 문제 정의부터 서비스 정책, 화면 설계, 구현 검증까지.",
      },
    ],
    styles: ["css/shared/base.css", "css/shared/layout.css"],
  },
  {
    id: "Resume",
    path: "pages/resume.html",
    figmaNode: "372:29447",
    bodyClass: "resume-page",
    title: "Resume | YERIN PARK",
    meta: [
      { name: "viewport", content: "width=device-width,initial-scale=1" },
      { name: "theme-color", content: "#58705E" },
    ],
    styles: ["css/shared/base.css", "css/shared/layout.css"],
  },
  {
    id: "DesignSystem",
    path: "pages/design-system.html",
    figmaNode: "316:28114",
    bodyClass: "design-system-page",
    title: "Design System | YERIN PARK",
    meta: [
      { name: "viewport", content: "width=device-width,initial-scale=1" },
      { name: "theme-color", content: "#58705E" },
      {
        name: "description",
        content:
          "박예린 포트폴리오의 Charcoal Green 디자인 시스템. 색상, 타이포그래피, 그리드, 컴포넌트 및 접근성 기준.",
      },
    ],
    styles: ["css/shared/base.css", "css/shared/layout.css", "css/pages/design-system.css"],
  },
  {
    id: "Razer",
    path: "pages/projects/razer.html",
    figmaNode: "365:28246",
    bodyClass: "detail-page razer-page",
    title: "Razer | YERIN PARK",
    meta: [
      { name: "viewport", content: "width=device-width,initial-scale=1" },
      { name: "theme-color", content: "#58705e" },
      {
        name: "description",
        content: "박예린 UX/UI Web & App Planner 포트폴리오",
      },
    ],
    styles: ["css/projects/figma-evidence.css", "css/shared/base.css", "css/shared/layout.css"],
  },
  {
    id: "CoupangPlay",
    path: "pages/projects/coupang-play.html",
    figmaNode: "365:28248",
    bodyClass: "detail-page coupang-page",
    title: "Coupang Play | YERIN PARK",
    meta: [
      { name: "viewport", content: "width=device-width,initial-scale=1" },
      { name: "theme-color", content: "#58705e" },
      {
        name: "description",
        content: "박예린 UX/UI Web & App Planner 포트폴리오",
      },
    ],
    styles: ["css/projects/figma-evidence.css", "css/shared/base.css", "css/shared/layout.css"],
  },
  {
    id: "Balenciaga",
    path: "pages/projects/balenciaga.html",
    figmaNode: "365:28250",
    bodyClass: "detail-page balenciaga-page",
    title: "BALENCIAGA | YERIN PARK",
    meta: [
      { name: "viewport", content: "width=device-width,initial-scale=1" },
      { name: "theme-color", content: "#58705e" },
      {
        name: "description",
        content: "박예린 UX/UI Web & App Planner 포트폴리오",
      },
    ],
    styles: ["css/projects/figma-evidence.css", "css/shared/base.css", "css/shared/layout.css"],
  },
  {
    id: "TarotArchive",
    path: "pages/projects/tarot-archive.html",
    figmaNode: "365:28252",
    bodyClass: "detail-page tarot-page",
    title: "Tarot Archive | YERIN PARK",
    meta: [
      { name: "viewport", content: "width=device-width,initial-scale=1" },
      { name: "theme-color", content: "#58705e" },
      {
        name: "description",
        content: "박예린 UX/UI Web & App Planner 포트폴리오",
      },
    ],
    styles: ["css/projects/figma-evidence.css", "css/shared/base.css", "css/shared/layout.css"],
  },
  {
    id: "ServicePlanning",
    path: "pages/projects/service-planning.html",
    figmaNode: "372:29322",
    bodyClass: "detail-page btrack-page",
    title: "Service Planning / B-Track | YERIN PARK",
    meta: [
      { name: "viewport", content: "width=device-width,initial-scale=1" },
      { name: "theme-color", content: "#58705e" },
      {
        name: "description",
        content: "박예린 UX/UI Web & App Planner 포트폴리오",
      },
    ],
    styles: ["css/projects/figma-evidence.css", "css/shared/base.css", "css/shared/layout.css"],
  },
] as const;
export type Page = (typeof pages)[number];
export type PageId = Page["id"];

// Resolve shared assets from the depth of each published HTML route.
export function rootPrefix(page: Page): string {
  return "../".repeat(page.path.split("/").length - 1);
}
